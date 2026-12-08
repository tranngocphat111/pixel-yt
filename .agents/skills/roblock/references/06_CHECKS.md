# Checks — run with code, every frame, before every render
Reference implementation: `code/src/engine/check/` (check_logic.ts, check_framing.ts, gates.ts).

## Logic (hard gates)
- Person walking into / through another person, a car, a wall, a shelf, a table.
- Hand inside a shelf; hand not on the cart handle it is pushing; cart through cart.
- People, carts, cars not standing on the floor; baskets sinking into the floor.

## Framing (hard gates)
- Subject's face/head cut by the frame edge.
- Camera inside geometry (walls, cars, carts, under the floor) or < 0.5 m from a head in view.
- Subject hidden for ≥ 5 frames, or a foreground person covering the subject.
## Framing (warnings)
- Subject off-centre, too small/too big, feet cut, no headroom, face under the caption, signs unreadable.

## Mandatory Visual Verification (Before & After Full HD Render)
1. **Pre-Render 4-Still Framing Check (`540×960`):** Before running a full HD render on any new episode or camera rewrite, render 4 representative stills (including uphill slopes, overhead counter badges, and close-up inserts) and visually inspect them via `read_file` to verify breathable framing distance (`character ~40–50%` of screen height, overhead counters 100% uncropped).
2. **Post-Render 100% All-Cuts Visual Audit:** Extract 1 midpoint frame for EVERY single hard cut (`~100` cuts) into contact sheets and inspect **100% of all sheets via `read_file`**. Catch and fix any unregistered foreground post, railing, prop, or character-back shot before final delivery.

## Rule
No render while a hard gate fails (`GATES: PASS hard=0 warnings=0`). Never leave `SOLIDS = []` on custom worlds. A waiver only with a written reason you (the human) accepted.
Measured example: version 2 of our first video had 7,906 framing errors on 1,511 frames; version 3 had 0.
