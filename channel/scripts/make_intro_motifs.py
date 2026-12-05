"""
Generate 3 copyright-free, versatile (all-genre) signature opening motifs
for 'Trước Khi Thế Giới Tắt' (warm, nostalgic, cinematic — zero horror/eerie vibe).

Outputs to d:\pixel-yt\channel\assets\intro-motifs\:
  1. opt1_warm_piano_brand.wav   - Warm Ghibli-like 4-note Cmaj9 felt piano signature (4.5s)
  2. opt2_shutter_acoustic.wav   - Crisp film camera shutter + warm acoustic guitar arpeggio (4.5s)
  3. opt3_cozy_rhodes_kalimba.wav - Cozy storytelling Rhodes + wooden kalimba pentatonic hook (4.5s)
"""

import os
import wave
import numpy as np

SR = 48000
OUT_DIR = r"d:\pixel-yt\channel\assets\intro-motifs"
os.makedirs(OUT_DIR, exist_ok=True)


def save_stereo_wav(path: str, left: np.ndarray, right: np.ndarray, peak_db: float = -3.0):
    stereo = np.stack([left, right], axis=1)
    peak = np.max(np.abs(stereo)) + 1e-9
    target = 10 ** (peak_db / 20.0)
    stereo = np.clip(stereo * (target / peak), -0.98, 0.98)
    pcm = (stereo * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def warm_reverb(left: np.ndarray, right: np.ndarray, wet: float = 0.22):
    """Light, airy studio room reverb (no dark cavernous horror tail)."""
    out_l = left.copy()
    out_r = right.copy()
    taps = [
        (0.023, 0.38, 0.25),
        (0.041, 0.24, 0.36),
        (0.067, 0.26, 0.18),
        (0.097, 0.16, 0.22),
        (0.143, 0.14, 0.11),
        (0.199, 0.09, 0.12),
    ]
    n = len(left)
    for d_sec, gl, gr in taps:
        d = int(d_sec * SR)
        if d < n:
            out_l[d:] += left[:-d] * gl * wet
            out_r[d:] += right[:-d] * gr * wet
    return out_l, out_r


def synth_warm_piano(freq: float, dur: float, amp: float = 0.5) -> np.ndarray:
    """Warm, round acoustic/felt piano tone (clean major harmonics, gentle hammer)."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    sig = np.zeros(n)
    # Warm harmonic spectrum (strong fundamental + 2nd + 3rd, soft upper partials)
    partials = [
        (1.0, 1.00, 1.3),
        (2.0, 0.42, 2.1),
        (3.0, 0.18, 3.2),
        (4.0, 0.07, 4.5),
        (5.0, 0.025, 6.0),
    ]
    for mult, gain, dec in partials:
        env = (1.0 - np.exp(-t / 0.006)) * np.exp(-t * dec)
        sig += gain * env * np.sin(2 * np.pi * freq * mult * t)
    # Soft felt hammer thump
    rng = np.random.default_rng(int(freq * 10))
    hammer = rng.normal(0, 1, n) * np.exp(-t / 0.008) * 0.06
    # Simple low-pass on hammer
    kernel = np.ones(18) / 18.0
    hammer = np.convolve(hammer, kernel, mode="same")
    sig = (sig + hammer) * amp
    # Smooth end fade
    fade = min(int(0.15 * SR), n)
    sig[-fade:] *= np.linspace(1.0, 0.0, fade)
    return sig


def synth_acoustic_guitar(freq: float, dur: float, amp: float = 0.5) -> np.ndarray:
    """Warm nylon/acoustic guitar pluck via Karplus-Strong with wooden body filter."""
    n = int(dur * SR)
    period = max(2, int(round(SR / freq)))
    rng = np.random.default_rng(int(freq * 37))
    # Soft plucked excitation (smoothed noise = warm nylon string, not harsh metallic)
    exc = rng.uniform(-1.0, 1.0, period)
    exc = np.convolve(exc, np.ones(7) / 7.0, mode="same")
    exc -= np.mean(exc)

    buf = np.zeros(n)
    buf[:period] = exc
    decay = 0.9968 if freq < 400 else 0.9955
    for i in range(period, n):
        buf[i] = decay * 0.5 * (buf[i - period] + buf[i - period + 1])

    t = np.arange(n) / SR
    # Add gentle warm fundamental body resonance
    body = 0.25 * np.sin(2 * np.pi * freq * t) * np.exp(-t * 2.2) * (1.0 - np.exp(-t / 0.004))
    sig = (buf * 0.85 + body) * amp
    fade = min(int(0.2 * SR), n)
    sig[-fade:] *= np.linspace(1.0, 0.0, fade)
    return sig


def synth_shutter_click(dur: float = 0.22, amp: float = 0.55) -> np.ndarray:
    """Crisp, pleasant vintage mechanical film camera shutter (2-stage click-clack)."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(101)
    noise = rng.normal(0, 1, n)

    # First blade click at t=0.0s, mirror return clack at t=0.055s
    e1 = np.exp(-t / 0.005)
    t2 = np.maximum(0.0, t - 0.055)
    e2 = np.where(t >= 0.055, np.exp(-t2 / 0.007) * 0.65, 0.0)

    # Crisp mid-high mechanical snap (band-shaped)
    raw = noise * (e1 + e2)
    # Remove sub-rumble via simple high-pass (diff) + mild smoothing
    hp = raw - np.convolve(raw, np.ones(25) / 25.0, mode="same")
    click = np.convolve(hp, np.ones(4) / 4.0, mode="same")
    # Tiny metallic spring ping
    ping = np.sin(2 * np.pi * 2400 * t) * e1 * 0.12 + np.sin(2 * np.pi * 1850 * t2) * e2 * 0.10
    return (click * 1.4 + ping) * amp


def synth_rhodes(freq: float, dur: float, amp: float = 0.45) -> np.ndarray:
    """Warm, glassy-smooth Fender Rhodes electric piano chord tone."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    # Classic Rhodes: strong warm sine fundamental + gentle bell tine attack (3rd/7th)
    fund = np.sin(2 * np.pi * freq * t) * (1.0 - np.exp(-t / 0.012)) * np.exp(-t * 0.85)
    harm2 = 0.22 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 2.4)
    tine = 0.10 * np.sin(2 * np.pi * freq * 4.0 * t) * np.exp(-t * 10.0)
    # Very subtle warm tremolo
    trem = 1.0 + 0.04 * np.sin(2 * np.pi * 3.8 * t)
    sig = (fund + harm2 + tine) * trem * amp
    fade = min(int(0.25 * SR), n)
    sig[-fade:] *= np.linspace(1.0, 0.0, fade)
    return sig


def synth_kalimba(freq: float, dur: float, amp: float = 0.45) -> np.ndarray:
    """Warm, wooden thumb-piano (kalimba) pluck — cozy, organic, zero creepiness."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    # Warm hollow wood fundamental + quick thumb transient
    body = np.sin(2 * np.pi * freq * t) * (1.0 - np.exp(-t / 0.003)) * np.exp(-t * 3.2)
    over = 0.18 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 7.5)
    # Soft wooden thumb tap
    rng = np.random.default_rng(int(freq * 13))
    tap = rng.normal(0, 1, n) * np.exp(-t / 0.004) * 0.08
    tap = np.convolve(tap, np.ones(12) / 12.0, mode="same")
    sig = (body + over + tap) * amp
    fade = min(int(0.1 * SR), n)
    sig[-fade:] *= np.linspace(1.0, 0.0, fade)
    return sig


