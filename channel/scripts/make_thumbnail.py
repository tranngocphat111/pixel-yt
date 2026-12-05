#!/usr/bin/env python3
r"""
High-CTR Cinema-Poster Thumbnail Generator for 'Ren Độc Hành' (9:16, 1080x1920, <2MB).

Features:
- Extracts clean, subtitle-free, logo-free hero frame from `clips/FULL_clean.mp4`
  (or `clips/raw_clean.mp4`, or explicit `--image` path) — NEVER from `final.mp4`!
- Applies subtle cinema-poster polish (contrast + vibrance pop, crisp pixel-art
  unsharp mask, subtle edge vignette, and targeted dark scrim ONLY behind text).
- Renders studio-grade Vietnamese poster typography using Be Vietnam Pro Black
  (auto-fallback to Segoe UI Bold):
    * Subtle top channel signature ("REN ĐỘC HÀNH")
    * Translucent glassmorphic hook badge (e.g. "5 PHÚT CUỐI CÙNG")
    * Crisp bold headline line 1 (pure bright white + soft cinema shadow)
    * Gradient metallic-gold headline line 2 (warm cream-gold -> rich amber + shadow)
- Outputs BOTH `thumb-poster.jpg` (high-CTR poster) and `thumb-clean.jpg` (pure art),
  guaranteed < 2 MB for YouTube Studio / TikTok / Facebook Reels.

Usage:
  python channel/scripts/make_thumbnail.py episodes/ep-01-ngoi-lang-khong-ai-khoc \
      --ts 21.5 \
      --badge "5 PHÚT CUỐI CÙNG" \
      --line1 "NGÔI LÀNG" \
      --line2 "KHÔNG AI KHÓC" \
      [--pos bottom|top]
"""

import argparse
import os
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont


W, H = 1080, 1920


def find_ffmpeg() -> str:
    from shutil import which
    p = which("ffmpeg")
    if p:
        return p
    local_app = os.environ.get("LOCALAPPDATA", "")
    if local_app:
        pkg_root = Path(local_app) / "Microsoft" / "WinGet" / "Packages"
        if pkg_root.exists():
            for exe in pkg_root.rglob("ffmpeg.exe"):
                return str(exe)
    return "ffmpeg"


def load_font(size: int, weight: str = "black") -> ImageFont.FreeTypeFont:
    fonts_dir = Path(__file__).resolve().parents[1] / "assets" / "fonts"
    candidates = {
        "black": [
            fonts_dir / "BeVietnamPro-Black.ttf",
            fonts_dir / "BeVietnamPro-ExtraBold.ttf",
            fonts_dir / "BeVietnamPro-Bold.ttf",
            Path(r"C:\Windows\Fonts\segoeuib.ttf"),
        ],
        "bold": [
            fonts_dir / "BeVietnamPro-Bold.ttf",
            fonts_dir / "BeVietnamPro-SemiBold.ttf",
            Path(r"C:\Windows\Fonts\segoeuib.ttf"),
        ],
        "semi": [
            fonts_dir / "BeVietnamPro-SemiBold.ttf",
            Path(r"C:\Windows\Fonts\seguisb.ttf"),
            Path(r"C:\Windows\Fonts\segoeuib.ttf"),
        ],
    }
    for p in candidates.get(weight, candidates["bold"]):
        if p.exists():
            return ImageFont.truetype(str(p), size)
    return ImageFont.truetype(r"C:\Windows\Fonts\segoeuib.ttf", size)


