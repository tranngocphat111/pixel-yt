#!/usr/bin/env python3
r"""
Automated Google Vids Image-to-Video Generator & MP4 Exporter for Ren Độc Hành (`d:\pixel-yt`).

Launches a dedicated real Google Chrome window with a persistent profile
(`channel/scripts/.vids_chrome_profile`) so you only sign in to Google ONCE —
all future episodes stay logged in automatically and run cleanly without disturbing
your main Chrome browser! (Also supports `--cdp` if you prefer attaching to a
Chrome instance started with `--remote-debugging-port=9222`.)

What it automates end-to-end:
1. Reads `episodes/ep-XX-<slug>/batch-vids-prompts.txt` + `keyframes/01.png..NN.png`.
2. Creates a new blank 9:16 Portrait project on Google Vids (or resumes `--url`).
3. Opens the AI Video (`Omni`) side sheet -> `Animate` (`Tạo ảnh động`) tab.
4. For each shot:
   - Uploads `keyframes/XX.png`
   - Pastes the silent I2V prompt
   - Sets exact duration (`3s` or `4s`) & `Portrait` (`Khổ dọc`)
   - Clicks `Generate` (`Tạo`), waits for rendering to finish
   - Clicks `Insert` (`Chèn`) to drop clip onto the scene timeline
   - Saves checkpoint (`_vids_progress.json`) & adds `New scene` (`+`) for next shot
5. Exports the finished timeline directly to `episodes/ep-XX-<slug>/clips/FULL.mp4`!

Usage examples:
  # 0. First-time login only (opens dedicated Chrome -> sign in to Google Vids -> close/Enter):
  python channel/scripts/auto_vids.py --login

  # 1. Dry-run test (opens Vids, sets 9:16, uploads 01.png, fills prompt & duration — ZERO quota used):
  python channel/scripts/auto_vids.py episodes/ep-03-buong-xoa-ky-uc-mien-phi --dry-run

  # 2. Full episode run (all shots + auto-export clips/FULL.mp4):
  python channel/scripts/auto_vids.py episodes/ep-04-slug

  # 3. Test just 2 shots without exporting yet:
  python channel/scripts/auto_vids.py episodes/ep-04-slug --start 1 --end 2 --no-export

  # 4. Resume an interrupted run from last completed shot on the same Vids project:
  python channel/scripts/auto_vids.py episodes/ep-04-slug --resume

  # 5. Export FULL.mp4 only from an already-completed Vids URL:
  python channel/scripts/auto_vids.py episodes/ep-04-slug --url "https://docs.google.com/videos/d/.../edit" --export-only
"""

from __future__ import annotations

import argparse
import json
import os
import random
import re
import sys
import time
import unicodedata
from dataclasses import dataclass
from pathlib import Path

from playwright.sync_api import Locator, Page, TimeoutError as PWTimeoutError, sync_playwright


# ---------------------------------------------------------------------------
# Unicode-safe bilingual regex helpers (Google Vids VN mixes NFC & NFD!)
# ---------------------------------------------------------------------------
def nfc(s: str) -> str:
    return unicodedata.normalize("NFC", s or "")


def nfd(s: str) -> str:
    return unicodedata.normalize("NFD", s or "")


def bi_regex(*phrases: str) -> re.Pattern:
    """Build a case-insensitive regex matching both NFC and NFD variants of every phrase."""
    alts: list[str] = []
    for p in phrases:
        for form in {nfc(p), nfd(p)}:
            alts.append(re.escape(form))
    return re.compile("|".join(alts), re.I)


def bi_exact(*phrases: str) -> re.Pattern:
    alts: list[str] = []
    for p in phrases:
        for form in {nfc(p), nfd(p)}:
            alts.append(re.escape(form))
    return re.compile(r"^(?:" + "|".join(alts) + r")$", re.I)


@dataclass
class ShotItem:
    id: str
    duration: int
    prompt: str
    image_path: Path


