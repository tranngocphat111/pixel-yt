# Camera grammar (Production Standard — Measured on Pro Vertical Shorts `K1sY-YhSjqg` & Verified in Ep 03 `v8`)

## Core Benchmark Numbers (Pro Vertical 9:16 Animated Story Shorts)
| Metric | Standard |
|---|---|
| Hard cuts per 2:40–2:55 episode | **95 – 110 single-key `Take` hard cuts** |
| Average shot length | **1.5 – 1.8 s** (**MAX 2.5 s** — NEVER linger!) |
| Cut settle bounce | `settle: [0, 0.01]` (instant crisp broadcast cut, zero zoom bounce) |
| Robotic left-right orbit (`arc`) | **`0°` (`ARC_DRIFT = 0`)** — NEVER oscillate left-right around a static wide shot! |
| Breathable Shot-Size Ratio | **~55% Full-Body Action (`b:` `MS`/`FS`)** · **~25% Waist-Up (`bmid:` `MS`/`MCU`)** · **~12% Peak Punchline Close-Ups (`CU` / `bfeet:` `MCU`, max ~10–14/ep)** · **~8% Brief Zone Reveals (`FS`/`WS`, 1.5–2.0s)** |

## The 4 Clean Cinema Motions (Replacing Robotic Left-Right Swings)
1. **Crisp Lock / Gentle Push-In (default ~50%):** `push: 1.04–1.08`, `arc: 0`.
2. **Dramatic Push / Dolly-In (~20%):** `push: 1.09–1.14` or `fov1` tighten on twists/revelations.
3. **Vertical Crane / Tilt Reveal (~15%):** `crane: +6..+10` or animated screen shift `sy -> sy1` (rising up a tower, over a fence, or down onto a prop).
4. **Lateral Truck / Slide (~15%):** `sx -> sx1` (`-0.10 -> +0.10`) gliding smoothly across a storefront or row of characters.

## Breathable Live Character Tracking (`camera.ts` v8 Standard)
Always track 3D Blocky characters directly so the camera follows movement cleanly WITHOUT zooming out too far or cropping overhead counters/badges:
- **`b:<who>` (`rx = 1.28, ry = H*0.88, cy = H*0.72`):** Breathable full-body medium-full framing (~40–50% of screen height). Shows the ENTIRE character, held props, **overhead floating counter/status badges (`89/100`)**, neighboring characters, and rich 3D background!
- **`bmid:<who>` (`rx = 0.96, ry = H*0.74, cy = H*0.74`):** Comfortable waist-up reaction shot showing expression + arm gestures + background (NEVER claustrophobic chin-cropped face walls!).
- **`bfeet:<who>` (`rx = 0.72, ry = 0.58`):** Reserved strictly for key foot/prop punchlines (stone-frozen feet, ankle LEDs, skateboard kick).
- **`bhead:<who>` (`rx = 0.58, ry = 0.56`):** Use sparingly ONLY for rare ultra-tight reaction beats.

## Angle Variety & Terrain Clearance Rules
- **Jump angles 360° across every cut:** Alternate front 3/4, head-on action charge (`az ≈ +65°..+82°`), Over-the-Shoulder (`az ≈ -70°..-80°`), low-angle hero (`el = -6°..0°`) with Dutch Angle (`roll = ±4°..±7°`), high-angle (`el = +30°..+45°`), and Top-Down Bird's-Eye (`el = +66°..+72°`).
- **Uphill Slope Clearance:** Whenever shooting uphill on stairs or ramps from ahead (`az > +30°`), set `el >= +15°` (above the slope angle) so rising steps never clip the bottom of the frame.
- **Face Direction Match:** Always match camera `az` to the character's `ry` facing angle (`ry = +1.15 rad ≈ +66°` -> place reaction camera near `az = +66°` or front-open side, NEVER behind their back unless intentionally OTS!).
- **Strict 1-Key Hard Cut Rule:** Write every cut as its own single-key `Take` using the `cut(...)` helper in `takes.ts` (never stack multiple `K(...)` keys inside 1 `Take` unless you explicitly want a continuous travelling camera).
