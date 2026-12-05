"""
Studio-grade DSP audio logo generator (Options 4, 5, 6) for 'Trước Khi Thế Giới Tắt'.
Uses SciPy biquad/Butterworth filtering, detuned analog unison, tape saturation,
punchy pitch-enveloped sub-bass, and stereo Schroeder reverb.

Outputs to d:\pixel-yt\channel\assets\intro-motifs\:
  4. opt4_cinema_brand_pulse.wav  - Modern Cinema/Netflix-style warm sub-pulse + analog Juno maj9 bloom (4.0s)
  5. opt5_hibit_pixel_spark.wav   - 32-bit Hi-Bit Pixel Art JRPG stereo harp/synth shimmer (Celeste/Eastward vibe, 4.2s)
  6. opt6_lofi_tape_groove.wav    - Lo-Fi Vinyl cassette click + saturated Rhodes jazz chords + chill beat (5.0s)
"""

import os
import wave
import numpy as np
from scipy import signal

SR = 48000
OUT_DIR = r"d:\pixel-yt\channel\assets\intro-motifs"
os.makedirs(OUT_DIR, exist_ok=True)


def save_stereo_wav(path: str, left: np.ndarray, right: np.ndarray, peak_db: float = -1.5):
    stereo = np.stack([left, right], axis=1)
    # Gentle analog tape limiter / soft saturation
    stereo = np.tanh(stereo * 1.15) / np.tanh(1.15)
    peak = np.max(np.abs(stereo)) + 1e-9
    target = 10 ** (peak_db / 20.0)
    stereo = np.clip(stereo * (target / peak), -0.98, 0.98)
    pcm = (stereo * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def butter_lp(x: np.ndarray, cutoff: float, order: int = 3) -> np.ndarray:
    nyq = SR * 0.5
    c = np.clip(cutoff / nyq, 0.001, 0.99)
    sos = signal.butter(order, c, btype="low", output="sos")
    return signal.sosfilt(sos, x)


def butter_hp(x: np.ndarray, cutoff: float, order: int = 2) -> np.ndarray:
    nyq = SR * 0.5
    c = np.clip(cutoff / nyq, 0.001, 0.99)
    sos = signal.butter(order, c, btype="high", output="sos")
    return signal.sosfilt(sos, x)


def butter_bp(x: np.ndarray, low: float, high: float, order: int = 2) -> np.ndarray:
    nyq = SR * 0.5
    lo = np.clip(low / nyq, 0.001, 0.98)
    hi = np.clip(high / nyq, lo + 0.002, 0.99)
    sos = signal.butter(order, [lo, hi], btype="band", output="sos")
    return signal.sosfilt(sos, x)


def studio_reverb(left: np.ndarray, right: np.ndarray, wet: float = 0.28, decay: float = 0.45):
    """Lush stereo multi-tap + damped velvet-noise convolution reverb."""
    ir_len = int(1.4 * SR)
    t = np.arange(ir_len) / SR
    rng_l = np.random.default_rng(701)
    rng_r = np.random.default_rng(702)

    # Smooth exponentially decaying diffused stereo impulse response
    env = np.exp(-t / max(0.15, decay)) * (1.0 - np.exp(-t / 0.015))
    ir_l = butter_lp(rng_l.normal(0, 1, ir_len) * env, 4800, order=2)
    ir_r = butter_lp(rng_r.normal(0, 1, ir_len) * env, 4600, order=2)
    ir_l = butter_hp(ir_l, 140, order=1)
    ir_r = butter_hp(ir_r, 140, order=1)
    norm = np.sqrt(np.sum(ir_l ** 2)) + 1e-9
    ir_l /= norm
    ir_r /= norm

    wet_l = signal.fftconvolve(left, ir_l, mode="full")[: len(left)]
    wet_r = signal.fftconvolve(right, ir_r, mode="full")[: len(right)]
    return left * (1.0 - wet * 0.35) + wet_l * wet, right * (1.0 - wet * 0.35) + wet_r * wet


def place_stereo(L: np.ndarray, R: np.ndarray, sig_l: np.ndarray, sig_r: np.ndarray, start_s: float):
    idx = int(start_s * SR)
    end = min(len(L), idx + len(sig_l))
    if end <= idx:
        return
    L[idx:end] += sig_l[: end - idx]
    R[idx:end] += sig_r[: end - idx]


def place_mono(L: np.ndarray, R: np.ndarray, sig: np.ndarray, start_s: float, pan: float = 0.0):
    gl = np.cos((pan + 1.0) * np.pi / 4.0)
    gr = np.sin((pan + 1.0) * np.pi / 4.0)
    place_stereo(L, R, sig * gl, sig * gr, start_s)


def analog_unison_pad(freq: float, dur: float, amp: float = 0.3, cutoff_lo: float = 650, cutoff_hi: float = 3400):
    """Lush Juno-106 / Prophet-5 style 5-voice detuned saw+triangle stereo pad with filter swell."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    detunes = [-11.0, -5.5, 0.0, 5.5, 11.0]  # cents
    pans = [-0.7, -0.35, 0.0, 0.35, 0.7]
    L, R = np.zeros(n), np.zeros(n)

    for i, (cents, p) in enumerate(zip(detunes, pans)):
        f = freq * (2.0 ** (cents / 1200.0))
        phase = 2 * np.pi * f * t + (i * 1.13)
        # Band-limited warm saw (sum of harmonics) + triangle warmth
        saw = np.zeros(n)
        max_h = min(14, int((SR * 0.42) / f))
        for h in range(1, max_h + 1):
            saw += ((-1) ** (h + 1)) * (1.0 / h) * np.sin(h * phase)
        tri = 0.55 * np.sin(phase)
        voice = (saw * 0.55 + tri * 0.45)
        gl = np.cos((p + 1.0) * np.pi / 4.0)
        gr = np.sin((p + 1.0) * np.pi / 4.0)
        L += voice * gl
        R += voice * gr

    L /= len(detunes)
    R /= len(detunes)

    # Filter bloom: crossfade between darker LP and brighter LP over time
    dark_l, dark_r = butter_lp(L, cutoff_lo, 3), butter_lp(R, cutoff_lo, 3)
    bright_l, bright_r = butter_lp(L, cutoff_hi, 3), butter_lp(R, cutoff_hi, 3)
    bloom = (1.0 - np.exp(-t / 0.14)) * np.exp(-t / 1.4)
    out_l = dark_l * (1.0 - bloom) + bright_l * bloom
    out_r = dark_r * (1.0 - bloom) + bright_r * bloom

    # Smooth ADSR envelope
    env = (1.0 - np.exp(-t / 0.04)) * np.exp(-t / max(0.5, dur * 0.55))
    fade = min(int(0.45 * SR), n)
    env[-fade:] *= np.linspace(1.0, 0.0, fade)
    return out_l * env * amp, out_r * env * amp


def synth_punch_kick(dur: float = 0.32, start_hz: float = 150.0, end_hz: float = 48.0, amp: float = 0.85):
    """Deep, warm, studio-punchy cinema/lofi kick (pitch-swept sine + soft click)."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    freq_env = end_hz + (start_hz - end_hz) * np.exp(-t / 0.022)
    phase = 2 * np.pi * np.cumsum(freq_env) / SR
    body = np.sin(phase) * np.exp(-t / 0.11) * (1.0 - np.exp(-t / 0.002))
    # Subtle soft transient click
    rng = np.random.default_rng(44)
    click = butter_bp(rng.normal(0, 1, n), 600, 2200, 2) * np.exp(-t / 0.005) * 0.18
    return np.tanh((body + click) * 1.4) * amp


def synth_lofi_rim(dur: float = 0.14, amp: float = 0.55):
    """Crisp, warm lo-fi rimshot + soft brush snare."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(88)
    wood = np.sin(2 * np.pi * 420 * t) * np.exp(-t / 0.012) * 0.65
    wood += np.sin(2 * np.pi * 1180 * t) * np.exp(-t / 0.007) * 0.35
    brush = butter_bp(rng.normal(0, 1, n), 1400, 6800, 2) * np.exp(-t / 0.038) * 0.55
    return (wood + brush) * amp


def synth_lofi_hat(dur: float = 0.06, amp: float = 0.22):
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(99)
    return butter_hp(rng.normal(0, 1, n), 6500, 2) * np.exp(-t / 0.016) * amp


def synth_hibit_pluck(freq: float, dur: float, amp: float = 0.45, duty: float = 0.28):
    """Lush 32-bit Hi-Bit Pixel Art synth-harp / PWM pluck (Celeste / Sea of Stars vibe)."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    # Warm pulse-width wave (band-limited via harmonics) + shimmering bell octave
    sig = np.zeros(n)
    max_h = min(10, int((SR * 0.4) / freq))
    for h in range(1, max_h + 1):
        coeff = np.sin(np.pi * h * duty) / (h * np.pi)
        sig += coeff * np.sin(2 * np.pi * freq * h * t)
    sig *= 2.0
    # Add pure warm sine body + soft crystal sparkle at 2x freq
    sig = sig * 0.55 + np.sin(2 * np.pi * freq * t) * 0.55 + 0.16 * np.sin(2 * np.pi * freq * 2 * t) * np.exp(-t * 5.0)
    sig = butter_lp(sig, min(6500, freq * 6.5), order=2)
    env = (1.0 - np.exp(-t / 0.004)) * np.exp(-t / max(0.25, dur * 0.42))
    fade = min(int(0.12 * SR), n)
    env[-fade:] *= np.linspace(1.0, 0.0, fade)
    return sig * env * amp


def synth_warm_rhodes_chord(freqs: list[float], dur: float, amp: float = 0.35):
    """Tape-saturated stereo Neo-Soul / Lo-Fi Rhodes chord with gentle chorus & wobble."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    L, R = np.zeros(n), np.zeros(n)
    # Subtle vintage tape pitch drift (lo-fi warmth, super musical)
    wobble = 1.0 + 0.0018 * np.sin(2 * np.pi * 1.3 * t)

    for idx, f in enumerate(freqs):
        pan = np.linspace(-0.55, 0.55, len(freqs))[idx]
        # Slight strum stagger (12ms per note) so it feels played by real human hands!
        st = int(idx * 0.014 * SR)
        tt = np.maximum(0.0, t - idx * 0.014)
        mask = (t >= idx * 0.014).astype(float)
        ph = 2 * np.pi * np.cumsum(np.full(n, f) * wobble) / SR
        tone = (
            np.sin(ph) * 1.0
            + 0.28 * np.sin(2 * ph) * np.exp(-tt * 2.2)
            + 0.14 * np.sin(3 * ph) * np.exp(-tt * 4.5)
            + 0.09 * np.sin(7 * ph) * np.exp(-tt * 14.0)  # classic Rhodes metallic tine ping
        )
        env = mask * (1.0 - np.exp(-tt / 0.008)) * np.exp(-tt / max(0.8, dur * 0.65))
        note = tone * env
        gl = np.cos((pan + 1.0) * np.pi / 4.0)
        gr = np.sin((pan + 1.0) * np.pi / 4.0)
        L += note * gl
        R += note * gr

    L = butter_lp(np.tanh(L * 0.9), 4200, 2) * amp
    R = butter_lp(np.tanh(R * 0.9), 4200, 2) * amp
    fade = min(int(0.35 * SR), n)
    L[-fade:] *= np.linspace(1.0, 0.0, fade)
    R[-fade:] *= np.linspace(1.0, 0.0, fade)
    return L, R


# =====================================================================
# OPT 4: Modern Cinema Brand Pulse ("Bum-BUM" + Lush Juno Maj9 Bloom)
# =====================================================================
def make_opt4_cinema_brand_pulse():
    dur = 4.2
    n = int(dur * SR)
    L, R = np.zeros(n), np.zeros(n)

    # 1. Airy rising reverse-swell (0.0s -> 0.48s)
    sw_n = int(0.48 * SR)
    t_sw = np.arange(sw_n) / SR
    rng = np.random.default_rng(404)
    swell = butter_bp(rng.normal(0, 1, sw_n), 400, 3800, 2) * ((t_sw / 0.48) ** 2.6) * 0.28
    place_stereo(L, R, swell, swell * 0.95, 0.0)

    # 2. Iconic double cinematic heartbeat/sub pulse: "bum - BUM!" at 0.28s and 0.48s
    place_mono(L, R, synth_punch_kick(0.24, 130, 52, 0.60), 0.28, pan=0.0)
    place_mono(L, R, synth_punch_kick(0.45, 165, 44, 0.95), 0.48, pan=0.0)

    # 3. Deep warm sub-bass sustain on Eb2 (77.78 Hz)
    sub_n = int(3.4 * SR)
    t_sub = np.arange(sub_n) / SR
    sub = np.sin(2 * np.pi * 77.78 * t_sub) * (1.0 - np.exp(-t_sub / 0.04)) * np.exp(-t_sub / 1.8) * 0.42
    place_mono(L, R, sub, 0.48, pan=0.0)

    # 4. Lush wide stereo Eb Major 9 analog synth bloom (Eb3, Bb3, D4, F4, G4, Bb4)
    chord_freqs = [155.56, 233.08, 293.66, 349.23, 392.00, 466.16]
    for f in chord_freqs:
        pl, pr = analog_unison_pad(f, 3.5, amp=0.22, cutoff_lo=550, cutoff_hi=3800)
        place_stereo(L, R, pl, pr, 0.48)

    # 5. Sparkling 2-note signature upper chime resolve (F5 -> G5)
    place_mono(L, R, synth_hibit_pluck(698.46, 1.8, 0.22, 0.4), 0.72, pan=-0.28)
    place_mono(L, R, synth_hibit_pluck(783.99, 2.4, 0.26, 0.4), 1.02, pan=0.28)

    L, R = studio_reverb(L, R, wet=0.30, decay=0.55)
    fade = int(0.85 * SR)
    L[-fade:] *= np.linspace(1.0, 0.0, fade)
    R[-fade:] *= np.linspace(1.0, 0.0, fade)
    out = os.path.join(OUT_DIR, "opt4_cinema_brand_pulse.wav")
    save_stereo_wav(out, L, R)
    print("Saved:", out)


# =====================================================================
# OPT 5: Hi-Bit Pixel Art JRPG Spark (Celeste / Sea of Stars / Eastward)
# =====================================================================
def make_opt5_hibit_pixel_spark():
    dur = 4.2
    n = int(dur * SR)
    L, R = np.zeros(n), np.zeros(n)

    # 1. Warm bouncy 16-bit triangle bass foundation (D2 -> A2 -> D3)
    bass_notes = [
        (0.08, 146.83, 0.8, 0.48),  # D3
        (0.76, 110.00, 0.7, 0.44),  # A2
        (1.24, 146.83, 2.6, 0.50),  # D3 sustain
    ]
    for st, f, d, a in bass_notes:
        nn = int(d * SR)
        tt = np.arange(nn) / SR
        # Pure warm triangle + sine sub
        tri = (2.0 / np.pi) * np.arcsin(np.sin(2 * np.pi * f * tt))
        b = butter_lp(tri * 0.6 + np.sin(2 * np.pi * f * tt) * 0.4, 520, 2)
        env = (1.0 - np.exp(-tt / 0.008)) * np.exp(-tt / max(0.35, d * 0.65))
        place_mono(L, R, b * env * a, st, pan=0.0)

    # 2. Fast, sparkling stereo Hi-Bit JRPG harp-arpeggio (Dmaj9: D4-F#4-A4-C#5-E5-F#5-A5)
    arp = [
        (0.08, 293.66, -0.45),  # D4
        (0.18, 369.99, -0.30),  # F#4
        (0.28, 440.00, -0.15),  # A4
        (0.38, 554.37,  0.00),  # C#5
        (0.48, 659.25,  0.15),  # E5
        (0.58, 739.99,  0.30),  # F#5
        (0.76, 880.00,  0.45),  # A5 (sparkle peak!)
        (0.96, 739.99,  0.10),  # F#5
        (1.24, 587.33,  0.00),  # D5 (warm hero resolve)
    ]
    for st, f, pan in arp:
        dur_n = 2.4 if st >= 1.2 else 1.2
        place_mono(L, R, synth_hibit_pluck(f, dur_n, 0.42, duty=0.30), st, pan=pan)

    # 3. Warm lush analog pad underneath the final resolve chord (D4 + F#4 + A4)
    for f in [293.66, 369.99, 440.00, 659.25]:
        pl, pr = analog_unison_pad(f, 2.8, amp=0.17, cutoff_lo=700, cutoff_hi=3200)
        place_stereo(L, R, pl, pr, 1.20)

    # Soft retro kick on beat 1 and beat 3
    place_mono(L, R, synth_punch_kick(0.20, 120, 55, 0.42), 0.08, pan=0.0)
    place_mono(L, R, synth_punch_kick(0.25, 130, 52, 0.48), 1.24, pan=0.0)

    L, R = studio_reverb(L, R, wet=0.26, decay=0.45)
    fade = int(0.8 * SR)
    L[-fade:] *= np.linspace(1.0, 0.0, fade)
    R[-fade:] *= np.linspace(1.0, 0.0, fade)
    out = os.path.join(OUT_DIR, "opt5_hibit_pixel_spark.wav")
    save_stereo_wav(out, L, R)
    print("Saved:", out)


# =====================================================================
# OPT 6: Lo-Fi Tape Groove (Cassette Click + Neo-Soul Rhodes + Chill Beat)
# =====================================================================
def make_opt6_lofi_tape_groove():
    dur = 5.0
    n = int(dur * SR)
    L, R = np.zeros(n), np.zeros(n)

    # 1. Subtle warm vinyl/tape crackle bed (authentic lo-fi texture, very gentle)
    rng = np.random.default_rng(606)
    hiss = butter_bp(rng.normal(0, 1, n), 1200, 6500, 1) * 0.014
    pops = (rng.random(n) > 0.9994).astype(float) * rng.uniform(0.04, 0.14, n)
    pops = butter_bp(pops, 1800, 7500, 1)
    L += hiss + pops
    R += hiss * 0.9 + np.roll(pops, 120)

    # 2. Crisp cassette / film-camera mechanical click at 0.08s
    c_n = int(0.10 * SR)
    t_c = np.arange(c_n) / SR
    click = butter_bp(rng.normal(0, 1, c_n), 900, 5000, 2) * (np.exp(-t_c / 0.005) + 0.5 * np.where(t_c > 0.035, np.exp(-np.maximum(0, t_c - 0.035) / 0.006), 0))
    place_mono(L, R, click * 0.65, 0.08, pan=0.0)

    # 3. Lush Neo-Soul Lo-Fi Rhodes 2-chord groove (~84 BPM -> 1 beat = 0.714s)
    # Chord 1 (0.28s): Fmaj9 (F3, A3, C4, E4, G4)
    c1_l, c1_r = synth_warm_rhodes_chord([174.61, 220.00, 261.63, 329.63, 392.00], 2.2, amp=0.38)
    place_stereo(L, R, c1_l, c1_r, 0.28)

    # Chord 2 (1.71s): Cmaj9 (C3, G3, B3, D4, E4)
    c2_l, c2_r = synth_warm_rhodes_chord([130.81, 196.00, 246.94, 293.66, 329.63], 3.1, amp=0.38)
    place_stereo(L, R, c2_l, c2_r, 1.71)

    # Warm smooth sub-bass under the chords (F2=87.31 -> C2=65.41)
    for st, f, d in [(0.28, 87.31, 1.40), (1.71, 65.41, 2.80)]:
        nn = int(d * SR)
        tt = np.arange(nn) / SR
        sb = np.sin(2 * np.pi * f * tt) * (1.0 - np.exp(-tt / 0.02)) * np.exp(-tt / max(0.6, d * 0.7)) * 0.36
        place_mono(L, R, sb, st, pan=0.0)

    # 4. Tight, chilled Lo-Fi Boom-Bap beat (0.28s grid, 84 BPM)
    beat = 0.714
    t0 = 0.28
    # Kicks on 1, 2-and, 3
    for k_t, vel in [(t0, 0.72), (t0 + beat * 1.5, 0.50), (t0 + beat * 2.0, 0.70), (t0 + beat * 3.5, 0.42)]:
        place_mono(L, R, synth_punch_kick(0.24, 125, 48, vel), k_t, pan=0.0)
    # Warm rimshots on 2 and 4
    for r_t, vel in [(t0 + beat * 1.0, 0.50), (t0 + beat * 3.0, 0.46)]:
        place_mono(L, R, synth_lofi_rim(0.14, vel), r_t, pan=0.08)
    # Soft swung hi-hats on 8ths
    for step in range(8):
        swing = 0.028 if (step % 2 == 1) else 0.0
        ht = t0 + step * (beat * 0.5) + swing
        vel = 0.16 if (step % 2 == 0) else 0.10
        place_mono(L, R, synth_lofi_hat(0.05, vel), ht, pan=-0.18)

    L, R = studio_reverb(L, R, wet=0.18, decay=0.35)
    fade = int(1.0 * SR)
    L[-fade:] *= np.linspace(1.0, 0.0, fade)
    R[-fade:] *= np.linspace(1.0, 0.0, fade)
    out = os.path.join(OUT_DIR, "opt6_lofi_tape_groove.wav")
    save_stereo_wav(out, L, R)
    print("Saved:", out)


if __name__ == "__main__":
    make_opt4_cinema_brand_pulse()
    make_opt5_hibit_pixel_spark()
    make_opt6_lofi_tape_groove()
    print("Done generating studio-grade intro motifs (Opt 4, 5, 6).")
