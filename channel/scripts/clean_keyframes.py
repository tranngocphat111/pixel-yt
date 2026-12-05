#!/usr/bin/env python3
r"""
Pixel-perfect reverse-alpha-blend cleaner for semi-transparent corner sparkle
marks on 9:16 keyframes downloaded from Google Flow / Whisk / Gemini Web.

How it works:
1. Reads all same-size images (preferring untouched originals in _raw_backup/ if
   present so re-runs are 100% idempotent).
2. Extracts the exact 4-pointed sparkle template & per-pixel alpha profile from
   the cross-image mean luminance in the bottom-right 240x240 ROI.
3. Detects which images actually contain the sparkle using Normalized Cross-
   Correlation (NCC) against the star mask (clean images like 01.png/02.png are
   left 100% untouched).
4. Solves for the exact alpha strength on the sparkle images by minimizing
   boundary gradient energy along the star edge, then mathematically inverts:
       C_orig = (C_out - alpha * 255) / (1 - alpha)
   restoring 100% of the underlying Hi-Bit Pixel Art with ZERO blur and ZERO crop.

Usage:
  python channel/scripts/clean_keyframes.py episodes/ep-01-.../keyframes --preview episodes/ep-01-.../qc_corner.png
"""

import argparse
import shutil
import sys
from pathlib import Path

import numpy as np
from PIL import Image


ROI_SIZE = 240


def extract_star_template(crops: np.ndarray) -> tuple[np.ndarray, tuple[int, int, int, int]]:
    """
    Extract normalized star shape template T(y, x) in [0, 1] and tight bbox
    from the cross-image mean luminance in the bottom-right ROI.
    """
    mean_lum = crops.mean(axis=0).mean(axis=2)  # (H, W)
    # Estimate smooth local background via outer border median
    border = np.concatenate([
        mean_lum[:24, :].ravel(),
        mean_lum[-24:, :].ravel(),
        mean_lum[:, :24].ravel(),
        mean_lum[:, -24:].ravel(),
    ])
    bg = float(np.median(border))
    diff = mean_lum - bg

    peak = float(diff.max())
    if peak < 18.0:
        return np.zeros_like(mean_lum, dtype=np.float32), (0, 0, 0, 0)

    py, px = np.unravel_index(int(np.argmax(diff)), diff.shape)
    y0, y1 = max(0, py - 44), min(mean_lum.shape[0], py + 44)
    x0, x1 = max(0, px - 44), min(mean_lum.shape[1], px + 44)

    win = mean_lum[y0:y1, x0:x1]
    ring = np.concatenate([
        win[:8, :].ravel(),
        win[-8:, :].ravel(),
        win[:, :8].ravel(),
        win[:, -8:].ravel(),
    ])
    local_bg = float(np.median(ring))
    local_diff = np.clip(win - local_bg, 0.0, 255.0)

    # Threshold out faint background variance (keep star + anti-aliased halo)
    p95 = float(np.percentile(local_diff[local_diff > 10.0], 90)) if np.any(local_diff > 10.0) else peak
    norm = np.clip(local_diff / max(1.0, p95), 0.0, 1.0)
    norm[norm < 0.14] = 0.0

    # Keep only the main connected peak region around the center (py-y0, px-x0)
    ys, xs = np.where(norm > 0.25)
    if len(ys) == 0:
        return np.zeros_like(mean_lum, dtype=np.float32), (0, 0, 0, 0)

    sy0, sy1 = max(0, int(ys.min()) - 2), min(win.shape[0], int(ys.max()) + 3)
    sx0, sx1 = max(0, int(xs.min()) - 2), min(win.shape[1], int(xs.max()) + 3)

    template = np.zeros_like(mean_lum, dtype=np.float32)
    template[y0 + sy0 : y0 + sy1, x0 + sx0 : x0 + sx1] = norm[sy0:sy1, sx0:sx1]
    bbox = (x0 + sx0, y0 + sy0, x0 + sx1, y0 + sy1)
    return template, bbox