def parse_episode_shots(ep_dir: Path) -> list[ShotItem]:
    batch_file = ep_dir / "batch-vids-prompts.txt"
    kf_dir = ep_dir / "keyframes"
    if not batch_file.exists():
        raise FileNotFoundError(f"Không tìm thấy {batch_file}")
    if not kf_dir.exists():
        raise FileNotFoundError(f"Không tìm thấy thư mục {kf_dir}")

    shots: list[ShotItem] = []
    for raw in batch_file.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        parts = [p.strip() for p in line.split("|", 2)]
        if len(parts) != 3:
            raise ValueError(f"Sai định dạng dòng trong batch-vids-prompts.txt: {line[:80]}")
        sid, dur_str, prompt = parts
        m = re.search(r"(\d+)", dur_str)
        if not m:
            raise ValueError(f"Không đọc được số giây ở dòng {sid}: {dur_str}")
        dur = int(m.group(1))
        dur = max(3, min(4, dur))  # Enforce channel 3s/4s rule
        img_path = kf_dir / f"{sid}.png"
        if not img_path.exists():
            # Fallback to jpg if png missing
            jpg = kf_dir / f"{sid}.jpg"
            if jpg.exists():
                img_path = jpg
            else:
                raise FileNotFoundError(f"Thiếu ảnh keyframe cho cảnh {sid}: {img_path}")
        shots.append(ShotItem(id=sid, duration=dur, prompt=prompt, image_path=img_path.resolve()))
    return shots


def find_chrome_cdp_ws_url() -> str:
    local_app = os.environ.get("LOCALAPPDATA", "")
    port_file = Path(local_app) / "Google" / "Chrome" / "User Data" / "DevToolsActivePort"
    if not port_file.exists():
        raise RuntimeError(
            "Không tìm thấy Chrome Remote Debugging (`DevToolsActivePort`).\n"
            "Hãy mở Chrome -> dán `chrome://inspect/#remote-debugging` -> tích bật Allow remote debugging rồi chạy lại!"
        )
    lines = [l.strip() for l in port_file.read_text(encoding="utf-8").splitlines() if l.strip()]
    if len(lines) < 2:
        raise RuntimeError(f"File {port_file} không hợp lệ: {lines}")
    port, ws_path = lines[0], lines[1]
    return f"ws://127.0.0.1:{port}{ws_path}"


def dismiss_ok_banners(page: Page) -> None:
    """Dismiss Google account switch / info banners ('OK') if blocking the top-right rail."""
    try:
        ok_btn = page.get_by_role("button", name=bi_exact("OK", "Got it", "Đã hiểu")).first
        if ok_btn.is_visible(timeout=800):
            ok_btn.click(timeout=2000)
            time.sleep(0.5)
    except Exception:
        pass


def wait_editor_ready(page: Page, timeout_ms: int = 45000) -> None:
    """Wait until Google Vids editor toolbar & right-rail AI Video button load."""
    print("  Đang chờ trình chỉnh sửa Google Vids tải xong...")
    ai_btn = page.get_by_role(
        "button", name=bi_regex("Generate an AI video clip", "Tạo đoạn video bằng AI")
    ).first
    try:
        ai_btn.wait_for(state="visible", timeout=timeout_ms)
    except PWTimeoutError:
        # Check if Google asked for login / verification
        if "accounts.google.com" in page.url:
            input("  [CẦN ĐĂNG NHẬP] Hãy đăng nhập tài khoản Google trên cửa sổ Chrome rồi nhấn Enter để tiếp tục...")
            ai_btn.wait_for(state="visible", timeout=60000)
        else:
            raise
    time.sleep(1.0)
    dismiss_ok_banners(page)