def place(buf_l: np.ndarray, buf_r: np.ndarray, sig: np.ndarray, start_s: float, pan: float = 0.0):
    """Pan in [-1, 1] (-1 left, +1 right)."""
    idx = int(start_s * SR)
    end = min(len(buf_l), idx + len(sig))
    if end <= idx:
        return
    chunk = sig[: end - idx]
    gl = np.cos((pan + 1.0) * np.pi / 4.0)
    gr = np.sin((pan + 1.0) * np.pi / 4.0)
    buf_l[idx:end] += chunk * gl
    buf_r[idx:end] += chunk * gr


def make_opt1_warm_piano():
    """Opt 1: Warm Ghibli-style 4-note Cmaj9 piano brand motif (4.5s)."""
    dur = 4.5
    n = int(dur * SR)
    L, R = np.zeros(n), np.zeros(n)

    # Warm C major 9 open bass chord (C3=130.81, G3=196.00)
    place(L, R, synth_warm_piano(130.81, 3.8, 0.34), 0.10, pan=-0.18)
    place(L, R, synth_warm_piano(196.00, 3.6, 0.28), 0.14, pan=0.18)

    # Iconic 4-note warm ascending melody: G4 -> C5 -> D5 -> E5 (bright, hopeful, nostalgic)
    melody = [
        (0.18, 392.00, 2.0, 0.42, -0.10),  # G4
        (0.56, 523.25, 2.2, 0.48,  0.08),  # C5
        (0.94, 587.33, 2.4, 0.46, -0.05),  # D5
        (1.36, 659.25, 3.0, 0.54,  0.12),  # E5 (warm ringing resolution)
    ]
    for st, f, d, a, p in melody:
        place(L, R, synth_warm_piano(f, d, a), st, pan=p)

    # Gentle resolving high G5 shimmer
    place(L, R, synth_warm_piano(783.99, 2.5, 0.20), 1.80, pan=0.22)

    L, R = warm_reverb(L, R, wet=0.24)
    # Clean end fade
    fade = int(0.8 * SR)
    L[-fade:] *= np.linspace(1.0, 0.0, fade)
    R[-fade:] *= np.linspace(1.0, 0.0, fade)
    out = os.path.join(OUT_DIR, "opt1_warm_piano_brand.wav")
    save_stereo_wav(out, L, R)
    print("Saved:", out)


