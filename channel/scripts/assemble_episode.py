#!/usr/bin/env python3
r"""
Reusable @s4 FFmpeg cinema assembler for 'Trước Khi Thế Giới Tắt'.
- Reads timing-map.json (exact voice-synced shot durations + rounded Vids durations)
- Generates crisp 1-line frameless Vietnamese ASS subtitles (3-6 words max, <= 28 chars)
- Trims each shot from the merged Vids video (FULL_clean.mp4 / raw_clean.mp4 / FULL.mp4)
  down to its exact voice duration so every cut aligns to 0.01s with audio/voice.wav
- Applies Voice Mastering (-14 LUFS) + optional BGM auto-ducking (-20dB)
- Outputs 1080x1920 30fps final.mp4 ready for YouTube Shorts

Usage:
  python channel/scripts/assemble_episode.py episodes/ep-01-ngoi-lang-khong-ai-khoc
"""

import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path


def find_ffmpeg_bin() -> str | None:
    # Check PATH first
    from shutil import which
    if which("ffmpeg"):
        return None
    # Search WinGet Gyan.FFmpeg package
    local_app = os.environ.get("LOCALAPPDATA", "")
    if local_app:
        pkg_root = Path(local_app) / "Microsoft" / "WinGet" / "Packages"
        if pkg_root.exists():
            for exe in pkg_root.rglob("ffmpeg.exe"):
                return str(exe.parent)
    return None


def split_into_short_cues(text: str, max_words: int = 6, max_chars: int = 28) -> list[str]:
    """Split a Vietnamese narration sentence into punchy 3-6 word 1-line cues."""
    text = re.sub(r"\s+", " ", text.strip())
    if not text:
        return []

    # First split on natural punctuation boundaries (comma, period, colon, dash)
    raw_clauses = [c.strip() for c in re.split(r"(?<=[,.:;?!—])\s+", text) if c.strip()]
    cues: list[str] = []

    for clause in raw_clauses:
        words = clause.split()
        if len(words) <= max_words and len(clause) <= max_chars:
            cues.append(clause)
            continue

        # Balanced split of longer clause into chunks of <= max_words and <= max_chars
        cur: list[str] = []
        for w in words:
            trial = " ".join(cur + [w])
            if cur and (len(cur) >= max_words or len(trial) > max_chars):
                cues.append(" ".join(cur))
                cur = [w]
            else:
                cur.append(w)
        if cur:
            # Avoid tiny 1-2 word orphan at the end if we can rebalance with previous cue
            if len(cur) <= 2 and cues:
                prev_words = cues[-1].split()
                combined = prev_words + cur
                if len(combined) <= max_words and len(" ".join(combined)) <= max_chars + 4:
                    cues[-1] = " ".join(combined)
                elif len(prev_words) >= 4:
                    # Shift 1 word from prev to cur for balanced rhythm
                    cur = [prev_words[-1]] + cur
                    cues[-1] = " ".join(prev_words[:-1])
                    cues.append(" ".join(cur))
                else:
                    cues.append(" ".join(cur))
            else:
                cues.append(" ".join(cur))

    # Strip trailing punctuation that looks cluttery on Shorts single-line subs
    cleaned = [c.rstrip(",:;") for c in cues if c.strip()]
    return cleaned


def fmt_ass_time(sec: float) -> str:
    sec = max(0.0, sec)
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = int(sec % 60)
    cs = int(round((sec - int(sec)) * 100))
    if cs >= 100:
        cs = 99
    return f"{h}:{m:02d}:{s:02d}.{cs:02d}"