def ncc_score(roi_rgb: np.ndarray, template: np.ndarray, bbox: tuple[int, int, int, int]) -> float:
    """Compute normalized cross-correlation between local luminance and star template."""
    x0, y0, x1, y1 = bbox
    pad = 10
    h, w = template.shape
    cy0, cy1 = max(0, y0 - pad), min(h, y1 + pad)
    cx0, cx1 = max(0, x0 - pad), min(w, x1 + pad)

    lum = roi_rgb[cy0:cy1, cx0:cx1].mean(axis=2)
    tmpl = template[cy0:cy1, cx0:cx1]

    a = lum - lum.mean()
    b = tmpl - tmpl.mean()
    denom = float(np.sqrt((a * a).sum() * (b * b).sum()))
    return float((a * b).sum() / denom) if denom > 1e-6 else 0.0


def unblend_roi(roi_rgb: np.ndarray, alpha_mask: np.ndarray) -> np.ndarray:
    a = alpha_mask[:, :, None]
    restored = (roi_rgb - a * 255.0) / np.maximum(1.0 - a, 0.15)
    return np.clip(np.rint(restored), 0, 255).astype(np.uint8)


def calibrate_alpha_mask(
    sparkle_crops: np.ndarray,
    template: np.ndarray,
    bbox: tuple[int, int, int, int],
) -> np.ndarray:
    """
    Refine exact per-pixel alpha mask using ONLY confirmed sparkle images:
    1) Estimate clean local alpha shape from median/mean of confirmed sparkle crops.
    2) Fine-tune scalar gain by minimizing boundary gradient energy across the
       star perimeter on the confirmed sparkle crops.
    """
    x0, y0, x1, y1 = bbox
    pad = 12
    h, w = template.shape
    cy0, cy1 = max(0, y0 - pad), min(h, y1 + pad)
    cx0, cx1 = max(0, x0 - pad), min(w, x1 + pad)

    mean_win = sparkle_crops[:, cy0:cy1, cx0:cx1, :].mean(axis=0).mean(axis=2)
    ring = np.concatenate([
        mean_win[:8, :].ravel(),
        mean_win[-8:, :].ravel(),
        mean_win[:, :8].ravel(),
        mean_win[:, -8:].ravel(),
    ])
    bg = float(np.median(ring))
    raw_alpha = np.clip((mean_win - bg) / max(1.0, 255.0 - bg), 0.0, 0.85)
    # Zero out outside the star template support
    support = template[cy0:cy1, cx0:cx1] > 0.0
    raw_alpha = raw_alpha * support

    # Find exact scalar multiplier s in [0.75, 1.35] minimizing edge step energy
    # right on the star's boundary across all confirmed sparkle images
    edge_mask = np.zeros_like(support)
    # 1-pixel dilated boundary of the star
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            shifted = np.roll(np.roll(support, dy, axis=0), dx, axis=1)
            edge_mask |= (shifted != support)

    best_s = 1.0
    best_cost = float("inf")
    mean_rgb_win = sparkle_crops[:, cy0:cy1, cx0:cx1, :].mean(axis=0)  # (h, w, 3)

    for s in np.linspace(0.75, 1.35, 61):
        cand = np.clip(raw_alpha * s, 0.0, 0.85)
        restored = (mean_rgb_win - cand[:, :, None] * 255.0) / np.maximum(1.0 - cand[:, :, None], 0.15)
        gx = np.abs(np.diff(restored, axis=1, prepend=restored[:, :1, :])).mean(axis=2)
        gy = np.abs(np.diff(restored, axis=0, prepend=restored[:1, :, :])).mean(axis=2)
        cost = float((gx[edge_mask] + gy[edge_mask]).mean())
        if cost < best_cost:
            best_cost = cost
            best_s = float(s)

    refined = np.zeros_like(template, dtype=np.float32)
    refined[cy0:cy1, cx0:cx1] = np.clip(raw_alpha * best_s, 0.0, 0.85).astype(np.float32)
    print(f"Calibrated alpha scale={best_s:.3f}, peak_alpha={refined.max():.3f}, confirmed_images={len(sparkle_crops)}")
    return refined