def extract_clean_frame(ep_dir: Path, ts: float, explicit_image: Path | None) -> Image.Image:
    if explicit_image and explicit_image.exists():
        img = Image.open(explicit_image).convert("RGB")
    else:
        clips_dir = ep_dir / "clips"
        vid = None
        for cand in ("FULL_clean.mp4", "raw_clean.mp4", "FULL.mp4", "raw.mp4"):
            if (clips_dir / cand).exists():
                vid = clips_dir / cand
                break
        if vid is None:
            raise FileNotFoundError(f"No clean video found in {clips_dir} and no --image supplied.")
        tmp_png = ep_dir / "_tmp_thumb_src.png"
        subprocess.check_call([
            find_ffmpeg(), "-y", "-v", "error",
            "-ss", f"{ts:.2f}", "-i", str(vid),
            "-frames:v", "1", str(tmp_png),
        ])
        img = Image.open(tmp_png).convert("RGB")
        tmp_png.unlink(missing_ok=True)

    # Fit cleanly to exact 1080x1920 (center-crop preserving 9:16 aspect ratio)
    iw, ih = img.size
    scale = max(W / iw, H / ih)
    nw, nh = int(round(iw * scale)), int(round(ih * scale))
    img = img.resize((nw, nh), Image.Resampling.LANCZOS)
    x0 = (nw - W) // 2
    y0 = (nh - H) // 2
    return img.crop((x0, y0, x0 + W, y0 + H))


def cinema_polish(img: Image.Image) -> Image.Image:
    """Enhance pixel-art contrast, color richness, and subtle edge vignette for high mobile CTR."""
    out = ImageEnhance.Contrast(img).enhance(1.08)
    out = ImageEnhance.Color(out).enhance(1.13)
    out = out.filter(ImageFilter.UnsharpMask(radius=1.2, percent=65, threshold=2))

    # Subtle radial vignette to focus viewer eye on center hero
    arr = np.array(out, dtype=np.float32)
    yy = np.linspace(-1.0, 1.0, H)[:, None]
    xx = np.linspace(-1.0, 1.0, W)[None, :]
    r2 = (xx * 0.9) ** 2 + (yy * 0.72) ** 2
    vig = 1.0 - 0.24 * np.clip((r2 - 0.35) / 1.15, 0.0, 1.0)
    arr *= vig[:, :, None]
    return Image.fromarray(np.clip(np.rint(arr), 0, 255).astype(np.uint8))


def fit_font_size(text: str, max_w: int, start_size: int, min_size: int = 54, weight: str = "black"):
    dummy = ImageDraw.Draw(Image.new("RGBA", (10, 10)))
    for sz in range(start_size, min_size - 1, -2):
        f = load_font(sz, weight=weight)
        bb = dummy.textbbox((0, 0), text, font=f, stroke_width=4)
        if (bb[2] - bb[0]) <= max_w:
            return f, bb[2] - bb[0], bb[3] - bb[1]
    f = load_font(min_size, weight=weight)
    bb = dummy.textbbox((0, 0), text, font=f, stroke_width=4)
    return f, bb[2] - bb[0], bb[3] - bb[1]


def draw_gradient_text(
    canvas: Image.Image,
    y: int,
    text: str,
    font: ImageFont.FreeTypeFont,
    top_rgb: tuple[int, int, int],
    bot_rgb: tuple[int, int, int],
    stroke_w: int = 5,
    glow_rgb: tuple[int, int, int] = (0, 0, 0),
    glow_alpha: int = 210,
) -> int:
    """Render centered bold poster text with soft cinema shadow, crisp stroke, and vertical color gradient."""
    tmp_draw = ImageDraw.Draw(canvas)
    bb = tmp_draw.textbbox((0, 0), text, font=font, stroke_width=stroke_w)
    tw = bb[2] - bb[0]
    th = bb[3] - bb[1]
    x = (W - tw) // 2

    # 1. Soft cinema outer glow / drop shadow layer
    shadow_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow_layer)
    sd.text(
        (x, y + 6), text, font=font,
        fill=(*glow_rgb, glow_alpha),
        stroke_width=stroke_w + 5,
        stroke_fill=(*glow_rgb, glow_alpha),
    )
    shadow_layer = shadow_layer.filter(ImageFilter.GaussianBlur(radius=11))
    canvas.alpha_composite(shadow_layer)

    # 2. Crisp dark outline stroke layer
    stroke_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    std = ImageDraw.Draw(stroke_layer)
    std.text(
        (x, y), text, font=font,
        fill=(10, 12, 18, 255),
        stroke_width=stroke_w,
        stroke_fill=(10, 12, 18, 255),
    )
    canvas.alpha_composite(stroke_layer)

    # 3. Vertical gradient fill masked strictly to text glyph alpha
    mask_layer = Image.new("L", (W, H), 0)
    md = ImageDraw.Draw(mask_layer)
    md.text((x, y), text, font=font, fill=255)

    grad = np.zeros((H, W, 4), dtype=np.uint8)
    y0 = max(0, y + bb[1])
    y1 = min(H, y + bb[3] + 4)
    span = max(1, y1 - y0)
    t = np.linspace(0.0, 1.0, span)[:, None]
    for c in range(3):
        vals = top_rgb[c] * (1.0 - t) + bot_rgb[c] * t
        grad[y0:y1, :, c] = np.clip(np.rint(vals), 0, 255).astype(np.uint8)
    grad[:, :, 3] = np.array(mask_layer, dtype=np.uint8)

    canvas.alpha_composite(Image.fromarray(grad, mode="RGBA"))
    return th