# Semantic multi-color keyword highlight rules (ASS &HBBGGRR& format)
# Matches at most 1 key phrase per 1-line cue for crisp, high-impact Shorts readability.
SEMANTIC_HIGHLIGHTS: list[tuple[str, list[str]]] = [
    # Coral Red (#FF6868 -> &H006868FF&): countdown, erasure, climax, danger, ending
    ("&H006868FF&", [
        "nứt làm đôi", "ba mươi phút", "ba mươi giây", "mười phút", "năm phút", "một phút", "vài giây",
        "giây cuối cùng", "lần cuối cùng", "cuối cùng", "lần cuối", "chỉ còn đúng", "chỉ còn",
        "xóa sổ", "xóa miễn phí", "biến mất", "tan biến", "tan dần", "vỡ tan", "đang vỡ", "sắp sập", "tắt hẳn", "sắp tắt",
        "vĩnh viễn", "mãi mãi", "sợ hãi", "nước mắt", "ai khóc", "bật khóc", "đổ sập", "lụi tàn",
        "chết cứng kim", "đến muộn", "lạc mất", "vài phút cuối đời", "chịu dừng lại", "im bặt",
        "đau nhất", "tận thế", "hết giờ", "vụt tắt", "nút xóa", "hủy dữ liệu", "bất động",
        "rút cạn", "bị mù", "lạc rừng", "hoảng loạn", "lạc lối", "rạn sáng",
    ]),
    # Amber Gold (#FFD04C -> &H004CD0FF&): characters, iconic objects, warm light, memories
    ("&H004CD0FF&", [
        "khăn choàng", "máy ảnh phim", "máy ảnh", "cuốn sổ cũ", "cuốn sổ", "tấm ảnh", "bức ảnh", "bức vẽ",
        "đèn lồng", "rực rỡ", "than củi", "mở tiệc", "nâng chén", "mỉm cười", "nụ cười",
        "ánh sáng vàng ấm", "ánh sáng vàng", "ánh sáng quý nhất", "ánh sáng", "vầng sáng", "chùm sáng vàng", "vệt sáng vàng", "dải sáng vàng ấm",
        "kỷ niệm", "ký ức", "nhớ mãi", "nỗi nhớ", "ấm áp",
        "cô bé", "cụ bà", "ông lão", "đứa trẻ", "đám trẻ", "bọn trẻ", "con gái", "cha mẹ",
        "Ren", "nhà lữ hành", "nhiếp ảnh", "cuộn phim", "màn trập", "tấm phim",
        "bốn giờ mười lăm", "bánh răng đồng", "tấm vé tàu", "chiếc đồng hồ", "tháp đồng hồ",
        "đồng hồ", "người thợ", "cô gái", "rực nắng chiều", "vệt sáng vàng", "nắng chiều",
        "tích tắc", "mảnh giấy", "chuyến tàu", "kẹp tóc màu vàng", "kẹp tóc vàng", "kẹp tóc", "sinh nhật",
        "ngọn hải đăng", "hải đăng", "người gác hải đăng", "cây gậy gỗ", "tiếng chuông làng", "tiếng chuông", "vòng gương",
        "cậu bé", "sạp hoa", "bông hướng dương", "hoa hướng dương", "hướng dương", "khăn len cam", "chiếc khăn cam", "khăn cam",
        "hai đồng xu", "đồng xu", "tiền thừa", "tấm bảng phấn", "bảng phấn", "mũ nồi", "nắng thu", "lá phong đỏ", "lá phong",
    ]),
    # Sky Cyan (#59E2FF -> &H00FFE259&): worlds, mystery, sky/moon, time, atmosphere
    ("&H00FFE259&", [
        "ngôi làng", "thế giới", "sương mù", "sương muối", "vầng trăng", "bầu trời", "ánh trăng",
        "khoảnh khắc", "thời gian", "bụi sao", "bụi sáng", "hạt sáng xanh", "vũ trụ", "hư vô", "màn đêm", "mưa đêm", "đêm nay",
        "im lặng", "lặng yên", "lặng thinh", "lặng lẽ", "cơn gió", "gió biển", "gió muối", "ngôi sao", "mặt trăng", "bóng tối",
        "quay ngược", "sân ga", "hai mươi năm", "thành phố đá cổ", "làn khói", "lặng ngắt",
        "đèn neon", "buồng máy kính", "buồng kính", "màn hình xanh", "vệt sáng tím", "đại lộ", "mưa đầu mùa",
        "đại dương", "xanh ngọc", "rừng thông", "vách đá", "đáy cát", "ngọn tháp đá",
        "quảng trường", "mùa thu", "lơ lửng", "trời xanh", "bầu trời xanh",
    ]),
    # Mint Emerald (#6EFFA8 -> &H00A8FF6E&): healing, peace, hope, emotional warmth
    ("&H00A8FF6E&", [
        "bình thản", "bình yên", "bình an", "hạnh phúc", "thật hiền", "trọn vẹn", "yêu thương",
        "dịu dàng", "an yên", "trái tim", "hy vọng", "hi vọng", "thật đẹp", "đẹp nhất", "ở lại",
        "không hối tiếc", "hối tiếc", "tự do", "tha thứ", "thanh thản", "khẽ cười", "tới kịp",
        "nhẹ nhõm", "cười tươi", "giữ lại", "quá quý", "đường về nhà", "những cái ôm",
        "lời hứa", "giữ lời", "cảm ơn", "ấm lòng", "chờ người",
    ]),
]