def ensure_portrait_9_16(page: Page) -> None:
    """Switch project canvas aspect ratio to 9:16 Portrait via toolbar combobox."""
    combo = page.get_by_role("combobox", name=bi_regex("Video size", "Kích thước video")).first
    try:
        combo.wait_for(state="visible", timeout=10000)
        cur_txt = combo.inner_text() or ""
        if "9:16" in cur_txt:
            print("  Khung hình đã là 9:16.")
            return
        # Also check inner textbox value
        tb = combo.get_by_role("textbox").first
        if tb.count() > 0 and "9:16" in (tb.input_value() or ""):
            print("  Khung hình đã là 9:16.")
            return
        combo.click()
        time.sleep(0.4)
        opt = page.get_by_role("menuitemradio", name=re.compile(r"9:16")).first
        opt.wait_for(state="visible", timeout=5000)
        opt.click()
        time.sleep(0.8)
        print("  Đã chuyển khung hình sang Dọc 9:16.")
    except Exception as exc:
        print(f"  [Cảnh báo] Không chỉnh được 9:16 tự động ({exc}); vui lòng kiểm tra khung hình.")


def open_ai_animate_panel(page: Page) -> Locator:
    """Ensure the AI video clip side sheet is open and switched to Animate (`Tạo ảnh động`)."""
    dismiss_ok_banners(page)
    panel = page.get_by_role(
        "complementary", name=bi_regex("AI video clip", "Đoạn video do AI tạo")
    ).first

    if not panel.is_visible():
        rail_btn = page.get_by_role(
            "button", name=bi_regex("Generate an AI video clip", "Tạo đoạn video bằng AI")
        ).first
        rail_btn.click()
        panel.wait_for(state="visible", timeout=15000)
        time.sleep(0.6)

    # Switch to Animate / Tạo ảnh động tab
    animate_tab = panel.get_by_role("tab", name=bi_exact("Animate", "Tạo ảnh động")).first
    animate_tab.wait_for(state="visible", timeout=10000)
    if animate_tab.get_attribute("aria-selected") != "true":
        animate_tab.click()
        time.sleep(0.6)
    return panel


def expand_and_clear_prompt_box(panel: Locator) -> None:
    """
    After clicking Generate, Google Vids collapses the bottom prompt box (`Expand ^`)
    and keeps the previous image + prompt inside until `Clear` is clicked.
    Always: 1) click `Expand` if visible -> 2) click `Clear` / `Remove image` -> 3) wait for `Add image`.
    """
    try:
        exp_btn = panel.get_by_role("button", name=bi_exact("Expand", "Mở rộng")).first
        if exp_btn.count() > 0 and exp_btn.is_visible(timeout=800):
            exp_btn.click()
            time.sleep(0.5)
    except Exception:
        pass

    try:
        clear_btn = panel.get_by_role("button", name=bi_regex("Clear", "Xoá", "Xóa")).first
        if clear_btn.count() > 0 and clear_btn.is_visible(timeout=800) and clear_btn.is_enabled():
            clear_btn.click()
            time.sleep(0.5)
    except Exception:
        pass

    try:
        rem_btn = panel.get_by_role(
            "button", name=bi_regex("Remove image", "Xoá hình ảnh", "Xóa hình ảnh")
        ).first
        if rem_btn.count() > 0 and rem_btn.is_visible(timeout=600):
            rem_btn.click()
            time.sleep(0.4)
    except Exception:
        pass

    add_btn = panel.get_by_role("button", name=bi_exact("Add image", "Thêm hình ảnh")).first
    add_btn.wait_for(state="visible", timeout=15000)


def upload_start_frame(page: Page, panel: Locator, img_path: Path) -> None:
    """Click Add image -> Upload -> select local keyframe PNG via Playwright file chooser."""
    add_btn = panel.get_by_role("button", name=bi_exact("Add image", "Thêm hình ảnh")).first
    add_btn.wait_for(state="visible", timeout=15000)
    add_btn.click()
    time.sleep(0.5)

    upload_btn = page.get_by_role("button", name=bi_exact("Upload", "Tải lên")).first
    upload_btn.wait_for(state="visible", timeout=10000)

    with page.expect_file_chooser(timeout=15000) as fc_info:
        upload_btn.click()
    fc_info.value.set_files(str(img_path))

    # Wait for uploaded preview / Remove image button to appear
    rem_btn = panel.get_by_role(
        "button", name=bi_regex("Remove image", "Xoá hình ảnh", "Xóa hình ảnh")
    ).first
    rem_btn.wait_for(state="visible", timeout=35000)
    time.sleep(0.5)


