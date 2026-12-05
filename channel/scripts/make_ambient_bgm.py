#!/usr/bin/env python3
r"""
Generate a warm, poetic, cinematic East Asian pentatonic night piano + soft
ambient cello pad + gentle night wind BGM (stereo 48kHz WAV) tailored for
'Trước Khi Thế Giới Tắt — Ngôi Làng Không Ai Khóc'.

Zero external libraries beyond numpy + stdlib wave.

Usage:
  python channel/scripts/make_ambient_bgm.py episodes/ep-01-.../audio/bgm.wav --duration 122
"""

import argparse
import sys
import wave
from pathlib import Path

import numpy as np


SR = 48000


def note_freq(midi: int) -> float:
    return 440.0 * (2.0 ** ((midi - 69) / 12.0))


def synth_piano_note(freq: float, dur: float, velocity: float = 0.7) -> np.ndarray:
    """Warm felt-piano voice with gentle hammer attack and natural harmonic decay."""
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    sig = np.zeros(n, dtype=np.float32)
    # Felt piano harmonic profile (warm fundamental + gentle 2nd/3rd/4th)
    harmonics = [(1.0, 1.0, 1.15), (2.0, 0.34, 1.9), (3.0, 0.12, 2.8), (4.0, 0.04, 3.8)]
    for mult, amp, decay in harmonics:
        env = np.exp(-decay * t)
        sig += amp * env * np.sin(2.0 * np.pi * freq * mult * t)
    # Soft attack ramp (18ms)
    att = min(n, int(SR * 0.018))
    sig[:att] *= np.linspace(0.0, 1.0, att, dtype=np.float32)
    # Gentle tail fade
    rel = min(n, int(SR * 0.25))
    sig[-rel:] *= np.linspace(1.0, 0.0, rel, dtype=np.float32)
    return sig * velocity


