# ENGINE: one engine, many videos
A video = only its story files. Improvements go INTO the engine, so every later video gets them.

## Folders
```
render.mjs / render.bat / render.command   pick video -> GATES -> render (preview / full) -> out/<video>_<version>_<size>.mp4
src/engine/             THE ENGINE (never copy it into a video)
  core/clock.ts         time: shotAt, W(shot,word) frames, T(shot,word) seconds, ease/pop/cl
  core/staging.ts       pathAt, autoGaze, velocities
  chars/blocky.tsx      the 10 blocky characters (specs, expressions, IK walk, hands, talk)
  chars/charparts.ts, rig.tsx   older flat-character parts, still imported by core/camera/checks (keep)
  look/                 look.ts (ALL light/colour values, todAt; blk* looks), premium.ts (AO, ColourEffect), ink.ts, draw.ts (textures)
  camera/               camera.ts (framing solver + continuous takes runtime), takes_api.ts (K(), Setup, Take types)
  kits/suburb/          the town, shops, full house, small rooms, ice-cream truck, props, materials
  kits/grocery, kits/downtown   older kit parts still imported for types/materials/mood (keep)
  render/Video.tsx      composition: lights, FX, post chain (AO > bloom > lens DOF > tone > colour > grade > grain), captions
  check/                check_logic.ts, check_framing.ts, gates.ts (hard gates)
  tools/                voice_kid.py, timeline.py, mouth.py, sheet.py, sbs.py, stills.mjs
src/videos/<id>/        ONE STORY = these files only
  timeline.ts  (generated)  words, captions, shot starts, LANG, NAMES
  stage.ts     who/what is where per frame
  takes.ts     camera takes (subject + size + angle per key)
  look.ts      TOD schedule
  set.tsx      which kits + story props, characters, AUDIO files
  solids.ts    checker geometry + GATE_WAIVERS (each with a reason)
  VERSION (v1, v2...), ENGINE (engine version it was finished with), tsconfig.json (maps @story)
```
`@story` = src/videos/$VIDEO (remotion.config.ts / webpack.mjs alias, tsconfig paths for the checkers).

## New video
1. Copy `src/videos/03_starter_10s` to `src/videos/NN_name`.
2. script.txt with [shot] markers -> narrator voice -> voice trick (tools/voice_kid.py) -> loudnorm -14 -> public/NN_name/voice.wav
   -> Whisper words.json -> `python3 src/engine/tools/timeline.py script.txt words.json public/NN_name/voice.wav src/videos/NN_name/timeline.ts`
   -> add `export const LANG = 'vi' | 'en'` and `NAMES` to timeline.ts.
3. stage.ts, takes.ts, set.tsx, look.ts. New set pieces / characters / moves = ENGINE work (kits/, chars/), not story work.
4. Gates: `node render.mjs --gates` must PASS.
5. Stills in the cloud: `VIDEO=NN_name node src/engine/tools/stills.mjs <studio> src/index.ts Preview <out> f1,f2..`.
6. The user renders a preview on their computer -> `python3 src/engine/tools/sheet.py v.mp4 out/` -> watch every sheet + motion.txt -> only then send.

## Gates (render refuses if one fails)
LOGIC (people through people/cars/buildings/tables) · FLOOR (people/cars not on the floor) · CAMIN (camera inside geometry or under floor) ·
CAMFACE (camera < 0.5 m from a head in view) · CROP (subject face cut) · OCCL (subject hidden >= 5 frames) · FGBLOCK (foreground person covers subject).
Warnings only: EDGE OFFC SIZE HANDS FEET HEADROOM CAPT SIGN. Waive only what the user accepted (solids.ts GATE_WAIVERS, with why).
Known gap: characters placed from set.tsx (`<Blocky>`) are not yet seen by the people gates; check them on the contact sheets.

## Rules
- Never fork engine files into a video. If a video needs something new, add it to the engine generally (a parameter, a kit, an action).
- Engine change that alters look/camera/characters -> bump src/engine/VERSION and note it below; re-run gates for every open video.
- Finished video: write the engine version into its ENGINE file and archive `src/engine` (e.g. engine_vN.zip) so it can be re-rendered exactly.

## Engine log
- roblock 1.0 (2026-12-04): blocky-only studio. Cross-platform render.mjs (+ render.bat), captions LANG = 'en' | 'vi' (Vietnamese font), generic shop/truck signs, demo videos without audio.