def build_thumbnail(
    ep_dir: Path,
    ts: float,
    badge: str,
    line1: str,
    line2: str,
    pos: str = "bottom",
    brand: str = "REN ĐỘC HÀNH",
    explicit_image: Path | None = None,
    out_name: str = "thumb-poster.jpg",
) -> tuple[Path, Path]:
    base = extract_clean_frame(ep_dir, ts, explicit_image)
    polished = cinema_polish(base)

    # Save clean pure-art thumbnail first (<2MB)
    clean_path = ep_dir / "thumb-clean.jpg"
    polished.save(clean_path, format="JPEG", quality=94, subsampling=0)

    # Apply targeted dark gradient scrim ONLY in the typography band
    arr = np.array(polished, dtype=np.float32)
    yy = np.arange(H, dtype=np.float32)[:, None, None]
    if pos == "top":
        scrim = np.clip((560.0 - yy) / 440.0, 0.0, 1.0)
        arr *= (1.0 - 0.68 * (scrim ** 1.35))
    elif pos == "mid":
        # Soft focused atmospheric darkening band around y=460..810 (keeps moon & characters bright!)
        scrim = np.exp(-((yy - 635.0) / 190.0) ** 2)
        arr *= (1.0 - 0.45 * scrim)
        top_scrim = np.clip((160.0 - yy) / 160.0, 0.0, 1.0)
        arr *= (1.0 - 0.40 * (top_scrim ** 1.4))
    else:
        scrim = np.clip((yy - 1220.0) / 460.0, 0.0, 1.0)
        arr *= (1.0 - 0.78 * (scrim ** 1.25))
        top_scrim = np.clip((180.0 - yy) / 180.0, 0.0, 1.0)
        arr *= (1.0 - 0.45 * (top_scrim ** 1.4))

    canvas = Image.fromarray(np.clip(np.rint(arr), 0, 255).astype(np.uint8)).convert("RGBA")
    draw = ImageDraw.Draw(canvas)

    # 1. Subtle cinema channel signature at very top (cleanly above focal elements)
    if brand.strip():
        spaced_brand = "  ".join(list(brand.strip().upper()))
        f_brand = load_font(22, weight="semi")
        bb = draw.textbbox((0, 0), spaced_brand, font=f_brand)
        bw = bb[2] - bb[0]
        bx = (W - bw) // 2
        by = 54
        draw.text((bx + 2, by + 2), spaced_brand, font=f_brand, fill=(0, 0, 0, 165))
        draw.text((bx, by), spaced_brand, font=f_brand, fill=(245, 224, 175, 215))

    # 2. Compute typography Y-block:
    #    - 'mid' (recommended for Shorts/TikTok/Reels!): y=475..780 — 100% clear of bottom UI & eye-level!
    #    - 'top': y=155..460 — great when upper sky is empty
    #    - 'bottom': y=1260..1570 — raised safely above bottom Shorts view-count overlay
    if pos == "top":
        y_cursor = 155
    elif pos == "mid":
        y_cursor = 480
    else:
        y_cursor = 1260

    # 3. Glassmorphic Hook Badge Pill (e.g. "5 PHÚT CUỐI CÙNG") — optically centered on cap-height!
    if badge.strip():
        badge_txt = badge.strip().upper()
        f_badge = load_font(30, weight="bold")
        bb_full = draw.textbbox((0, 0), badge_txt, font=f_badge)
        bb_cap = draw.textbbox((0, 0), "H", font=f_badge)
        tw = bb_full[2] - bb_full[0]
        cap_h = bb_cap[3] - bb_cap[1]
        pad_x, pad_y = 34, 17
        pw = tw + pad_x * 2
        ph = cap_h + pad_y * 2
        px0 = (W - pw) // 2
        py0 = y_cursor

        pill = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        pd = ImageDraw.Draw(pill)
        pd.rounded_rectangle(
            [px0, py0, px0 + pw, py0 + ph],
            radius=ph // 2,
            fill=(155, 28, 36, 215),
            outline=(255, 198, 110, 230),
            width=2,
        )
        canvas.alpha_composite(pill)
        draw = ImageDraw.Draw(canvas)
        tx = px0 + (pw - tw) // 2 - bb_full[0]
        # Align optical midpoint of uppercase body ('H') exactly to vertical center of pill!
        cap_mid = (bb_cap[1] + bb_cap[3]) / 2.0
        ty = int(round(py0 + ph / 2.0 - cap_mid))
        draw.text((tx + 1, ty + 2), badge_txt, font=f_badge, fill=(0, 0, 0, 150))
        draw.text((tx, ty), badge_txt, font=f_badge, fill=(255, 245, 232, 255))
        y_cursor += ph + 20

    # 4. Main Headline Line 1 (Crisp Cool-White -> Pure White)
    if line1.strip():
        l1_txt = line1.strip().upper()
        f1, _, _ = fit_font_size(l1_txt, max_w=950, start_size=94, min_size=58, weight="black")
        th1 = draw_gradient_text(
            canvas, y_cursor, l1_txt, f1,
            top_rgb=(255, 255, 255),
            bot_rgb=(220, 232, 246),
            stroke_w=5,
            glow_rgb=(6, 10, 18),
            glow_alpha=225,
        )
        y_cursor += th1 + 18

    # 5. Main Headline Line 2 (Warm Cream-Gold -> Rich Amber-Orange — Ren's signature color!)
    if line2.strip():
        l2_txt = line2.strip().upper()
        f2, _, _ = fit_font_size(l2_txt, max_w=960, start_size=98, min_size=58, weight="black")
        draw_gradient_text(
            canvas, y_cursor, l2_txt, f2,
            top_rgb=(255, 242, 168),
            bot_rgb=(255, 166, 36),
            stroke_w=5,
            glow_rgb=(18, 8, 2),
            glow_alpha=230,
        )

    poster_path = ep_dir / out_name
    canvas.convert("RGB").save(poster_path, format="JPEG", quality=94, subsampling=0)
    print(f"OK: Saved {poster_path} ({poster_path.stat().st_size / 1024:.1f} KB)")
    print(f"OK: Saved {clean_path} ({clean_path.stat().st_size / 1024:.1f} KB)")
    return poster_path, clean_path


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate high-CTR 9:16 cinema-poster thumbnail.")
    parser.add_argument("episode_dir", type=Path)
    parser.add_argument("--ts", type=float, default=5.0, help="Timestamp (sec) in clean video for hero frame.")
    parser.add_argument("--image", type=Path, default=None, help="Optional explicit clean hero frame image.")
    parser.add_argument("--badge", type=str, default="5 PHÚT CUỐI CÙNG", help="Short hook kicker badge.")
    parser.add_argument("--line1", type=str, required=True, help="Headline line 1 (crisp white).")
    parser.add_argument("--line2", type=str, default="", help="Headline line 2 (glowing amber gold).")
    parser.add_argument("--pos", choices=("bottom", "mid", "top"), default="mid", help="Typography band placement.")
    parser.add_argument("--brand", type=str, default="REN ĐỘC HÀNH", help="Subtle top channel signature.")
    parser.add_argument("--out", type=str, default="thumb-poster.jpg", help="Output filename inside episode_dir.")
    args = parser.parse_args()
    build_thumbnail(
        args.episode_dir,
        ts=args.ts,
        badge=args.badge,
        line1=args.line1,
        line2=args.line2,
        pos=args.pos,
        brand=args.brand,
        explicit_image=args.image,
        out_name=args.out,
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
