# roblock studio: Three.js + @react-three/fiber + Remotion, TypeScript
Copy this `code/` folder into your channel project first (e.g. `<channel>/studio/`), then work there.

## Run it
1. Install Node.js (LTS) from nodejs.org, ffmpeg and Python 3 (voice / caption / lip-sync tools; Whisper for word timings).
2. Windows: double-click `render.bat`. Mac: double-click `render.command`. Any OS: `node render.mjs`.
   It installs on the first run, asks which video, runs the checks (gates), then Preview (540×960) or Full HD (1080×1920) → `out/`.
   - Checks only: `node render.mjs --gates` · live editor: `node render.mjs --studio`
   - No questions: `VIDEO=05_my_story SIZE=preview node render.mjs` (PowerShell: `$env:VIDEO='05_my_story'; $env:SIZE='preview'; node render.mjs`)
Render on your own computer (fast). A cloud sandbox is fine for single stills, not for whole videos.

## The example video (src/videos/): engine demo, no audio, never publish it
| folder | what |
|---|---|
| `03_starter_10s` | **start here**: 10 s, two characters meet on the day street and wave (no voice) |

## Make your own video
Copy `03_starter_10s` to `src/videos/05_my_story` (how to use the house, rooms, truck, lip sync, face light: `references/R8_CODE_RECIPES.md`), fix the folder name nowhere else, then edit:
- `timeline.ts`: words + shots (generated from your voice with `src/engine/tools/timeline.py`); add `export const LANG = 'vi'` (or `'en'`) and `export const NAMES = [...]`
- `stage.ts`: who stands / walks where per frame (`BLOCKY(f)` returns the characters)
- `takes.ts`: the camera, one take per shot (`K(...)`, references/R2_DIRECTING.md)
- `set.tsx`: which sets / props / characters are on screen, `AUDIO` files (`public/<id>/voice.wav`), face lights, lip sync
- `look.ts`: light per time (`TOD`, references/R4_LIGHT.md)
- `solids.ts`: collision boxes for the checks · `VERSION`: v1, v2… (bump it for every new render)

## Tools (src/engine/tools/)
| tool | what |
|---|---|
| `python voice_kid.py in.wav out.wav [1.36] [1.25]` | the kid-voice trick (pitch ×1.36, speed ×1.25); needs ffmpeg |
| `timeline.py script.txt words.json voice.wav timeline.ts` | real voice word timings (Whisper) → timeline + captions |
| `mouth.py voice.wav mouth.ts` | voice loudness per frame → lip sync |
| `sheet.py`, `sbs.py` | contact sheets / side-by-side compare (watch the WHOLE video) |
| `stills.mjs` | render single frames headless (cloud) |

## Engine map (src/engine/): read ENGINE.md
| path | what |
|---|---|
| chars/blocky.tsx | 10 characters, 12 expressions, IK walk / run / sleepwalk, IK hands, wave, sit, talk |
| kits/suburb/* | the town: street, shops, full house, small rooms, ice-cream truck, props, materials |
| look/look.ts, premium.ts, ink.ts, draw.ts | all light + colour (`blk*` looks), textures |
| render/Video.tsx | the composition: lights, post chain, captions (LANG-aware font) |
| core/*, camera/*, check/* | clock, staging, camera takes, logic + framing checks, gates |
| chars/charparts.ts, rig.tsx, kits/grocery/*, kits/downtown/* | older flat-character engine parts; still imported by the core (types, materials, mood). Leave them. |