# Pre-compile flattened (phrase, color) sorted longest-first
_HL_PATTERNS: list[tuple[re.Pattern, str]] = sorted(
    [
        (re.compile(r"(?i)(?<!\w)" + re.escape(phrase) + r"(?!\w)"), color)
        for color, phrases in SEMANTIC_HIGHLIGHTS
        for phrase in phrases
    ],
    key=lambda x: len(x[0].pattern),
    reverse=True,
)


def highlight_ass_keywords(text: str) -> str:
    """Colorize up to 1 special semantic keyword/phrase in a 1-line subtitle cue."""
    for pat, color in _HL_PATTERNS:
        m = pat.search(text)
        if m:
            s, e = m.span()
            return f"{text[:s]}{{\\c{color}}}{text[s:e]}{{\\r}}{text[e:]}"

    # Fallback: highlight a mid-sentence capitalized proper name (e.g. 'Tôi là Đăng') in Amber Gold
    for m_word in re.finditer(r"(?<=\s)([^\W\d_]{2,14})(?=$|[\s,.!?])", text):
        w = m_word.group(1)
        if w[0].isupper() and not w.isupper():
            s, e = m_word.span(1)
            return f"{text[:s]}{{\\c&H004CD0FF&}}{text[s:e]}{{\\r}}{text[e:]}"

    return text


