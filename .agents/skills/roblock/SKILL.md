---
name: roblock
description: Make "In this town…" / "Ở thị trấn này…" animated story shorts (YouTube Shorts, TikTok, Reels) with blocky toy-style 3D characters in a blocky suburban town, built entirely in code (Three.js + Remotion), for the Vietnamese or the English market. Covers the strange-rule story (Master Prompt 10 beats + 4 viral laws), high-pitched kid voice (Gemini TTS / edge-tts + voice_kid.py), 10 blocky characters × 12 expressions, town / house / shops / ice-cream truck, day and night light, captions, lip sync, gates and local 0-credit rendering in Antigravity. Use when the user says "roblock", "@roblock", "làm video khối vuông", "video In this town", "Ở thị trấn này", "làm short luật lạ", wants to plan, write, build, check or render one of these shorts.
---

# roblock: blocky "In this town…" story shorts

One studio in code: a 400 m town, a full house, 2 shops, an ice-cream truck, 10 characters × 12 expressions, day and night light,
captions, lip sync, frame checks and a render script. Your story and your own fixes do the rest.
Talk to the user in THEIR language (the language they write in). Code, file names and comments stay in English.
The user may know nothing about code: never ask them to type commands; run everything yourself and explain in one line what you did.

## Step 0: market first
Ask: "Kênh này làm cho thị trường nào? ① Tiếng Việt ② Tiếng Anh (Mỹ/Anh)". Then follow `references/R0_MARKET.md` for that market
(language of the story, voice, captions, names, fears that fit the audience, titles). Everything below applies to both markets.

## Files: read only what the step needs
| Step | File |
|---|---|
| market (VI / EN) | `references/R0_MARKET.md` |
| story | `references/R1_STORY.md` |
| camera / shots | `references/R2_DIRECTING.md`, `references/03_CAMERA_GRAMMAR.md` |
| characters | `references/R3_CHARACTERS.md`, `library/CHARACTERS.md`, `library/characters_lineup.jpg` |
| light | `references/R4_LIGHT.md` |
| town / sets | `references/R5_TOWN.md` |
| voice, captions, lip sync, sound | `references/R6_VOICE_SOUND.md` |
| grow the world, judge, versions | `references/R7_BUILD_YOUR_WORLD.md` |
| code recipes (house, rooms, truck, lip sync, face light, camera) | `references/R8_CODE_RECIPES.md` |
| method, agent prompts, checks | `references/01_WORKFLOW.md`, `05_AGENT_TEAM.md`, `06_CHECKS.md` |
| code | `code/CODE_README.md`, `code/src/engine/ENGINE.md` |
| install guide to show the user (Vietnamese) | `CAI-DAT.md` |