def read_slider_value(slider: Locator) -> int:
    """Read current integer value of either native <input type=range> or ARIA slider."""
    for getter in (
        lambda: slider.get_attribute("aria-valuenow"),
        lambda: slider.input_value(),
        lambda: slider.get_attribute("value"),
    ):
        try:
            v = getter()
            if v is not None and str(v).strip():
                return int(float(str(v).strip()))
        except Exception:
            pass
    return -1


def set_generation_settings(page: Page, panel: Locator, target_dur: int) -> None:
    """Ensure Portrait (Khổ dọc) and exact target duration (3s or 4s) in Generation settings."""
    pill = panel.get_by_role(
        "button", name=bi_regex("Generation settings", "Cài đặt tạo video")
    ).first
    pill.wait_for(state="visible", timeout=10000)
    label = nfc(pill.get_attribute("aria-label") or pill.inner_text() or "")

    want_portrait = bool(re.search(r"Portrait|Khổ dọc", label, re.I))
    want_dur = bool(re.search(rf"\b{target_dur}\s*(?:s\b|seconds|giây)", label, re.I))
    if want_portrait and want_dur:
        return

    pill.click()
    time.sleep(0.5)

    # 1. Portrait radio
    try:
        portrait_radio = page.get_by_role("radio", name=bi_exact("Portrait", "Khổ dọc")).first
        if portrait_radio.is_visible(timeout=2000) and portrait_radio.get_attribute("aria-checked") != "true":
            portrait_radio.click()
            time.sleep(0.3)
    except Exception:
        pass

    # 2. Duration slider: match ONLY the currently visible slider (Vids keeps a hidden duplicate for the Create tab!)
    slider = page.locator('input[type="range"][min="3"]:visible, [role="slider"][aria-valuemin="3"]:visible').first
    if slider.count() == 0:
        slider = page.get_by_role("slider", name=bi_regex("Video duration", "Thời l")).locator(":visible").first

    slider.wait_for(state="visible", timeout=5000)
    cur_val = read_slider_value(slider)
    if cur_val != target_dur:
        if slider.is_disabled():
            print(f"  [Lưu ý] Thanh thời lượng đang khóa ở {cur_val}s, giữ nguyên.")
        else:
            # Method A: focus slider -> press Home (jumps straight to 3s) -> ArrowRight (target_dur - 3) times
            slider.focus()
            time.sleep(0.15)
            page.keyboard.press("Home")
            time.sleep(0.15)
            for _ in range(max(0, target_dur - 3)):
                page.keyboard.press("ArrowRight")
                time.sleep(0.12)

            new_val = read_slider_value(slider)
            # Method B: if Home didn't move it, click near left edge of slider track + step with arrows
            if new_val != target_dur:
                box = slider.bounding_box()
                if box:
                    # Click at left-most position (min=3s)
                    ratio = max(0.0, min(1.0, (target_dur - 3) / 12.0))
                    click_x = box["x"] + 6 + ratio * max(1.0, box["width"] - 12)
                    click_y = box["y"] + box["height"] / 2.0
                    page.mouse.click(click_x, click_y)
                    time.sleep(0.25)
                new_val = read_slider_value(slider)
                # Fine-tune with ArrowLeft / ArrowRight until exact match
                for _ in range(15):
                    if new_val == target_dur or new_val < 0:
                        break
                    page.keyboard.press("ArrowRight" if target_dur > new_val else "ArrowLeft")
                    time.sleep(0.1)
                    new_val = read_slider_value(slider)

            print(f"  Đã chỉnh thanh thời lượng: {cur_val}s -> {new_val}s (mục tiêu {target_dur}s)")

    page.keyboard.press("Escape")
    time.sleep(0.35)

    # Double-check pill text actually updated to target_dur!
    after_label = nfc(pill.get_attribute("aria-label") or pill.inner_text() or "")
    if not re.search(rf"\b{target_dur}\s*(?:s\b|seconds|giây)", after_label, re.I):
        print(f"  [Cảnh báo] Nút cài đặt đang hiện: '{after_label}' (chưa khớp {target_dur}s)!")


