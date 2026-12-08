# Code recipes (copy into your story's set.tsx / stage.ts / takes.ts)
Start every story from `code/src/videos/03_starter_10s`. These snippets show how to use the kits in it. Positions are examples.

## Imports in set.tsx
```tsx
import React from 'react';
import * as THREE from 'three';
import {XV, type Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';      // shared materials hook (keep)
import {Suburb, SUBURB, suburbSolids} from '../../engine/kits/suburb/suburb';
import {IceCreamTruck} from '../../engine/kits/suburb/icecream';
import {Lying, Duvet, Notes, Bedroom} from '../../engine/kits/suburb/bedroom';
import {House, HOUSE} from '../../engine/kits/suburb/house';
import {Blocky, sitHeight, blockyPoint, coverEars, type RWho, type RExpr, type BlockyP} from '../../engine/chars/blocky';
import {shotAt} from '../../engine/core/clock';
import {TAKES} from './takes';
import {MOUTH} from './mouth';                                              // from tools/mouth.py
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '05_my_story/voice.wav', bed: null};
export const useSetData = () => useMats();
```
`SetBefore` returns what is on screen for the current shot (`shotAt(f).name`); `SetAfter` can return null.

## Pick the set per shot
```tsx
const sh = shotAt(f), t = f / 30, n = sh.name;
if (['street1', 'street2'].includes(n)) return <><Suburb lampsOff shops />{people}</>;   // day street; night: <Suburb night />
if (n === 'kitchen') return <><House h={{p: [0, 0, 9], night: false}} />{people}</>;       // full house; light 'blkhouse' (R4)
if (n === 'room') return <><Bedroom r={{kind: 'kids', p: [0, 0, 0]}} />{people}</>;     // quick small room; light 'blkdayin'
```

## A character
```tsx
<Blocky c={{who: 'kid', p: [x, 0, z], ry: Math.PI / 2, walk: dist / 0.5, stepLen: 0.5, expr: 'scared', t}} />
```
- Walking: `walk = distance / stepLen` (feet stay planted). Run: `run: 1, stepLen: 1.1-1.2, sway: 1.2`. Sleepwalk: `sleepwalk: 1, stepLen: 0.3`.
- Sitting at the house table: seats in `HOUSE.seats.north|east|…` = `[x, z, ry]`;
  `p: [x, HOUSE.seat + 0.04 - sitHeight(who), z], ry, sit: 1, sitFix: true`.
- Lying in bed: `<Lying who="milo" feet={[x, bedTop + 0.16, z]} expr="sleep" />` + `<Duvet … body={1} />` (see bedroom.tsx props).
- Hands with IK (character-local metres): `hands: {l: {at: [0.21, 1.02, 0.22], palm: [-0.25, -0.2, -1], fingers: [-0.1, 1, 0.25]}, k: 1}`.
  Own ears: `hands: {l: 'ear', r: 'ear', k: 1}`. Someone else's ears: `hands: coverEars(other, me, k)`.
- A point on a character (to put a prop in a hand): `blockyPoint(c, 'handR' | 'handL' | 'head')`.
- Faces: `expr` = neutral smile scared angry sad laugh grin wow worried trance sleep blank; `blink: true`; `nod`, `look`, `lean`.
- Floating music notes (a song, a spell): `<Notes p={[x, 1.75, z]} t={t} on={1} />`.

## Lip sync (each character only on their own words)
```tsx
const talkAt = (t: number, ranges: [number, number][]) => {
  if (!ranges.some(([a, b]) => t >= a - 0.03 && t <= b + 0.03)) return 0;
  const v = MOUTH[Math.round(t * 30)] ?? 0; return v * (0.75 + 0.25 * Math.sin(t * 31));
};
const MOM_WORDS: [number, number][] = [[6.5, 7.8]];   // seconds of her lines, from words.json
// <Blocky c={{who: 'mom', …, talk: talkAt(t, MOM_WORDS), nod: 0.05 + 0.06 * talkAt(t, MOM_WORDS)}} />
```

## Face key light that follows the subject (R3/R4: no flat or black faces)
```tsx
const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => { const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()]; }));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; side?: number; c?: string}> = ({n, cam, i = 2.6, side = 1, c = '#ffe2c4'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z); if (d.lengthSq() < 1e-6) d.set(0, 0, 1); d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.8);
  return <pointLight position={[s.x + d.x * 1.1, s.y + 0.55, s.z + d.z * 1.1]} intensity={i} distance={3.2} decay={1.8} color={c} />;
};
// in SetBefore: <FaceKey n={n} cam={cam} i={2.0} c="#fff6ee" />
```

## The truck
`<IceCreamTruck t={{p: [x, 0, z], ry, lights: 1, wheelRot: dist / 0.5, doors: 0..1, inner: 0|1}} />`. Driving: move `p` over time, `wheelRot` = distance / wheel radius.
Change its sign text in `kits/suburb/icecream.tsx` per story (it can be any kind of van).

## Light per time (look.ts)
`export const TOD: [number, Tod][] = [[0, 'blkday'], [6.15, 'blkhouse']];` (seconds → light; table in R4).

## Camera per shot (`takes.ts` — v8 Hard-Cut Breathable Standard)
```ts
const cut = (
  name: string, at: number, sub: string | string[],
  size: 'ECU' | 'CU' | 'MCU' | 'MS' | 'FS' | 'WS',
  az: number, el: number, fov: number, o: Record<string, any> = {},
): Take => ({
  name,
  keys: [K(at, sub, size, az, el, fov, {arc: 0, settle: [0, 0.01], ...o})],
});

export const TAKES: Take[] = [
  cut('h1_zone_reveal', R.hook, 'pos:-26.2,2.0,-1.8,3.8', 'FS', 14, 12, 46, {push: 1.07, sy: -0.08, sy1: 0.06}),
  cut('h2_hero_action', R.hook + 1.5, 'b:kid', 'MS', 34, 8, 42, {push: 1.06}),         // breathable full-body + overhead badge!
  cut('h3_bo_react',    R.hook + 3.1, 'bmid:bo', 'MS', -22, 4, 40, {push: 1.06}),      // comfortable waist-up reaction!
  cut('h4_impact_feet', R.hook + 4.7, 'bfeet:dad', 'MCU', 42, 4, 36, {roll: -6, push: 1.08}), // peak punchline insert ONLY (~12% of ep)
  cut('h5_topdown',     R.hook + 6.3, 'b:kid', 'FS', 14, 70, 46, {push: 1.06}),        // Bird's-Eye top-down!
];
```
- Use **~95–110 single-key `cut(...)` hard cuts** (`avg 1.5–1.8s`, max `2.5s`) per 2:45 episode — never stack multiple `K(...)` glides inside one `Take` and never use robotic `arc: ±20°`.
- On uphill stairs/ramps viewed from ahead (`az > 30°`), always set `el >= +15°` to clear rising steps.
- `Blocky` special props supported out of the box in `engine/chars/blocky.tsx`: `outfit.ankleLed` (glowing LED ankle counter ring), `outfit.stoneFeet` (chunky grey granite petrified blocks encasing both lower legs), and `handstand` / `handstandK` (upside-down two-hand walking animation!).

## Checks (`solids.ts`)
Register ALL buildings, shops, towers, and cliffs as `[x0, x1, y0, y1, z0, z1, name]` in `SOLIDS` (NEVER leave `SOLIDS = []`!), pass `node render.mjs --gates` (`hard=0 warnings=0`), then visually audit 100% of all cuts from the rendered MP4 via `read_file`.