def synth_pad_chord(midis: list[int], dur: float, gain: float = 0.18) -> np.ndarray:
    """Lush slow-breathing warm strings/cello pad."""
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    sig = np.zeros(n, dtype=np.float32)
    for m in midis:
        f = note_freq(m)
        # Subtle detuned pair for cinematic chorus warmth
        sig += 0.55 * np.sin(2.0 * np.pi * f * t)
        sig += 0.30 * np.sin(2.0 * np.pi * (f * 1.0025) * t + 0.7)
        sig += 0.15 * np.sin(2.0 * np.pi * (f * 2.0) * t + 1.3)
    # Slow swell envelope
    att = min(n // 2, int(SR * 1.4))
    rel = min(n // 2, int(SR * 1.6))
    sig[:att] *= np.linspace(0.0, 1.0, att, dtype=np.float32) ** 1.4
    sig[-rel:] *= np.linspace(1.0, 0.0, rel, dtype=np.float32) ** 1.4
    return sig * (gain / max(1, len(midis)))


def apply_simple_reverb(mono: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Create wide stereo cinematic reverb using multi-tap feedback delays."""
    n = len(mono)
    left = mono.copy()
    right = mono.copy()
    taps_l = [(0.071, 0.32), (0.143, 0.24), (0.257, 0.18), (0.411, 0.12), (0.613, 0.08)]
    taps_r = [(0.089, 0.30), (0.173, 0.23), (0.293, 0.17), (0.467, 0.11), (0.677, 0.07)]
    for d_sec, g in taps_l:
        d = int(SR * d_sec)
        if d < n:
            left[d:] += mono[:-d] * g
    for d_sec, g in taps_r:
        d = int(SR * d_sec)
        if d < n:
            right[d:] += mono[:-d] * g
    return left, right


def generate_bgm(out_path: Path, duration: float = 122.0) -> None:
    n_total = int(SR * duration)
    mix = np.zeros(n_total, dtype=np.float32)

    # Emotional progression in D minor / D pentatonic (mysterious -> poignant -> warm bittersweet)
    # 4-bar chord cycle (~16 seconds per cycle)
    chords = [
        [50, 57, 62, 65],  # Dm9 (mystery / mist)
        [46, 53, 58, 62],  # Bbmaj7 (nostalgia)
        [48, 55, 60, 64],  # C6 (warmth / lanterns)
        [45, 52, 57, 60],  # Am7 (bittersweet twilight)
    ]

    # Gentle felt-piano arpeggio motifs per bar (4s per chord)
    melodies = [
        [(0.0, 69, 2.8, 0.42), (1.0, 74, 2.6, 0.36), (2.2, 72, 2.4, 0.34), (3.1, 69, 2.2, 0.30)],
        [(0.0, 65, 2.8, 0.40), (1.1, 70, 2.6, 0.34), (2.3, 69, 2.5, 0.36), (3.2, 65, 2.2, 0.28)],
        [(0.0, 67, 2.8, 0.40), (1.0, 72, 2.6, 0.36), (2.0, 76, 2.8, 0.38), (3.1, 74, 2.3, 0.32)],
        [(0.0, 69, 3.0, 0.42), (1.2, 67, 2.6, 0.34), (2.4, 64, 3.0, 0.32)],
    ]

    t_cur = 0.0
    bar_idx = 0
    bar_len = 4.0

    while t_cur < duration - 1.0:
        c_idx = bar_idx % len(chords)
        # Emotional arc multiplier: subtle mystery at start, fuller warmth around climax (65s-105s), soft outro
        if t_cur < 30.0:
            arc = 0.72
        elif t_cur < 60.0:
            arc = 0.85
        elif t_cur < 102.0:
            arc = 1.05
        else:
            arc = 0.78

        # Place warm string pad
        pad = synth_pad_chord(chords[c_idx], bar_len + 1.2, gain=0.22 * arc)
        s0 = int(t_cur * SR)
        s1 = min(n_total, s0 + len(pad))
        mix[s0:s1] += pad[: s1 - s0]

        # Place felt piano melody notes
        for offset, midi, ndur, vel in melodies[c_idx]:
            # Add gentle octave shimmer on climax section (64s-98s)
            note = synth_piano_note(note_freq(midi), ndur, velocity=vel * arc)
            ns0 = int((t_cur + offset) * SR)
            ns1 = min(n_total, ns0 + len(note))
            if ns0 < n_total:
                mix[ns0:ns1] += note[: ns1 - ns0]
            if 64.0 <= t_cur <= 96.0 and offset in (0.0, 2.0):
                shimmer = synth_piano_note(note_freq(midi + 12), ndur * 0.9, velocity=vel * 0.22)
                ss1 = min(n_total, ns0 + len(shimmer))
                if ns0 < n_total:
                    mix[ns0:ss1] += shimmer[: ss1 - ns0]

        t_cur += bar_len
        bar_idx += 1

    # Add ultra-soft filtered night breeze bed
    rng = np.random.default_rng(101)
    noise = rng.normal(0.0, 1.0, n_total).astype(np.float32)
    # Simple 2-stage low-pass smoothing for warm wind hush
    kernel = np.ones(180, dtype=np.float32) / 180.0
    wind = np.convolve(noise, kernel, mode="same")
    wind_lfo = 0.5 + 0.5 * np.sin(2.0 * np.pi * 0.08 * (np.arange(n_total, dtype=np.float32) / SR))
    mix += wind * (0.045 * wind_lfo)

    # Stereo reverb & normalize cleanly
    left, right = apply_simple_reverb(mix)
    peak = max(float(np.abs(left).max()), float(np.abs(right).max()), 1e-6)
    scale = 0.72 / peak
    left *= scale
    right *= scale

    # Fade in (1.5s) and fade out (2.5s)
    fi = min(n_total, int(SR * 1.5))
    fo = min(n_total, int(SR * 2.5))
    left[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)
    right[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)
    left[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)
    right[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)

    stereo = np.stack([left, right], axis=1)
    pcm = np.clip(np.rint(stereo * 32767.0), -32768, 32767).astype(np.int16)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out_path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())

    print(f"OK: Generated atmospheric piano/cello BGM -> {out_path} ({duration:.1f}s, 48kHz stereo)")


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("output_wav", type=Path)
    p.add_argument("--duration", type=float, default=122.0)
    a = p.parse_args()
    generate_bgm(a.output_wav, a.duration)