## Before any edit: Antigravity local studio check (`d:\pixel-yt\roblock\studio\`)
Antigravity runs directly on the user's Windows PC (RTX 3050 GPU + Node.js + Python + FFmpeg).
1. **Studio folder:** Always build & render inside `d:\pixel-yt\roblock\studio\` (NEVER build or render inside `.agents/skills/roblock/`).
   - If `d:\pixel-yt\roblock\studio\` does not exist yet, copy `.agents/skills/roblock/code/` there.
2. **FFmpeg PATH note on Windows:** If `ffmpeg` is not in default PATH, prepend the WinGet FFmpeg bin folder (`$env:LOCALAPPDATA\Microsoft\WinGet\Packages\Gyan.FFmpeg_...\bin`) before running `setup.ps1`, `voice_kid.py`, or `render.mjs`.
3. **Check:** Run `powershell -NoProfile -ExecutionPolicy Bypass -File roblock/studio/setup.ps1 -Check`.
   - `RESULT: READY` → go on.
   - `NOT READY` → install missing packages (`npm install` / `pip install`).
4. **Locked Channel Identity & Voiceover (Bơ Ếch Xanh `@BoEchXanh` — Vietnamese Market):**
   - **Brand Mascot (OBSERVER / WITNESS ROLE):** `bo` (**Bơ** — avocado-green frog beanie with 2 popping 3D frog eyes + hoodie + lotus emblem) in `blocky.tsx` (with **Live Face v8**, **12-Pose Action Library v9**, and **Keyframe Acting v10**). **CRITICAL RULE:** Bơ is the **first-person narrator & observer (`"tôi"`)** living a minor side role in each new world (only appearing/participating briefly in 1–2 small moments), while **each episode stars a BRAND-NEW protagonist**!
   - **100% FRESH WORLD, CAST & STORY VARIETY EVERY EPISODE (NO REPEATS!):** NEVER reuse a previous episode's environment/set, supporting cast/outfits, or repetitive story tropes! Every episode MUST build a **brand-new 3D world/setting** (sunlit market hill, tropical island dock, bright colorful schoolyard, rainbow shopping street, clockwork square, circus tent, etc.), introduce **brand-new characters with fresh Vietnamese names and custom outfits/colors** (never recycle `Bin, Na, Tí`!), **avoid nighttime-only horror repetition (favor bright sunlit/golden daytime worlds!)**, and **NEVER repeat the "mocked underdog proves everyone wrong" cliché** — stories can feature ensemble casts, clever rule loopholes, hilarious escalations, and 1-image twists!
   - **Mandatory Opening Hook:** ALWAYS open with **`"Ở vùng đất này,..."`** (NEVER `"Ở thị trấn này..."`), describe the world & rule first, then briefly introduce Bơ's minor observer role before focusing on that episode's protagonist.
   - **Locked Official Voice:** Gemini 3.8 Flash TTS Designed Voice **`voice_8rt2k2cbjamh`** (Mẫu A Sài Gòn Storyteller — `roblock/voice_audition_v2/optA_ro_saigon.json`, `speed ×1.15, pitch ×1.03`, broadcast EQ + compressor `-14 LUFS`).
   - **Locked Signature Intro BGM + Dynamic Scoring + 65+ SFX:** Open Acts 1–3 of every episode with **`Sneaky Snitch`** (`roblock/assets/bgm_v2/bgm1_sneaky_quirky.mp3`, CC-BY Kevin MacLeod), then dynamically crossfade per episode mood (`The Builder`, `Hitman`, `Volatile Reaction`, `Call to Adventure`) + **65+ loud, crisp layered SFX** in `bed.wav`.
   - **Multi-Zone Expansive 3D World (4–5 Distinct Spaces per Episode):** NEVER trap an entire 2:30 story inside one small 12m plaza! Always build a sprawling **`50m–90m` multi-zone world** with **4–5 visually distinct locations** so the cast travels from zone to zone across Acts 1–5 (zero visual repetition!).
   - **Pro Shorts Pacing, Breathable Framing (`v8` Standard) & Zero Wall Clipping (`SOLIDS` Mandatory):** Target **95–110 crisp single-key hard cuts per `2:35–2:55` episode (`avg 1.5s–1.8s`, MAX `2.5s`/cut, `arc: 0`, `settle: [0, 0.01]`)**; track live characters with breathable `v8` boxes (`b:` `rx=1.28, ry=H*0.88` so character fills ~40–50% of screen + overhead counters/badges & surroundings stay 100% visible; `bmid:` for waist-up; reserve `CU`/`bfeet:` strictly for ~10–14 peak punchlines!). Use clean cinema motion (push, vertical crane/tilt `sy->sy1`, lateral truck `sx->sx1`, Dutch `roll`, `el >= +15°` on uphill stairs), bespoke `act: ActKey[]` choreography, clean punctuation-free yellow pop-up captions (`Video.tsx`), **ALWAYS register every custom world building, shop, kiosk, tower & cliff box into `solids.ts` (NEVER leave `SOLIDS = []`)**, pass strict `GATES: PASS hard=0 warnings=0`, run a **4-still pre-render framing check**, and visually inspect **100% of all cuts (all-cuts audit via `read_file`)** before delivery.
5. `roblock/studio/src/videos/03_starter_10s` is a silent engine demo. Start every new episode from a copy of it (`roblock/studio/src/videos/NN_short_name`).

## Fast path: the user drops an audio file + a script and says "làm video" / "edit đi"
The script often comes from the separate roblock master prompt (a table: line · picture · shot · face): use its picture column as the shot plan. After A + B are READY:
1. Ask only what you cannot see: the market (VI / EN) if the script's language does not make it obvious, and whether the voice is
   already the high kid voice (if unsure, measure: median pitch > ~180 Hz and fast = already done).
2. Put the files in `studio/public/<id>/` (`<id>` = `NN_short_name`). Voice trick if needed (`tools/voice_kid.py`), loudnorm -14 LUFS.
3. Whisper word timings in the script's language → `timeline.py` (use the user's script text to correct Whisper's words) → add `LANG`, `NAMES`.
   `mouth.py` for lip sync.
4. Read the script against R1. If the rule, the price or the twist is weak, say so in 2-3 lines with a concrete fix, but build what they gave
   unless they want the fix (they are the judge).
5. Shot list (one shot per sentence, the rule / price / twist get a push-in), cast from the 10 characters, sets from the kit, light per scene.
   Show it in a short table and go on unless they object. Anything the kit lacks (school, forest…): build a simple version (R7) and say so.
6. Copy `03_starter_10s` → `src/videos/<id>`, build the first ~10 s, gates, render a preview, look at the contact sheet, show the user.
7. On their OK build the rest, gates, preview, watch ALL of it, then Full HD. Deliver the mp4 path + 3 titles for their market.

## How to work with the user
1. Market first (Step 0). Then story, always before building anything.
   Offer 3-5 different premises (rule · price · weak hero · twist shown in one picture), let the user pick, write the script,
   then the shock test: the user reads it; if it does nothing to them, change it. Minimum 60 s, aim 75-120 s.
2. Plan: reuse the kit (town, house, shops, truck, cast, light) **only while the story stays strong**.
   Never bend the story to fit the kit. A school, forest, hospital or shop interior = new kit work (R7); say so honestly.
3. **Build only the first ~10 s first** (copy `code/src/videos/03_starter_10s`). Check characters, light, camera. Then the rest.
4. Gates must pass (`node render.mjs --gates`). Render on the user's own computer (`render.bat` on Windows, `node render.mjs` anywhere).
5. Watch the WHOLE preview (contact sheets every ~0.5 s, `code/src/engine/tools/sheet.py`) before saying "done".
   Compare with reference frames using numbers, not opinions.
6. Keep every version (v1, v2, v3 …; bump `VERSION`). A "final polish" can make it worse; then go back.
7. The user is the final judge.

## Agents
Where the tool supports sub-agents, use one agent per problem (characters, light, materials, details, motion, director, judge),
each on its own copy of the files, then merge (`05_AGENT_TEAM.md`). Where it does not, do the same roles one after another
in the main session, each with its own short brief and its own files.

## Never
- No brand, platform or real channel name anywhere on screen, in file names, captions or story (no game logos).
- No real logos, real shop names, real car plates, real people's faces.
- Do not copy another creator's story, characters' names or catch-phrases. Build our own world on this base.
- **NEVER put blank single-color boxes, flat cardboard cliffs, or empty roads in camera view:** every building, cliff, bridge, tree, vehicle, stall, and floor in frame MUST have layered 3D architectural detail + procedural CanvasTexture (roofs, recessed framed windows with mullions/shutters/flowerboxes, cornices, awnings, stratified rock ledges, multi-cluster foliage trees, cobblestones/curbs/lamps).
- **NEVER linger on wide static shots, oscillate left-right (`arc: ±20°`), OR over-zoom claustrophobic close-ups (>15%):** Follow the **Pro Vertical Shorts Camera Benchmark (`avg 1.5s–1.8s`, MAX `2.5s` per hard cut, ~95–110 single-key `Take` hard cuts per 2:45 episode, `settle: [0, 0.01]`, `arc: 0`)**. Use a **breathable, readable shot-size balance**: **~55% full-body/medium action (`b:` at `MS`/`FS`, `fov 40–46`)** showing full character + environment, **~25% waist-up medium close-up (`bmid:` at `MS`/`MCU`, `fov 38–42`)** showing face + arms + context, **ONLY ~12% tight punchline close-ups/inserts (`CU` or `bfeet:` `MCU`, reserved strictly for ~10–14 peak dramatic beats!)**, and **~8% brief `FS`/`WS` zone reveals (`1.5s–2.0s`)**. Vary angles sharply (front, OTS, low-angle Dutch `roll ±5°..±8°`, high-angle, Bird's-Eye `el = 65°..72°`) with clean push / vertical tilt (`crane`/`sy->sy1`) / lateral truck (`sx->sx1`).
