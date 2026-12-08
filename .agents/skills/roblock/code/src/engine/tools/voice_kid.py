"""ENGINE tool: the kid-voice trick. Any narrator (your own voice, a free AI voice) -> the fast, childish story-short voice.
Measured on large channels of this format: pitch x1.36, speed x1.25 (their voices sit around 200 Hz).
usage: python voice_kid.py <in.wav|mp3> <out.wav> [pitch=1.36] [speed=1.25]
Needs ffmpeg. asetrate raises pitch AND speed by <pitch>; atempo then sets the final speed to <speed>. Works on Windows, Mac, Linux."""
import subprocess, sys

if len(sys.argv) < 3:
    sys.exit('usage: python voice_kid.py in.wav out.wav [pitch] [speed]')
src, out = sys.argv[1], sys.argv[2]
p = float(sys.argv[3]) if len(sys.argv) > 3 else 1.36
s = float(sys.argv[4]) if len(sys.argv) > 4 else 1.25
t = round(s / p, 4)
if not 0.5 <= t <= 2.0:
    sys.exit(f'speed/pitch = {t} is outside 0.5..2.0; pick closer numbers')
af = f'aresample=44100,asetrate={44100 * p:.0f},aresample=44100,atempo={t},loudnorm=I=-16:TP=-1.5:LRA=11'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', af, '-ar', '44100', out], check=True)
print(f'Saved {out}  (pitch x{p}, speed x{s})')
