# Light
Do NOT bring a "cinematic" light from other projects: warm sun + purple shadows looks like a different animation, not a toy town.
All values live in `code/src/engine/look/look.ts`. A story picks the light per time in its `look.ts`:
`export const TOD: [number, Tod][] = [[0, 'blkday'], [6.15, 'blkhouse'], [15.45, 'blkday']];` (seconds → light).

| Tod | Where | What |
|---|---|---|
| `blksoft` | street, day | white sun, strong blue sky fill, pale grey soft shadows (the favourite) |
| `blkday` | street, day | blksoft + a little more sky fill, night lamps off |
| `blkdayin` | small rooms (bedroom.tsx), day | one believable light: the sun comes in through the window; corner darkening (AO) low |
| `blkhouse` | the FULL house (house.tsx), day | the house has its own window suns, so the global fill is much lower (no double light) |
| `blknight` | street, night | cool moonlight key with soft shadows, deep blue fill, stars, glowing windows, street lamps |
| `blkkitchen` | rooms at night | the room's own warm pendant, night blue outside the window |

## Numbers, not opinions (what we measured vs the large channels)
- Our shadows were purple → theirs are almost **grey**.
- Our sun was warm → theirs is **pure white**.
- Their sky spills blue light everywhere → **shadows pale and soft**. A little more colour (saturation) than real life.

## Problems we hit (check for them)
- **"Morning and night at the same time" in day rooms:** the corner-darkening effect (SSAO) turned walls navy in close shots, and navy reads as night.
  Fix: AO down (blkdayin ao 0.3), night lamps off (`<Suburb lampsOff />`), the sun only through the window.
- **Milky, flat, blown-out ceilings in the full house:** the house was lit twice (its own lamps + the whole scene light). Use `blkhouse` there.
- **Black faces at night / flat faces in rooms:** the face key light (45° off the camera, a little above) + back light (R3).
- Windows: behind the glass use a real picture of our own street (`code/public/house/view_*.jpg`), not a painting.