def find_insert_buttons(panel: Locator) -> Locator:
    return panel.get_by_role("button", name=bi_exact("Insert", "Chèn"))


def find_cancel_buttons(panel: Locator) -> Locator:
    return panel.get_by_role("button", name=bi_exact("Cancel", "Huỷ", "Hủy"))


def wait_for_wave_and_insert(
    page: Page,
    panel: Locator,
    wave_shots: list[ShotItem],
    prev_insert_count: int,
    has_more_after_wave: bool,
    timeout_sec: int = 300,
) -> bool:
    """Wait for a parallel wave of up to 5 clips to finish rendering (Cancel==0), then insert in exact shot order."""
    wave_n = len(wave_shots)
    target_inserts = prev_insert_count + wave_n
    t0 = time.time()
    print(f"\n[CHỜ ĐỢT {wave_shots[0].id}..{wave_shots[-1].id}] Đang render song song {wave_n} clip...")
    time.sleep(4.0)

    last_log = 0.0
    while time.time() - t0 < timeout_sec:
        try:
            cancels = find_cancel_buttons(panel).count()
            inserts = find_insert_buttons(panel).count()
        except Exception:
            cancels, inserts = 1, prev_insert_count

        elapsed = time.time() - t0
        if cancels == 0 and inserts >= target_inserts:
            print(f"  Cả {wave_n} clip đã render xong sau {elapsed:.1f}s! Đang chèn đúng thứ tự vào timeline...")
            break
        if elapsed - last_log >= 15.0:
            done_in_wave = max(0, inserts - prev_insert_count)
            print(f"  ...đã xong {done_in_wave}/{wave_n} clip (đang chạy: {cancels}, {elapsed:.0f}s)")
            last_log = elapsed
        time.sleep(2.5)
    else:
        done_in_wave = max(0, find_insert_buttons(panel).count() - prev_insert_count)
        print(f"  [TIMEOUT] Quá {timeout_sec}s mới xong {done_in_wave}/{wave_n} clip.")
        return False

    # Map each generated video card's aria-label ("Generated video: <prompt>...") to its Insert button index
    # so even if a 3s clip finishes before a 4s clip, we ALWAYS insert in exact 01->02->03->04->05 order!
    gen_cards = panel.get_by_role("button", name=bi_regex("Generated video:", "Video đã tạo:", "Đoạn video đã tạo:"))
    card_labels: list[str] = []
    try:
        for k in range(gen_cards.count()):
            card_labels.append(nfc(gen_cards.nth(k).get_attribute("aria-label") or ""))
    except Exception:
        card_labels = []

    used_indices: set[int] = set()
    for idx_in_wave, shot in enumerate(wave_shots):
        # Default fallback index (chronological order from prev_insert_count upward)
        chosen_idx = prev_insert_count + idx_in_wave
        # Try exact prompt match among newly generated cards (index >= prev_insert_count)
        needle = nfc(shot.prompt[:65]).lower()
        for ci in range(prev_insert_count, len(card_labels)):
            if ci not in used_indices and needle in card_labels[ci].lower():
                chosen_idx = ci
                break
        used_indices.add(chosen_idx)

        try:
            btn = find_insert_buttons(panel).nth(chosen_idx)
            btn.scroll_into_view_if_needed(timeout=5000)
            btn.click(timeout=10000)
            print(f"  Đã chèn Cảnh {shot.id} [{shot.duration}s] vào timeline (card #{chosen_idx + 1}).")
            time.sleep(1.8)
        except Exception as exc:
            print(f"  [Lỗi khi chèn Cảnh {shot.id}]: {exc}")
            return False

        is_very_last = (idx_in_wave == wave_n - 1) and (not has_more_after_wave)
        if not is_very_last:
            add_new_scene(page)
            time.sleep(0.8)

    return True


