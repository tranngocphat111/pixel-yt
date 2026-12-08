# Directing: Camera, Shot Sizing & Hard-Cut Cadence (v8 Standard)

The camera grammar in `03_CAMERA_GRAMMAR.md` (`code/src/engine/camera/camera.ts`) solves framing automatically around live 3D Blocky characters (`b:`, `bmid:`, `bfeet:`, `bhead:`) and static props (`pos:x,y,z,r`) with zero wall clipping (`SOLIDS` ray-cast gate).

## Locked Pro Vertical Shorts Cadence (Channel Standard)
- **Total Hard Cuts:** **~95–110 single-key `Take` hard cuts** per `2:35–2:55` episode (**avg `1.5–1.8s`**, **MAX `2.5s`**).
- **Zero Robotic Left-Right Wobble:** Always `arc: 0`, `settle: [0, 0.01]` in the `cut(...)` helper.
- **Breathable Shot-Size Ratio (NEVER Over-Zoom!):**
  - **~55% Full-Body Action (`b:who` at `MS`/`FS`, `fov 40–46`):** Shows the entire character, props, **overhead counter badges**, other characters, and the 3D world around them!
  - **~25% Comfortable Waist-Up (`bmid:who` at `MS`/`MCU`, `fov 38–42`):** Shows face + gestures + background — never wall-to-wall claustrophobic zoom!
  - **~12% Peak Punchline Close-Ups (`CU` / `bfeet:who` `MCU`, `fov 34–38`):** Strictly reserved for **10–14 truly critical beats** per episode (twist reveal, prop breaking, countdown clock, petrification impact).
  - **~8% Brief Zone Establishers (`FS`/`WS`, `1.5–2.0s`):** Opening each of the 4–5 distinct world zones and grand finale crane-up.

## How Shots Are Written (`takes.ts` — Copy-Paste Helper)
```ts
const cut = (
  name: string, at: number, sub: string | string[],
  size: 'ECU' | 'CU' | 'MCU' | 'MS' | 'FS' | 'WS',
  az: number, el: number, fov: number, o: Record<string, any> = {},
): Take => ({
  name,
  keys: [K(at, sub, size, az, el, fov, {arc: 0, settle: [0, 0.01], ...o})],
});
```
- **Live character tracking subjects:**
  - `'b:kid'` -> breathable full-body + overhead badge + surrounding environment (`rx=1.28, ry=H*0.88`).
  - `'bmid:bo'` -> comfortable waist-up reaction (`rx=0.96, ry=H*0.74`).
  - `'bfeet:dad'` -> foot/prop impact insert (`rx=0.72, ry=0.58`).
  - `'pos:x,y,z,r'` -> static world landmark / wide zone reveal / clock tower / broken prop.
- **Clean cinema motion options in `o`:**
  - `{push: 1.06}` (gentle push-in)
  - `{sx: -0.1, sx1: 0.1}` (smooth lateral truck)
  - `{sy: -0.18, sy1: 0.14, crane: 8}` (smooth vertical tilt/crane)
  - `{roll: -6}` or `{roll: -5, roll1: 5}` (Dutch angle tilt / sway)
  - `{track: 2}` (tight tracking near shot boundary transitions to prevent single-frame crop bleed)

## Rules
- **Hook:** Establish the world & strange rule visually in the first `2–4s`; first word on frame 0.
- **4-Still Pre-Render Framing Check:** Before launching a full HD render on a new world/episode, render **4 fast half-res test stills** (`540×960`) across key zones/heights (especially slopes, close-ups, and overhead badges) and inspect them visually via `read_file` to confirm ideal distance!
- **100% All-Cuts Visual Audit:** After rendering Full HD, extract 1 midpoint frame per cut into contact sheets and inspect **100% of all cuts via `read_file`** to catch any foreground post, prop, or character-back occlusion before final delivery.
- **Mandatory `SOLIDS` Registration:** Every building, cliff, tower, and landmark MUST be registered in `solids.ts` and pass `node render.mjs --gates` (`GATES: PASS hard=0 warnings=0`).