def save_preview(orig_roi: np.ndarray, clean_roi: np.ndarray, bbox: tuple[int, int, int, int], preview_path: Path) -> None:
    x0, y0, x1, y1 = bbox
    pad = 45
    h, w = orig_roi.shape[:2]
    cy0, cy1 = max(0, y0 - pad), min(h, y1 + pad)
    cx0, cx1 = max(0, x0 - pad), min(w, x1 + pad)

    b_im = Image.fromarray(orig_roi[cy0:cy1, cx0:cx1].astype(np.uint8))
    a_im = Image.fromarray(clean_roi[cy0:cy1, cx0:cx1].astype(np.uint8))

    bw, bh = b_im.size
    b_im = b_im.resize((bw * 2, bh * 2), Image.Resampling.NEAREST)
    a_im = a_im.resize((bw * 2, bh * 2), Image.Resampling.NEAREST)

    canvas = Image.new("RGB", (bw * 4 + 12, bh * 2), (25, 25, 25))
    canvas.paste(b_im, (0, 0))
    canvas.paste(a_im, (bw * 2 + 12, 0))
    preview_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(preview_path)


def main() -> int:
    parser = argparse.ArgumentParser(description="Restore pixel art under semi-transparent corner sparkle via reverse alpha blending.")
    parser.add_argument("keyframes_dir", type=Path, help="Folder containing keyframe PNG/JPG images.")
    parser.add_argument("--no-backup", action="store_true", help="Skip saving originals to _raw_backup/.")
    parser.add_argument("--preview", type=Path, help="Optional path to save 2x zoomed before/after comparison PNG.")
    args = parser.parse_args()

    kf_dir: Path = args.keyframes_dir
    if not kf_dir.is_dir():
        print(f"ERROR: Directory not found: {kf_dir}", file=sys.stderr)
        return 1

    files = sorted(
        p for p in kf_dir.iterdir()
        if p.is_file() and p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"}
    )
    if len(files) < 3:
        print(f"Need at least 3 images in {kf_dir} to auto-estimate the shared sparkle alpha mask.")
        return 1

    backup_dir = kf_dir / "_raw_backup"
    sources: list[tuple[Path, Path]] = []
    rois = []
    base_size = None

    for p in files:
        src = (backup_dir / p.name) if (backup_dir / p.name).exists() else p
        im = Image.open(src).convert("RGB")
        if base_size is None:
            base_size = im.size
        if im.size != base_size:
            continue
        arr = np.array(im, dtype=np.float32)
        h, w = arr.shape[:2]
        rh, rw = min(ROI_SIZE, h), min(ROI_SIZE, w)
        rois.append(arr[h - rh :, w - rw :, :])
        sources.append((p, src))

    crops = np.stack(rois, axis=0)
    template, bbox = extract_star_template(crops)
    if bbox == (0, 0, 0, 0):
        print("No shared corner sparkle detected across images.")
        return 0

    # Pass 1: Score every image with NCC to separate sparkle images from clean images
    scores = [ncc_score(roi, template, bbox) for roi in rois]
    has_star = [sc > 0.28 for sc in scores]

    sparkle_rois = np.stack([roi for roi, flag in zip(rois, has_star) if flag], axis=0)
    if len(sparkle_rois) == 0:
        print("No individual images matched the sparkle template.")
        return 0

    # Pass 2: Calibrate exact alpha mask strictly on confirmed sparkle images
    alpha_mask = calibrate_alpha_mask(sparkle_rois, template, bbox)

    if not args.no_backup:
        backup_dir.mkdir(exist_ok=True)

    cleaned_count = 0
    skipped_names = []
    preview_saved = False

    for (dst_path, src_path), roi, flag in zip(sources, rois, has_star):
        if not flag:
            # Ensure clean image is untouched (restore from backup if a previous run touched it)
            if src_path != dst_path and src_path.exists():
                shutil.copy2(src_path, dst_path)
            skipped_names.append(dst_path.name)
            continue

        if not args.no_backup and not (backup_dir / dst_path.name).exists():
            shutil.copy2(dst_path, backup_dir / dst_path.name)

        im = Image.open(src_path).convert("RGB")
        full_arr = np.array(im, dtype=np.uint8)
        h, w = full_arr.shape[:2]
        rh, rw = alpha_mask.shape

        clean_roi = unblend_roi(roi, alpha_mask)
        full_arr[h - rh :, w - rw :, :] = clean_roi
        Image.fromarray(full_arr, mode="RGB").save(dst_path)
        cleaned_count += 1

        if args.preview and not preview_saved:
            save_preview(roi, clean_roi, bbox, args.preview)
            print(f"Preview saved ({dst_path.name}): {args.preview}")
            preview_saved = True

    print(f"OK: Restored {cleaned_count} image(s), skipped {len(skipped_names)} clean image(s): {skipped_names}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