def build_ass_subtitles(shots: list[dict], ass_path: Path, aligned_json: Path | None = None) -> int:
    header = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Segoe UI,54,&H00F8FAFF,&H000000FF,&H00101018,&H80000000,-1,0,0,0,100,100,0,0,1,2.5,1.2,2,40,40,270,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    lines = [header]
    cue_count = 0

    if aligned_json and aligned_json.exists():
        aligned = json.loads(aligned_json.read_text(encoding="utf-8"))
        for c in aligned:
            txt = str(c["text"]).strip().rstrip(",:;")
            if not txt:
                continue
            st = float(c["start"])
            en = max(st + 0.15, float(c["end"]))
            styled_txt = highlight_ass_keywords(txt)
            lines.append(f"Dialogue: 0,{fmt_ass_time(st)},{fmt_ass_time(en)},Default,,0,0,0,,{styled_txt}\n")
            cue_count += 1
        ass_path.write_text("".join(lines), encoding="utf-8-sig")
        return cue_count

    for sh in shots:
        t0 = float(sh["start"])
        t1 = float(sh["end"])
        vo = sh.get("vo", "").strip()
        cues = split_into_short_cues(vo, max_words=6, max_chars=28)
        if not cues:
            continue

        # Weight duration of each cue by character length
        weights = [max(4, len(c)) for c in cues]
        total_w = float(sum(weights))
        span = max(0.2, t1 - t0)
        cur_t = t0

        for idx, (cue, w) in enumerate(zip(cues, weights)):
            dur = span * (w / total_w)
            nxt_t = t1 if idx == len(cues) - 1 else (cur_t + dur)
            # Leave a tiny 0.03s clean gap between cues
            end_t = max(cur_t + 0.15, nxt_t - 0.02)
            styled_cue = highlight_ass_keywords(cue)
            lines.append(f"Dialogue: 0,{fmt_ass_time(cur_t)},{fmt_ass_time(end_t)},Default,,0,0,0,,{styled_cue}\n")
            cur_t = nxt_t
            cue_count += 1

    ass_path.write_text("".join(lines), encoding="utf-8-sig")
    return cue_count


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def assemble(ep_dir: Path, video_path: Path | None = None, mute_sfx_shots: set[str] | None = None) -> None:
    mute_sfx_shots = mute_sfx_shots or set()
    ff_bin = find_ffmpeg_bin()
    if ff_bin:
        os.environ["PATH"] = ff_bin + os.pathsep + os.environ.get("PATH", "")

    timing_path = ep_dir / "timing-map.json"
    if not timing_path.exists():
        raise FileNotFoundError(f"Missing {timing_path}")

    tmap = json.loads(timing_path.read_text(encoding="utf-8"))
    shots = tmap["shots"]

    # Locate input video
    clips_dir = ep_dir / "clips"
    if video_path is None:
        for cand in ("FULL_clean.mp4", "raw_clean.mp4", "FULL.mp4", "raw.mp4"):
            if (clips_dir / cand).exists():
                video_path = clips_dir / cand
                break
        if video_path is None:
            mp4s = sorted(clips_dir.glob("*.mp4"))
            if len(mp4s) == 1:
                video_path = mp4s[0]
            else:
                raise FileNotFoundError(f"No merged input video found in {clips_dir}")

    voice_path = ep_dir / "audio" / "voice.wav"
    if not voice_path.exists():
        raise FileNotFoundError(f"Missing {voice_path}")

    # Optional BGM
    bgm_path = None
    for ext in ("mp3", "wav", "m4a", "ogg"):
        cand = ep_dir / "audio" / f"bgm.{ext}"
        if cand.exists():
            bgm_path = cand
            break

    # Optional channel-wide signature intro motif (channel/assets/channel-intro.wav)
    channel_intro_path = ep_dir.parent.parent / "channel" / "assets" / "channel-intro.wav"
    if not channel_intro_path.exists():
        channel_intro_path = None

    vid_dur = probe_duration(video_path)
    voice_dur = probe_duration(voice_path)
    expected_vids_sum = sum(float(s["vids_dur"]) for s in shots)
    expected_actual_sum = sum(float(s["actual_dur"]) for s in shots)

    print(f"Input video: {video_path.name} ({vid_dur:.2f}s) | Voice: {voice_path.name} ({voice_dur:.2f}s)")
    print(f"Timing map: {len(shots)} shots | Vids sum={expected_vids_sum:.2f}s | Actual voice sum={expected_actual_sum:.2f}s")

    # 1. Build 1-line frameless Vietnamese ASS subtitles (preferring force-aligned timestamps!)
    ass_path = ep_dir / "subtitles.ass"
    aligned_json = ep_dir / "subtitles_aligned.json"
    cue_count = build_ass_subtitles(shots, ass_path, aligned_json=aligned_json)
    print(f"Generated {ass_path.name} with {cue_count} single-line cues (aligned={aligned_json.exists()}).")

    # Check if original FULL.mp4 / raw.mp4 has a real ambient SFX audio stream to preserve!
    sfx_video_path = None
    for cand in ("FULL.mp4", "raw.mp4"):
        p = clips_dir / cand
        if p.exists():
            # Verify audio stream exists
            has_a = subprocess.check_output(
                ["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "stream=codec_name", "-of", "csv=p=0", str(p)],
                text=True,
            ).strip()
            if has_a:
                sfx_video_path = p
                break

    # Escape ASS path for FFmpeg libass filter on Windows (forward slashes + escaped colon)
    ass_ff = str(ass_path.resolve()).replace("\\", "/").replace(":", "\\:")

    # 2. Build video (+ lockstep SFX audio) filter_complex
    v_filters: list[str] = []
    sfx_filters: list[str] = []
    # Detect whether Google Vids exported uniform 5.0s default scenes (with 1-2s white tail after 3s/4s clips)
    five_sec_total = len(shots) * 5.0
    is_uniform_5s_scenes = (
        abs(vid_dur - five_sec_total) <= max(3.5, len(shots) * 0.1)
        and abs(vid_dur - expected_vids_sum) > 5.0
    )
    if is_uniform_5s_scenes:
        scene_step = vid_dur / len(shots)
        scale_ratio = 1.0
        print(
            f"[AUTO-DETECT] Phát hiện mỗi cảnh trên Vids dài mặc định ~{scene_step:.3f}s "
            f"(có đuôi trắng sau clip 3s/4s) -> tự động cắt bỏ sạch 100% đuôi trắng!"
        )
    else:
        scene_step = None
        scale_ratio = vid_dur / expected_vids_sum if abs(vid_dur - expected_vids_sum) <= 2.5 else 1.0

    inputs = ["-i", str(video_path), "-i", str(voice_path)]
    sfx_idx = None
    bgm_idx = None
    intro_idx = None
    if sfx_video_path:
        sfx_idx = len(inputs) // 2
        inputs += ["-i", str(sfx_video_path)]
    if bgm_path:
        bgm_idx = len(inputs) // 2
        inputs += ["-stream_loop", "-1", "-i", str(bgm_path)]
    if channel_intro_path:
        intro_idx = len(inputs) // 2
        inputs += ["-i", str(channel_intro_path)]

    # If video is already trimmed to ~voice_dur (within 1.5s), skip per-shot slicing
    if abs(vid_dur - voice_dur) <= 1.5:
        v_chain = (
            f"[0:v]fps=30,scale=1080:1920:force_original_aspect_ratio=increase,"
            f"crop=1080:1920,subtitles='{ass_ff}'[vout]"
        )
        v_filters.append(v_chain)
        if sfx_idx is not None:
            sfx_filters.append(f"[{sfx_idx}:a]atrim=0:{voice_dur:.3f},asetpts=PTS-STARTPTS,highpass=f=80,volume=-2dB,alimiter=limit=0.85[sfx_bed]")
    else:
        cursor = 0.0
        v_concat_inputs = []
        a_concat_inputs = []
        for idx, sh in enumerate(shots):
            if scene_step is not None:
                # Uniform 5.0s Vids scene: real clip lives in [0 .. vids_dur], rest is white tail -> trim strictly inside vids_dur!
                slot_dur = scene_step
                usable_slot = max(0.2, min(scene_step, float(sh["vids_dur"])) - 0.05)
            else:
                slot_dur = float(sh["vids_dur"]) * scale_ratio
                usable_slot = max(0.2, slot_dur - 0.02)
            target_dur = float(sh["actual_dur"])
            t_start = cursor
            if target_dur <= usable_slot:
                t_end = min(vid_dur, t_start + target_dur)
                v_filters.append(
                    f"[0:v]trim=start={t_start:.3f}:end={t_end:.3f},setpts=PTS-STARTPTS[v{idx}]"
                )
            else:
                # Gently stretch clip with smooth cinematic slow-mo so total duration & every cut stay 100% locked to voice
                t_end = min(vid_dur, t_start + usable_slot)
                stretch = target_dur / max(0.1, t_end - t_start)
                v_filters.append(
                    f"[0:v]trim=start={t_start:.3f}:end={t_end:.3f},setpts={stretch:.5f}*(PTS-STARTPTS)[v{idx}]"
                )
            v_concat_inputs.append(f"[v{idx}]")
            if sfx_idx is not None:
                a_end = min(vid_dur, t_start + min(target_dur, usable_slot))
                if str(sh["id"]) in mute_sfx_shots:
                    sfx_filters.append(
                        f"[{sfx_idx}:a]atrim=start={t_start:.3f}:end={a_end:.3f},asetpts=PTS-STARTPTS,volume=0,apad=whole_dur={target_dur:.3f}[sa{idx}]"
                    )
                else:
                    sfx_filters.append(
                        f"[{sfx_idx}:a]atrim=start={t_start:.3f}:end={a_end:.3f},asetpts=PTS-STARTPTS,apad=whole_dur={target_dur:.3f}[sa{idx}]"
                    )
                a_concat_inputs.append(f"[sa{idx}]")
            cursor += slot_dur

        v_filters.append(
            f"{''.join(v_concat_inputs)}concat=n={len(shots)}:v=1:a=0,"
            f"fps=30,scale=1080:1920:force_original_aspect_ratio=increase,"
            f"crop=1080:1920,subtitles='{ass_ff}'[vout]"
        )
        if sfx_idx is not None:
            sfx_filters.append(
                f"{''.join(a_concat_inputs)}concat=n={len(shots)}:v=0:a=1,highpass=f=80,volume=-2dB,alimiter=limit=0.85[sfx_bed]"
            )

    # 3. Audio filter_complex: Voice Mastering + Lockstep Video SFX + Auto-Ducked BGM
    a_filters: list[str] = list(sfx_filters)
    voice_master = (
        "[1:a]highpass=f=70,"
        "equalizer=f=220:t=q:w=1.2:g=1.5,"
        "equalizer=f=3500:t=q:w=1.5:g=1.5,"
        "acompressor=threshold=-18dB:ratio=2.5:attack=15:release=180,"
        "loudnorm=I=-14:TP=-1.5:LRA=11"
    )

    fade_out_start = max(0.0, voice_dur - 2.0)

    bed_sources = []
    intro_dur = probe_duration(channel_intro_path) if channel_intro_path else 0.0
    if bgm_idx is not None:
        # If a long channel intro (>=8s) plays at 00:00, smoothly bring BGM in near the end of the intro
        bgm_fade_in_st = max(0.0, intro_dur - 3.5) if intro_dur >= 8.0 else 0.0
        bgm_fade_in_d = 3.0 if intro_dur >= 8.0 else 1.5
        a_filters.append(
            f"[{bgm_idx}:a]atrim=0:{voice_dur:.3f},volume=-12dB,"
            f"afade=t=in:st={bgm_fade_in_st:.3f}:d={bgm_fade_in_d:.2f},"
            f"afade=t=out:st={fade_out_start:.3f}:d=2.0[bgm_pre]"
        )
        bed_sources.append("[bgm_pre]")
    if sfx_idx is not None:
        bed_sources.append("[sfx_bed]")
    if intro_idx is not None:
        intro_fade_st = max(0.0, intro_dur - 2.5)
        a_filters.append(
            f"[{intro_idx}:a]volume=-6dB,afade=t=out:st={intro_fade_st:.3f}:d=2.5,apad=whole_dur={voice_dur:.3f}[intro_pre]"
        )
        bed_sources.append("[intro_pre]")

    if bed_sources:
        a_filters.append(f"{voice_master},asplit=2[vo_mix][vo_sc]")
        if len(bed_sources) == 1:
            bed_label = bed_sources[0]
        else:
            a_filters.append(
                f"{''.join(bed_sources)}amix=inputs={len(bed_sources)}:duration=first:normalize=0[bed_pre]"
            )
            bed_label = "[bed_pre]"
        a_filters.append(
            f"{bed_label}[vo_sc]sidechaincompress=threshold=0.05:ratio=2.0:attack=30:release=300[bed_duck]"
        )
        a_filters.append("[vo_mix][bed_duck]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[aout]")
    else:
        a_filters.append(f"{voice_master}[aout]")

    filter_graph = ";".join(v_filters + a_filters)

    out_path = ep_dir / "final.mp4"
    cmd = [
        "ffmpeg", "-y", "-v", "warning", "-stats",
        *inputs,
        "-filter_complex", filter_graph,
        "-map", "[vout]",
        "-map", "[aout]",
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "medium",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-movflags", "+faststart",
        "-shortest",
        str(out_path),
    ]

    print("Running FFmpeg assembly ->", out_path)
    subprocess.check_call(cmd)

    final_dur = probe_duration(out_path)
    size_mb = out_path.stat().st_size / (1024 * 1024)
    print(f"OK: Built {out_path} ({size_mb:.2f} MB, {final_dur:.2f}s, 1080x1920 30fps)")


def main() -> int:
    parser = argparse.ArgumentParser(description="Assemble final 9:16 episode video with FFmpeg.")
    parser.add_argument("episode_dir", type=Path)
    parser.add_argument("--video", type=Path, default=None, help="Optional explicit input MP4 path.")
    parser.add_argument("--mute-sfx-shots", type=str, default="", help="Comma-separated shot IDs to mute in video SFX track (e.g. 06,12).")
    args = parser.parse_args()
    mute_set = {s.strip() for s in args.mute_sfx_shots.split(",") if s.strip()}
    try:
        assemble(args.episode_dir, args.video, mute_sfx_shots=mute_set)
        return 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