def add_new_scene(page: Page) -> None:
    """Click the New scene (`Cảnh mới`) button on the bottom timeline."""
    btn = page.get_by_role("button", name=bi_regex("New scene", "Cảnh mới")).last
    btn.wait_for(state="visible", timeout=10000)
    btn.click()
    time.sleep(1.5)


def export_full_mp4(page: Page, out_mp4: Path) -> None:
    """Export the completed Google Vids project via File -> Download -> MP4 video (.mp4)."""
    out_mp4.parent.mkdir(parents=True, exist_ok=True)
    print(f"\n[EXPORT] Đang xuất video MP4 -> {out_mp4} ...")
    dismiss_ok_banners(page)

    file_menu = page.get_by_role("menuitem", name=bi_exact("File", "Tệp")).first
    file_menu.wait_for(state="visible", timeout=15000)
    file_menu.click()
    time.sleep(0.5)

    dl_sub = page.get_by_role("menuitem", name=bi_regex("Download", "Tải xuống")).first
    dl_sub.wait_for(state="visible", timeout=10000)
    dl_sub.hover()
    time.sleep(0.6)

    mp4_opt = page.get_by_role("menuitem", name=re.compile(r"\.mp4", re.I)).first
    mp4_opt.wait_for(state="visible", timeout=10000)

    print("  Đang chờ Google Vids xuất file MP4 (có thể mất 1–3 phút với video ~2 phút)...")
    with page.expect_download(timeout=600_000) as dl_info:
        mp4_opt.click()
    download = dl_info.value
    download.save_as(str(out_mp4))
    size_mb = out_mp4.stat().st_size / (1024 * 1024)
    print(f"  OK: Đã tải xong {out_mp4} ({size_mb:.2f} MB)!")


def load_progress(ep_dir: Path) -> dict:
    p = ep_dir / "_vids_progress.json"
    if p.exists():
        return json.loads(p.read_text(encoding="utf-8"))
    return {"project_url": "", "completed": []}


def save_progress(ep_dir: Path, data: dict) -> None:
    (ep_dir / "_vids_progress.json").write_text(
        json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8"
    )


def pick_episode_interactive(root_dir: Path) -> Path:
    eps_root = root_dir / "episodes"
    cands = sorted(
        [d for d in eps_root.iterdir() if d.is_dir() and (d / "batch-vids-prompts.txt").exists()],
        key=lambda p: p.name,
    )
    if not cands:
        raise FileNotFoundError(f"Không tìm thấy tập nào có `batch-vids-prompts.txt` trong {eps_root}")
    print("\n=== CHỌN TẬP ĐỂ TỰ ĐỘNG TẠO VIDEO GOOGLE VIDS ===")
    for idx, d in enumerate(cands, 1):
        prog = load_progress(d)
        done_n = len(prog.get("completed", []))
        tag = f" (đang làm dở: {done_n} cảnh - sẽ tự chạy tiếp)" if done_n else ""
        default_mark = "  <-- MẶC ĐỊNH (nhấn Enter)" if idx == len(cands) else ""
        print(f"  [{idx}] {d.name}{tag}{default_mark}")
    choice = input(f"\nNhập số tập (hoặc nhấn Enter để chọn tập mới nhất [{len(cands)}]): ").strip()
    if not choice:
        return cands[-1]
    i = int(choice)
    if not (1 <= i <= len(cands)):
        raise ValueError("Số thứ tự không hợp lệ.")
    return cands[i - 1]