def make_opt2_shutter_acoustic():
    """Opt 2: Crisp film camera shutter click + warm Gmaj9 acoustic guitar arpeggio (4.5s)."""
    dur = 4.5
    n = int(dur * SR)
    L, R = np.zeros(n), np.zeros(n)

    # Ren's camera shutter click right at the start (0.12s)
    place(L, R, synth_shutter_click(0.22, 0.65), 0.12, pan=0.0)

    # Warm, uplifting G major add9 guitar arpeggio right after the shutter click
    # G3 (196.00) -> D4 (293.66) -> A4 (440.00) -> B4 (493.88) -> D5 (587.33)
    notes = [
        (0.32, 196.00, 3.6, 0.48, -0.22),  # G3
        (0.50, 293.66, 3.4, 0.44, -0.10),  # D4
        (0.68, 440.00, 3.2, 0.46,  0.06),  # A4
        (0.86, 493.88, 3.1, 0.50,  0.18),  # B4
        (1.12, 587.33, 3.1, 0.46,  0.24),  # D5
        (1.65, 392.00, 2.6, 0.34, -0.05),  # G4 soft settle
    ]
    for st, f, d, a, p in notes:
        place(L, R, synth_acoustic_guitar(f, d, a), st, pan=p)

    L, R = warm_reverb(L, R, wet=0.20)
    fade = int(0.8 * SR)
    L[-fade:] *= np.linspace(1.0, 0.0, fade)
    R[-fade:] *= np.linspace(1.0, 0.0, fade)
    out = os.path.join(OUT_DIR, "opt2_shutter_acoustic.wav")
    save_stereo_wav(out, L, R)
    print("Saved:", out)


def make_opt3_cozy_rhodes_kalimba():
    """Opt 3: Cozy storytelling Rhodes + wooden kalimba pentatonic signature (4.5s)."""
    dur = 4.5
    n = int(dur * SR)
    L, R = np.zeros(n), np.zeros(n)

    # Warm Fmaj7 / Cmaj7 Rhodes cushion (F3=174.61, A3=220.00, C4=261.63, E4=329.63)
    place(L, R, synth_rhodes(174.61, 3.8, 0.28), 0.10, pan=-0.25)
    place(L, R, synth_rhodes(220.00, 3.7, 0.24), 0.16, pan=-0.08)
    place(L, R, synth_rhodes(261.63, 3.6, 0.24), 0.22, pan=0.10)
    place(L, R, synth_rhodes(329.63, 3.5, 0.22), 0.28, pan=0.25)

    # Cozy 5-note wooden kalimba pentatonic hook: C5 -> D5 -> E5 -> G5 -> E5
    kalimba_notes = [
        (0.24, 523.25, 1.5, 0.40, -0.18),  # C5
        (0.46, 587.33, 1.5, 0.42, -0.06),  # D5
        (0.68, 659.25, 1.6, 0.45,  0.08),  # E5
        (0.92, 783.99, 2.0, 0.48,  0.20),  # G5
        (1.30, 659.25, 2.4, 0.42,  0.00),  # E5 warm landing
    ]
    for st, f, d, a, p in kalimba_notes:
        place(L, R, synth_kalimba(f, d, a), st, pan=p)

    L, R = warm_reverb(L, R, wet=0.22)
    fade = int(0.8 * SR)
    L[-fade:] *= np.linspace(1.0, 0.0, fade)
    R[-fade:] *= np.linspace(1.0, 0.0, fade)
    out = os.path.join(OUT_DIR, "opt3_cozy_rhodes_kalimba.wav")
    save_stereo_wav(out, L, R)
    print("Saved:", out)


if __name__ == "__main__":
    make_opt1_warm_piano()
    make_opt2_shutter_acoustic()
    make_opt3_cozy_rhodes_kalimba()
    print("Done generating 3 versatile all-genre intro motifs.")