def main() -> int:
    parser = argparse.ArgumentParser(description="Auto-generate & export 9:16 clips on Google Vids.")
    parser.add_argument("episode_dir", type=Path, nargs="?", default=None, help="Đường dẫn thư mục tập (bỏ trống để tự chọn)")
    parser.add_argument("--account", type=int, default=0, help="Số tài khoản Google /u/<N>/ (mặc định: 0)")
    parser.add_argument("--url", type=str, default="", help="URL dự án Google Vids có sẵn")
    parser.add_argument("--start", type=int, default=1, help="Cảnh bắt đầu (mặc định: 1)")
    parser.add_argument("--end", type=int, default=0, help="Cảnh kết thúc (0 = hết tập)")
    parser.add_argument("--fresh", action="store_true", help="Tạo dự án mới từ đầu (bỏ qua tiến độ cũ)")
    parser.add_argument("--dry-run", action="store_true", help="Chạy thử cảnh 1 không bấm Tạo")
    parser.add_argument("--export-only", action="store_true", help="Chỉ xuất FULL.mp4")
    parser.add_argument("--no-export", action="store_true", help="Không tự xuất FULL.mp4")
    parser.add_argument("--batch", type=int, default=5, help="Số clip tạo song song mỗi đợt (mặc định: 5)")
    parser.add_argument("--timeout", type=int, default=300, help="Timeout mỗi đợt 5 clip (giây)")
    args = parser.parse_args()

    repo_root = Path(__file__).resolve().parent.parent.parent
    profile_dir = Path(__file__).resolve().parent / ".vids_chrome_profile"
    profile_dir.mkdir(parents=True, exist_ok=True)

    ep_dir = args.episode_dir.resolve() if args.episode_dir else pick_episode_interactive(repo_root)
    shots = parse_episode_shots(ep_dir)

    # Auto-resume if _vids_progress.json exists and --fresh not specified
    progress = {"project_url": "", "completed": []} if args.fresh else load_progress(ep_dir)
    target_url = args.url or progress.get("project_url", "")
    start_idx = args.start
    if progress.get("completed") and not args.fresh:
        last_done = max(int(x) for x in progress["completed"])
        start_idx = max(start_idx, last_done + 1)
        print(f"[TỰ ĐỘNG CHẠY TIẾP] Đã xong {len(progress['completed'])}/{len(shots)} cảnh -> tiếp tục từ cảnh {start_idx:02d}")

    end_idx = args.end if args.end > 0 else len(shots)
    selected = [s for s in shots if start_idx <= int(s.id) <= end_idx]

    print(f"\n=== AUTO GOOGLE VIDS — {ep_dir.name} ===")
    print(f"Tổng số cảnh: {len(shots)} | Cần chạy: {len(selected)} cảnh ({start_idx:02d}..{end_idx:02d})")
    if args.dry_run:
        selected = selected[:1]
        print("[DRY-RUN] Chỉ kiểm thử nạp ảnh/prompt/giây cảnh đầu, không bấm Tạo.")

    with sync_playwright() as p:
        print("Đang mở Chrome...")
        context = p.chromium.launch_persistent_context(
            user_data_dir=str(profile_dir),
            channel="chrome",
            headless=False,
            viewport=None,
            accept_downloads=True,
            ignore_default_args=["--enable-automation"],
            args=["--start-maximized", "--disable-blink-features=AutomationControlled"],
        )
        page = context.pages[0] if context.pages else context.new_page()

        try:
            if target_url:
                print(f"Mở dự án Google Vids: {target_url}")
                page.goto(target_url, wait_until="domcontentloaded", timeout=60000)
                time.sleep(2.5)
                # If user switched Google accounts, old project URL shows 'You need access' / 'Bạn cần có quyền truy cập'
                body_txt = nfc(page.locator("body").inner_text() or "")
                if re.search(r"Bạn cần có quyền truy cập|You need access|Request access", body_txt, re.I):
                    print("  [ĐỔI TÀI KHOẢN] Dự án cũ thuộc nick khác -> tự động tạo dự án mới trên tài khoản hiện tại!")
                    target_url = ""
                    progress = {"project_url": "", "completed": []}
                    selected = [s for s in shots if args.start <= int(s.id) <= end_idx]
                    create_url = f"https://docs.google.com/videos/u/{args.account}/create?usp=home_blank_vid&gs_dl=blank-vid"
                    page.goto(create_url, wait_until="domcontentloaded", timeout=60000)
            else:
                create_url = f"https://docs.google.com/videos/u/{args.account}/create?usp=home_blank_vid&gs_dl=blank-vid"
                print("Mở Google Vids tạo dự án mới...")
                page.goto(create_url, wait_until="domcontentloaded", timeout=60000)

            wait_editor_ready(page)

            cur_url = page.url
            if "/videos/d/" in cur_url:
                progress["project_url"] = cur_url
                if not args.dry_run:
                    save_progress(ep_dir, progress)
                print(f"URL dự án: {cur_url}")

            if args.export_only or not selected:
                export_full_mp4(page, ep_dir / "clips" / "FULL.mp4")
                return 0

            ensure_portrait_9_16(page)
            panel = open_ai_animate_panel(page)

            # When resuming an existing project that already has completed scenes,
            # add a fresh scene at the end so the next clip never overlaps Scene 1!
            if start_idx > 1 and progress.get("completed"):
                print("  [RESUME] Tự thêm Cảnh mới (+) nối tiếp vào cuối timeline...")
                add_new_scene(page)
                panel = open_ai_animate_panel(page)

            batch_size = max(1, min(5, args.batch))
            for wave_start in range(0, len(selected), batch_size):
                wave = selected[wave_start : wave_start + batch_size]
                has_more = (wave_start + batch_size) < len(selected)
                prev_inserts = find_insert_buttons(panel).count()

                print(f"\n================ ĐỢT {wave[0].id}..{wave[-1].id} ({len(wave)} clip song song) ================")
                for shot in wave:
                    print(f"  -> Đẩy lệnh Cảnh {shot.id}/{len(shots):02d} [{shot.duration}s] ({shot.image_path.name})")
                    expand_and_clear_prompt_box(panel)
                    upload_start_frame(page, panel, shot.image_path)

                    tb = panel.get_by_role("textbox").first
                    tb.wait_for(state="visible", timeout=10000)
                    tb.fill(shot.prompt)
                    time.sleep(0.3)

                    set_generation_settings(page, panel, shot.duration)

                    if args.dry_run:
                        gen_btn = panel.get_by_role("button", name=bi_exact("Generate", "Tạo")).first
                        enabled = gen_btn.is_enabled()
                        shot_qc = ep_dir / "qc_auto_vids_dryrun.png"
                        page.screenshot(path=str(shot_qc))
                        print(f"[DRY-RUN OK] Ảnh={shot.image_path.name} | Thời lượng={shot.duration}s | Nút Tạo sẵn sàng={enabled}")
                        return 0

                    gen_btn = panel.get_by_role("button", name=bi_exact("Generate", "Tạo")).first
                    gen_btn.wait_for(state="visible", timeout=10000)
                    if not gen_btn.is_enabled():
                        time.sleep(2.5)
                    gen_btn.click()
                    time.sleep(random.uniform(1.8, 2.5))

                ok = wait_for_wave_and_insert(
                    page, panel, wave, prev_inserts, has_more_after_wave=has_more, timeout_sec=args.timeout
                )
                if not ok:
                    ans = input(
                        f"\n  [TẠM DỪNG ĐỢT {wave[0].id}..{wave[-1].id}] Kiểm tra Chrome (chèn tay các cảnh chưa chèn hoặc xử lý lỗi).\n"
                        "  Nhấn Enter sau khi đợt này đã chèn đủ lên timeline để chạy đợt tiếp (gõ 'q' để dừng): "
                    ).strip().lower()
                    if ans == "q":
                        print("Đã dừng an toàn. Lần sau chạy lại sẽ tự tiếp tục!")
                        return 1

                for shot in wave:
                    if shot.id not in progress["completed"]:
                        progress["completed"].append(shot.id)
                progress["project_url"] = page.url
                save_progress(ep_dir, progress)

            print(f"\n=== ĐÃ TẠO & CHÈN XONG {len(selected)} CẢNH! ===")
            if not args.no_export:
                export_full_mp4(page, ep_dir / "clips" / "FULL.mp4")
                print("\nHOÀN TẤT 100%! Đã lưu clips/FULL.mp4 — giờ chỉ cần nhắn `@s4`!")
            return 0
        finally:
            try:
                context.close()
            except Exception:
                pass


if __name__ == "__main__":
    sys.exit(main())
