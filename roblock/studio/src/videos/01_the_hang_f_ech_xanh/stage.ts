// Official Episode 01 — Bơ Ếch Xanh: "Thẻ Hạng F: Năng Lực Ếch Xanh"
// Bespoke v10 Keyframe Acting (ActKey[]) matching EVERY single line of narration!
import {TOTAL, shotAt} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {BlockyP, ActKey} from '../../engine/chars/blocky';
import {MOUTH} from './mouth';
import {SHOT_REAL as R} from './timeline';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[];
  meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
};

export function stage(_f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 19.0, nStoryCars: 0};
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const BLOCKY = (f: number): BlockyP[] => {
  const t = f / 30;
  const sh = shotAt(f).name;
  const shT = Math.max(0, t - (R[sh] ?? 0));
  const talk = MOUTH[Math.min(Math.max(0, Math.round(f)), MOUTH.length - 1)] ?? 0;

  // =========================================================================
  // ACT 1: HOOK & PRICE (Power Machine Square -> Eerie Monster Gate)
  // =========================================================================
  if (sh === 'hook_wide' || sh === 'hook_machine') {
    const boPull: ActKey[] = sh === 'hook_machine' ? [
      {t: 0.0, armR: [0.8, 0.2, 0.4], head: [-0.2, 0, 0], expr: 'wow'},
      {t: 0.9, armR: [1.5, 0.25, 0.2], chest: [-0.15, 0, 0], head: [-0.35, 0, 0], expr: 'wow'},
      {t: 1.9, armR: [0.4, 0.3, 0.9], armL: [0.4, 0.3, 0.9], yOff: 0.14, expr: 'smile'},
    ] : [
      {t: 0.0, armL: [0.3, 0.2, 0.4], armR: [0.9, 0.2, 0.3], head: [-0.25, 0, 0], expr: 'wow'},
      {t: 1.2, armL: [0.5, 0.3, 0.5], armR: [1.2, 0.3, 0.2], head: [-0.32, 0.1, 0], expr: 'wow'},
    ];
    return [
      {who: 'bo', p: [-2.8, 0, 11.2], ry: 0.05, expr: 'wow', talk: talk * 0.5, act: boPull, actT: shT, t},
      {who: 'ben', p: [-1.4, 0, 11.5], ry: -0.35, expr: 'grin', pose: 'hips', t},
      {who: 'lily', p: [-4.1, 0, 11.6], ry: 0.45, expr: 'smile', pose: 'cheer', t},
      {who: 'milo', p: [-0.4, 0, 12.1], ry: -0.5, expr: 'wow', pose: 'gasp', t},
    ];
  }

  if (sh === 'price_card') {
    const shockF: ActKey[] = [
      {t: 0.0, armL: [0.9, 0.2, 0.8], armR: [0.9, 0.2, 0.8], chest: [0.1, 0, 0], expr: 'scared'},
      {t: 0.8, armL: [1.3, 0.3, 1.4], armR: [1.3, 0.3, 1.4], yOff: -0.08, head: [0.15, 0, 0], expr: 'scared'},
    ];
    return [
      {who: 'bo', p: [-2.8, 0, 11.4], ry: Math.PI, expr: 'scared', talk: talk * 0.6, act: shockF, actT: shT, t},
    ];
  }

  if (sh === 'price_gate') {
    const shiverGate: ActKey[] = [
      {t: 0.0, armL: [0.6, -0.1, 1.2], armR: [0.6, -0.1, 1.2], chest: [0.18, 0, -0.05], head: [-0.2, -0.2, 0], expr: 'scared'},
      {t: 1.4, armL: [0.8, -0.15, 1.4], armR: [0.8, -0.15, 1.4], chest: [0.22, 0.1, 0.06], head: [-0.28, 0.2, 0], expr: 'worried'},
      {t: 2.8, armL: [0.7, -0.1, 1.3], armR: [0.7, -0.1, 1.3], chest: [0.2, -0.05, -0.05], head: [-0.25, -0.1, 0], expr: 'scared'},
    ];
    return [
      {who: 'bo', p: [-23.2, 0, 12.5], ry: -Math.PI / 2, expr: 'scared', act: shiverGate, actT: shT, t},
    ];
  }

  // =========================================================================
  // ACT 2: POWER SHOWCASE (Bin Lightning, Na Ice, Giant Ti, Light Orb Rule)
  // =========================================================================
  if (sh === 'friends_1') {
    const showoff: ActKey[] = [
      {t: 0.0, armR: [1.4, 0.4, 0.3], armL: [0.3, 0.5, 0.9], chest: [-0.1, 0, 0], expr: 'laugh'},
      {t: 1.4, armR: [1.6, 0.5, 0.2], yOff: 0.22, expr: 'grin'},
      {t: 2.6, armR: [1.3, 0.4, 0.4], yOff: 0.0, expr: 'laugh'},
    ];
    return [
      {who: 'ben', p: [-1.4, 0, 11.4], ry: Math.PI, expr: 'laugh', act: showoff, actT: shT, t},
      {who: 'lily', p: [-3.1, 0, 11.6], ry: Math.PI - 0.15, expr: 'smile', pose: 'cheer', t},
      {who: 'milo', p: [0.2, 0, 11.6], ry: Math.PI + 0.15, expr: 'grin', pose: 'hips', t},
    ];
  }

  if (sh === 'bin_card') {
    const brag: ActKey[] = [
      {t: 0.0, armR: [1.2, 0.35, 0.5], armL: [-0.2, 0.45, 1.1], chest: [-0.12, 0.15, 0], expr: 'grin'},
      {t: 1.2, armR: [1.65, 0.45, 0.2], chest: [-0.18, -0.1, 0], yOff: 0.12, expr: 'laugh'},
      {t: 2.4, armR: [1.35, 0.3, 0.4], chest: [-0.08, 0.1, 0], expr: 'grin'},
    ];
    return [
      {who: 'ben', p: [-1.2, 0, 11.4], ry: Math.PI, expr: 'grin', act: brag, actT: shT, t},
      {who: 'bo', p: [-3.2, 0, 12.2], ry: 1.1, expr: 'wow', pose: 'gasp', t},
    ];
  }

  if (sh === 'bin_dash') {
    const k = clamp01(shT / 1.2);
    const bx = -4.0 + k * 9.5;
    return [
      {who: 'ben', p: [bx, 0, 13.8], ry: Math.PI / 2, walk: shT * 18, stride: 1.9, run: 1, expr: 'laugh', t},
      {who: 'bo', p: [-2.8, 0, 10.6], ry: 0.5, expr: 'wow', look: 0.6 - k * 1.1, pose: 'gasp', t},
    ];
  }

  if (sh === 'bin_bakery') {
    const grabBread: ActKey[] = [
      {t: 0.0, armL: [1.1, 0.3, 0.9], armR: [1.1, 0.3, 0.9], yOff: 0.15, chest: [-0.1, 0, 0], expr: 'laugh'},
      {t: 0.9, armL: [1.5, 0.4, 0.4], armR: [1.5, 0.4, 0.4], yOff: 0.28, head: [-0.15, 0.2, 0], expr: 'laugh'},
      {t: 1.6, armL: [0.9, 0.2, 1.1], armR: [1.4, 0.5, 0.3], yOff: 0.0, expr: 'grin'},
    ];
    return [
      {who: 'ben', p: [5.6, 0, 18.8], ry: Math.PI, expr: 'laugh', act: grabBread, actT: shT, t},
    ];
  }

  if (sh === 'na_card' || sh === 'na_ice') {
    const castIce: ActKey[] = sh === 'na_ice' ? [
      {t: 0.0, armL: [0.8, 0.4, 0.8], armR: [0.8, 0.4, 0.8], chest: [0.15, 0, 0], expr: 'smile'},
      {t: 0.8, armL: [1.55, 0.6, 0.15], armR: [1.55, 0.6, 0.15], chest: [-0.12, 0, 0], yOff: 0.18, expr: 'laugh'},
      {t: 2.0, armL: [1.2, 0.3, 0.6], armR: [1.4, 0.4, 0.3], yOff: 0.0, expr: 'grin'},
    ] : [
      {t: 0.0, armL: [1.1, 0.35, 0.5], armR: [-0.15, 0.45, 1.0], head: [-0.1, 0.15, 0], expr: 'smile'},
      {t: 1.3, armL: [1.45, 0.45, 0.25], head: [-0.15, -0.1, 0], expr: 'grin'},
    ];
    return [
      {who: 'lily', p: [-5.2, 0, 18.2], ry: Math.PI, expr: 'smile', act: castIce, actT: shT, t},
      {who: 'bo', p: [-2.6, 0, 18.4], ry: -Math.PI / 2, expr: 'wow', pose: 'gasp', t},
    ];
  }

  if (sh === 'ti_card' || sh === 'ti_lift') {
    const liftTruck: ActKey[] = sh === 'ti_lift' ? [
      {t: 0.0, armL: [2.6, 0.2, 0.2], armR: [2.6, 0.2, 0.2], chest: [-0.1, 0, 0], legL: [0.15, 0.25], legR: [-0.15, 0.25], expr: 'grin'},
      {t: 1.3, armL: [2.85, 0.15, 0.1], armR: [2.85, 0.15, 0.1], yOff: 0.12, chest: [-0.16, 0, 0], expr: 'laugh'},
      {t: 2.8, armL: [2.65, 0.2, 0.18], armR: [2.65, 0.2, 0.18], yOff: 0.0, expr: 'laugh'},
    ] : [
      {t: 0.0, armL: [1.2, 0.65, 1.4], armR: [1.2, 0.65, 1.4], chest: [-0.15, 0, 0], expr: 'grin'},
      {t: 1.2, armL: [1.4, 0.75, 1.5], armR: [1.4, 0.75, 1.5], yOff: 0.12, expr: 'laugh'},
    ];
    return [
      {who: 'milo', p: [5.5, 0, 13.4], ry: Math.PI, expr: 'laugh', act: liftTruck, actT: shT, t},
      {who: 'bo', p: [1.8, 0, 11.4], ry: 0.85, expr: 'wow', pose: 'gasp', t},
    ];
  }

  if (sh === 'orb_1' || sh === 'orb_2') {
    const warnOrb: ActKey[] = sh === 'orb_2' ? [
      {t: 0.0, armL: [1.1, 0.3, 1.2], armR: [1.1, 0.3, 1.2], chest: [0.15, 0, 0], expr: 'scared'},
      {t: 1.3, armL: [1.3, 0.4, 1.4], armR: [1.3, 0.4, 1.4], head: [-0.15, -0.2, 0], expr: 'worried'},
    ] : [
      {t: 0.0, armR: [1.35, 0.25, 0.2], head: [-0.25, 0.2, 0], expr: 'wow'},
      {t: 2.0, armR: [1.5, 0.35, 0.15], armL: [0.4, 0.3, 0.6], head: [-0.3, -0.1, 0], expr: 'smile'},
    ];
    return [
      {who: 'bo', p: [1.0, 0, 11.4], ry: 0.75, expr: sh === 'orb_2' ? 'scared' : 'wow', talk: talk * 0.5, act: warnOrb, actT: shT, t},
      {who: 'ben', p: [3.9, 0, 11.5], ry: -0.8, expr: sh === 'orb_2' ? 'worried' : 'smile', t},
    ];
  }

  // =========================================================================
  // ACT 3: MEET BƠ, GRAY RANK F, FROG JUMP & 3M TONGUE, TEASING
  // =========================================================================
  if (sh === 'bo_1' || sh === 'bo_card') {
    const boIntro: ActKey[] = sh === 'bo_1' ? [
      {t: 0.0, armR: [1.5, 0.4, 1.1], head: [0.05, 0.1, 0.1], expr: 'smile'},
      {t: 1.1, armR: [1.85, 0.3, 1.35], head: [-0.08, -0.05, -0.08], expr: 'grin'}, // Adjusting frog beanie!
      {t: 2.1, armR: [0.6, 0.45, 0.5], armL: [0.6, 0.45, 0.5], expr: 'smile'},
    ] : [
      {t: 0.0, armR: [1.0, 0.2, 0.7], head: [0.22, 0.2, 0], chest: [0.14, 0, 0], expr: 'sad'},
      {t: 1.3, armR: [0.85, 0.15, 0.9], armL: [0.5, 0.1, 0.8], head: [0.3, -0.1, 0.1], expr: 'worried'},
      {t: 2.4, armR: [0.9, 0.2, 0.8], head: [0.25, 0.05, 0], expr: 'sad'},
    ];
    return [
      {who: 'bo', p: [-2.8, 0, 11.2], ry: Math.PI, expr: sh === 'bo_1' ? 'smile' : 'sad', talk: talk * 0.65, act: boIntro, actT: shT, t},
    ];
  }

  if (sh === 'bo_jump') {
    // Bo literally crouches low like a frog then springs high into the air!
    const frogHop: ActKey[] = [
      {t: 0.0, yOff: -0.32, chest: [0.45, 0, 0], legL: [0.75, 1.2], legR: [0.75, 1.2], armL: [-0.3, 0.4, 0.8], armR: [-0.3, 0.4, 0.8], expr: 'worried'},
      {t: 1.0, yOff: 1.05, chest: [-0.18, 0, 0], legL: [-0.35, 0.7], legR: [-0.35, 0.7], armL: [2.2, 0.5, 0.2], armR: [2.2, 0.5, 0.2], expr: 'wow'},
      {t: 2.0, yOff: 0.0, chest: [0.25, 0, 0], legL: [0.4, 0.6], legR: [0.4, 0.6], armL: [0.4, 0.5, 0.6], armR: [0.4, 0.5, 0.6], expr: 'smile'},
      {t: 3.1, yOff: 0.92, chest: [-0.15, 0, 0], armL: [2.1, 0.45, 0.25], armR: [2.1, 0.45, 0.25], expr: 'grin'},
      {t: 4.1, yOff: 0.0, chest: [0.1, 0, 0], expr: 'smile'},
    ];
    return [
      {who: 'bo', p: [-2.4, 0, 11.4], ry: Math.PI, expr: 'wow', talk: talk * 0.45, act: frogHop, actT: shT, t},
      {who: 'ben', p: [-0.4, 0, 11.8], ry: -1.7, expr: 'laugh', pose: 'point', t},
      {who: 'lily', p: [-4.2, 0, 11.9], ry: 1.7, expr: 'laugh', pose: 'gasp', t},
    ];
  }

  if (sh === 'bo_tongue') {
    const shootDemo: ActKey[] = [
      {t: 0.0, armR: [1.55, 0.1, 0.1], chest: [0.12, -0.25, 0], head: [0, -0.2, 0], expr: 'wow'},
      {t: 1.2, armR: [1.65, 0.05, 0.05], chest: [-0.08, -0.2, 0], expr: 'smile'},
      {t: 2.5, armR: [0.6, 0.3, 0.9], armL: [0.5, 0.3, 0.9], head: [0.12, 0.15, 0.1], expr: 'worried'},
    ];
    return [
      {who: 'bo', p: [-2.6, 0, 11.4], ry: Math.PI / 2, expr: 'wow', talk: talk * 0.45, act: shootDemo, actT: shT, t},
      {who: 'ben', p: [0.8, 0, 11.8], ry: -Math.PI / 2, expr: 'laugh', pose: 'point', t},
    ];
  }

  if (sh === 'tease_1' || sh === 'tease_2') {
    const binMock: ActKey[] = [
      {t: 0.0, armR: [1.45, 0.1, 0.1], armL: [-0.2, 0.5, 1.1], chest: [0.18, 0, 0], expr: 'laugh'},
      {t: 1.0, armR: [1.55, 0.15, 0.2], chest: [0.35, 0.1, 0.1], yOff: -0.1, expr: 'laugh'},
      {t: 2.2, armR: [1.35, 0.05, 0.1], chest: [0.15, -0.1, 0], yOff: 0.0, expr: 'grin'},
    ];
    const boHurt: ActKey[] = [
      {t: 0.0, head: [0.3, 0, 0], chest: [0.22, 0, 0], armL: [0.4, -0.1, 0.9], armR: [0.4, -0.1, 0.9], expr: 'sad'},
      {t: 1.4, head: [0.36, -0.15, 0.08], chest: [0.26, 0, 0], armR: [1.2, -0.1, 1.5], expr: 'sad'},
    ];
    return [
      {who: 'ben', p: [-1.1, 0, 11.3], ry: -1.45, expr: 'laugh', talk: sh === 'tease_2' ? talk : 0, act: binMock, actT: shT, t},
      {who: 'milo', p: [-0.2, 0, 12.1], ry: -1.6, expr: 'laugh', pose: 'hips', t},
      {who: 'lily', p: [-0.5, 0, 10.6], ry: -1.2, expr: 'grin', t},
      {who: 'bo', p: [-3.1, 0, 11.4], ry: 1.45, expr: 'sad', act: boHurt, actT: shT, t},
    ];
  }

  if (sh === 'walk_1' || sh === 'walk_2') {
    const k = sh === 'walk_1' ? clamp01(shT / 2.0) : clamp01(shT / 2.9);
    const bx = sh === 'walk_1' ? -3.4 - k * 3.5 : -17.5 - k * 4.8;
    return [
      {who: 'bo', p: [bx, 0, 10.6], ry: -Math.PI / 2, walk: shT * 3.0, stride: 0.75, expr: 'sad', look: 0, t},
      ...(sh === 'walk_1' ? [
        {who: 'ben' as const, p: [-1.1, 0, 11.4] as [number, number, number], ry: -1.5, expr: 'laugh' as const, pose: 'point' as const, t},
        {who: 'milo' as const, p: [-0.2, 0, 12.0] as [number, number, number], ry: -1.6, expr: 'laugh' as const, t},
      ] : []),
    ];
  }

  // =========================================================================
  // ACT 4: EVENING GUARD BOOTH WITH GRANDPA (Warm Lantern & Planted Line!)
  // =========================================================================
  if (sh.startsWith('gramp_') || sh.startsWith('doubt_')) {
    const boBooth: ActKey[] =
      sh === 'gramp_1' ? [
        {t: 0.0, chest: [0.22, 0, 0], head: [0.3, 0, 0], armL: [0.6, 0.1, 1.1], armR: [0.6, 0.1, 1.1], expr: 'sad'},
        {t: 1.5, chest: [0.1, 0.15, 0], head: [0.0, 0.3, 0], expr: 'worried'},
      ] : sh === 'gramp_2' ? [
        {t: 0.0, head: [0.15, 0.25, 0], expr: 'sad'},
        {t: 1.1, head: [-0.12, 0.35, 0.08], expr: 'smile'},
      ] : sh === 'doubt_1' ? [
        {t: 0.0, head: [0.0, 0.15, 0], expr: 'smile'},
        {t: 0.6, head: [0.26, 0.15, 0], expr: 'smile'},
        {t: 1.2, head: [-0.04, 0.15, 0], expr: 'smile'},
        {t: 1.7, head: [0.24, 0.15, 0], expr: 'smile'},
      ] : sh === 'doubt_2' ? [
        {t: 0.0, armR: [1.1, 0.1, 1.3], head: [0.05, -0.2, 0.12], expr: 'worried'},
        {t: 2.0, armR: [0.95, 0.15, 1.4], head: [-0.1, -0.35, -0.08], expr: 'worried'},
        {t: 3.8, armL: [0.6, 0.4, 0.8], armR: [0.6, 0.4, 0.8], head: [0.1, -0.25, 0.1], expr: 'sad'},
      ] : [
        {t: 0.0, head: [-0.08, 0.3, 0], expr: 'worried'},
        {t: 2.0, head: [-0.12, 0.32, 0.06], expr: 'smile'},
      ];

    const grampAct: ActKey[] =
      sh === 'gramp_2' ? [
        {t: 0.0, armL: [1.25, 0.25, 0.5], chest: [0.15, -0.2, 0], expr: 'smile'},
        {t: 0.8, armL: [1.45, 0.15, 0.4], chest: [0.2, -0.25, 0.08], expr: 'smile'}, // Patting Bo's frog hat!
        {t: 1.5, armL: [1.3, 0.2, 0.5], expr: 'smile'},
      ] : (sh === 'gramp_3' || sh === 'gramp_4') ? [
        {t: 0.0, armR: [0.85, 0.25, 0.7], armL: [0.5, 0.2, 0.8], head: [0.05, -0.25, 0], expr: 'smile'},
        {t: 1.6, armR: [1.35, 0.3, 0.3], armL: [0.9, 0.25, 0.6], head: [-0.08, -0.3, 0.06], expr: 'smile'},
        {t: 3.2, armR: [1.0, 0.2, 0.6], armL: [0.7, 0.2, 0.7], expr: 'smile'},
      ] : [
        {t: 0.0, armL: [0.7, 0.1, 0.9], armR: [0.7, 0.1, 0.9], expr: 'smile'},
        {t: 1.4, armL: [0.9, 0.2, 0.7], armR: [0.6, 0.2, 0.8], expr: 'smile'},
      ];

    return [
      {who: 'bo', p: [-23.0, 0, 9.2], ry: 0.35, expr: sh.startsWith('doubt_') ? 'worried' : 'smile', talk: sh.startsWith('doubt_') ? talk * 0.6 : 0, act: boBooth, actT: shT, t},
      {who: 'grandpa', p: [-21.8, 0, 9.2], ry: -0.45, expr: 'smile', talk: (sh === 'gramp_3' || sh === 'gramp_4') ? talk : 0, act: grampAct, actT: shT, t},
    ];
  }

  // =========================================================================
  // ACT 5: BLOOD MOON, MONSTER GATE EXPLOSION, BLACKOUT & S/A POWERS FAIL!
  // =========================================================================
  if (sh === 'moon_1' || sh === 'moon_siren' || sh === 'gate_boom') {
    const coverEars: ActKey[] = sh === 'gate_boom' ? [
      {t: 0.0, yOff: -0.25, chest: [0.45, 0, 0], armL: [1.7, 0.2, 1.4], armR: [1.7, 0.2, 1.4], expr: 'scared'},
      {t: 1.5, yOff: -0.1, chest: [0.22, 0, 0], armL: [1.1, 0.3, 0.9], armR: [1.1, 0.3, 0.9], head: [-0.25, 0, 0], expr: 'scared'},
    ] : [
      {t: 0.0, head: [-0.45, 0, 0], armL: [1.4, 0.1, 1.6], armR: [1.4, 0.1, 1.6], expr: 'scared'},
      {t: 1.2, head: [-0.35, -0.35, 0], armL: [1.1, 0.3, 1.2], armR: [1.1, 0.3, 1.2], expr: 'scared'},
    ];
    return [
      {who: 'bo', p: [-22.4, 0, 10.2], ry: -1.3, expr: 'scared', act: coverEars, actT: shT, t},
    ];
  }

  if (sh === 'mon_1' || sh === 'mon_2') {
    const chaseBack: ActKey[] = [
      {t: 0.0, armL: [1.1, 0.4, 0.8], armR: [1.1, 0.4, 0.8], chest: [-0.15, 0, 0], expr: 'scared'},
      {t: 1.5, armR: [1.5, 0.2, 0.2], chest: [0.15, 0, 0], expr: 'scared'},
    ];
    return [
      {who: 'bo', p: [-21.5 + clamp01(shT / 4) * 5.0, 0, 10.6], ry: Math.PI / 2, walk: shT * 7, stride: 1.4, run: 1, expr: 'scared', act: sh === 'mon_1' ? chaseBack : undefined, actT: shT, t},
    ];
  }

  if (sh === 'steal_1' || sh === 'steal_dark') {
    return [
      {who: 'ben', p: [0.4, 0, 11.4], ry: 1.2, expr: 'scared', pose: 'gasp', t},
      {who: 'lily', p: [4.2, 0, 11.2], ry: -1.1, expr: 'scared', pose: 'cower', t},
      {who: 'milo', p: [1.5, 0, 10.2], ry: 0.3, expr: 'scared', pose: 'gasp', t},
      {who: 'bo', p: [-1.8, 0, 11.2], ry: 1.3, expr: 'scared', pose: 'gasp', t},
    ];
  }

  if (sh === 'bin_fail_1' || sh === 'bin_fail_2') {
    if (sh === 'bin_fail_1') {
      const k = clamp01(shT / 1.8);
      return [
        {who: 'ben', p: [-1.5 + k * 6.0, 0, 13.6], ry: Math.PI / 2, walk: shT * 18, stride: 1.9, run: 1, expr: 'angry', t},
        {who: 'bo', p: [0.5, 0, 11.0], ry: 0.8, expr: 'worried', t},
      ];
    }
    // Bin crashes into lamp post at x=8.6 and tumbles backward on his back!
    const crashLamp: ActKey[] = [
      {t: 0.0, chest: [0.35, 0, 0], armR: [1.6, 0.1, 0.1], expr: 'angry'},
      {t: 0.7, yOff: 0.15, chest: [-0.55, 0, 0.25], armL: [1.8, 0.7, 0.4], armR: [1.8, 0.7, 0.4], legL: [0.8, 0.3], expr: 'scared'},
      {t: 1.4, yOff: -0.45, hips: [-0.95, 0, 0.2], chest: [-0.35, 0, 0], legL: [0.95, 0.6], legR: [0.7, 0.8], armL: [0.4, 0.8, 0.5], armR: [0.4, 0.8, 0.5], expr: 'sad'},
      {t: 3.4, yOff: -0.45, hips: [-0.95, 0, 0.2], head: [0.2, 0.2, 0.3], expr: 'sad'},
    ];
    return [
      {who: 'ben', p: [8.1, 0, 15.8], ry: Math.PI / 2, expr: 'scared', act: crashLamp, actT: shT, t},
      {who: 'bo', p: [4.2, 0, 14.5], ry: 1.1, expr: 'scared', pose: 'gasp', t},
    ];
  }

  if (sh === 'na_fail_1' || sh === 'na_fail_2') {
    const naBlast: ActKey[] = [
      {t: 0.0, armL: [1.5, 0.4, 0.2], armR: [1.5, 0.4, 0.2], chest: [0.15, 0, 0], expr: 'angry'},
      {t: 1.2, armL: [1.7, 0.5, 0.1], armR: [1.7, 0.5, 0.1], head: [-0.45, 0, 0], expr: 'scared'},
      {t: 2.5, armL: [0.8, 0.3, 1.1], armR: [0.8, 0.3, 1.1], head: [-0.55, 0, 0], expr: 'scared'},
    ];
    return [
      {who: 'lily', p: [4.2, 0, 14.8], ry: 0.2, expr: 'angry', act: naBlast, actT: shT, t},
      {who: 'bo', p: [2.2, 0, 14.6], ry: 0.45, expr: 'scared', pose: 'gasp', t},
    ];
  }

  if (sh === 'ti_fail_1') {
    const giantSmash: ActKey[] = [
      {t: 0.0, armL: [2.7, 0.3, 0.2], armR: [2.7, 0.3, 0.2], chest: [-0.2, 0, 0], expr: 'angry'},
      {t: 0.8, armL: [0.7, 0.2, 0.4], armR: [0.7, 0.2, 0.4], chest: [0.55, 0, 0], yOff: -0.18, expr: 'angry'},
      {t: 2.2, armL: [0.4, 0.4, 0.7], armR: [0.4, 0.4, 0.7], chest: [0.15, 0, 0], head: [-0.5, 0, 0], expr: 'scared'},
    ];
    return [
      {who: 'milo', p: [5.4, 0, 16.5], ry: 0.05, expr: 'angry', act: giantSmash, actT: shT, t},
      {who: 'bo', p: [2.0, 0, 16.0], ry: 0.7, expr: 'scared', t},
    ];
  }

  if (sh === 'mon_roof' || sh === 'panic_all') {
    const panicKids: ActKey[] = [
      {t: 0.0, armL: [1.6, 0.4, 1.1], armR: [1.6, 0.4, 1.1], head: [-0.55, 0, 0], expr: 'scared'},
      {t: 1.2, armL: [1.8, 0.6, 0.9], armR: [1.8, 0.6, 0.9], yOff: 0.1, head: [-0.55, 0.15, 0], expr: 'scared'},
      {t: 2.4, armL: [1.5, 0.3, 1.3], armR: [1.5, 0.3, 1.3], yOff: -0.08, head: [-0.55, -0.15, 0], expr: 'scared'},
    ];
    return [
      {who: 'ben', p: [3.2, 0, 16.6], ry: 0.35, expr: 'scared', act: panicKids, actT: shT, t},
      {who: 'lily', p: [4.8, 0, 16.4], ry: 0.15, expr: 'scared', pose: 'cower', t},
      {who: 'milo', p: [6.4, 0, 16.5], ry: -0.15, expr: 'scared', pose: 'gasp', t},
      {who: 'bo', p: [2.2, 0, 16.8], ry: 0.45, expr: 'worried', head: undefined, t},
    ];
  }

  // =========================================================================
  // ACT 6: HERO CLIMAX — FROG JUMP, 3M PINK TONGUE SNAP, FLOUR REVEAL, GOLD S!
  // =========================================================================
  if (sh === 'recall_1' || sh === 'aim_1') {
    const lockEyes: ActKey[] = sh === 'aim_1' ? [
      {t: 0.0, head: [-0.45, 0, 0], chest: [0.15, 0, 0], armL: [-0.2, 0.3, 0.7], armR: [-0.2, 0.3, 0.7], expr: 'neutral'},
      {t: 2.2, yOff: -0.35, chest: [0.48, 0, 0], legL: [0.75, 1.25], legR: [0.75, 1.25], armL: [-0.4, 0.45, 0.9], armR: [-0.4, 0.45, 0.9], head: [-0.55, 0, 0], expr: 'angry'},
      {t: 4.5, yOff: -0.38, chest: [0.52, 0, 0], legL: [0.8, 1.3], legR: [0.8, 1.3], head: [-0.55, 0, 0], expr: 'angry'},
    ] : [
      {t: 0.0, head: [0.1, 0, 0], armR: [1.3, 0.1, 1.4], expr: 'worried'},
      {t: 1.6, head: [-0.35, 0, 0], armR: [0.4, 0.2, 0.6], expr: 'wow'},
    ];
    return [
      {who: 'bo', p: [2.4, 0, 17.2], ry: 0.55, expr: 'wow', talk: talk * 0.55, act: lockEyes, actT: shT, t},
      {who: 'ben', p: [4.2, 0, 16.2], ry: 0.25, expr: 'scared', pose: 'gasp', t},
    ];
  }

  if (sh === 'jump_hero') {
    // Bo launches in a massive heroic frog leap up onto the bakery overhang!
    const k = clamp01(shT / 2.2);
    const arcY = Math.sin(k * Math.PI) * 1.45 + k * 2.55;
    const bx = 2.4 + k * 0.85;
    const bz = 17.2 + k * 2.3;
    const leapAct: ActKey[] = [
      {t: 0.0, chest: [0.4, 0, 0], armL: [2.3, 0.45, 0.2], armR: [2.3, 0.45, 0.2], legL: [-0.4, 0.8], legR: [-0.4, 0.8], expr: 'angry'},
      {t: 1.5, chest: [-0.15, 0, 0], armL: [1.9, 0.5, 0.3], armR: [2.1, 0.3, 0.2], legL: [0.5, 0.9], legR: [0.5, 0.9], expr: 'wow'},
      {t: 2.4, chest: [0.25, 0, 0], armL: [0.6, 0.4, 0.8], armR: [1.5, 0.1, 0.1], legL: [0.4, 0.7], legR: [0.4, 0.7], expr: 'angry'},
    ];
    return [
      {who: 'bo', p: [bx, arcY, bz], ry: 0.62, expr: 'angry', act: leapAct, actT: shT, t},
      {who: 'ben', p: [4.2, 0, 16.0], ry: 0.2, expr: 'wow', pose: 'gasp', t},
      {who: 'lily', p: [5.4, 0, 16.1], ry: -0.1, expr: 'wow', pose: 'gasp', t},
    ];
  }

  if (sh.startsWith('snap_') || sh.startsWith('flour_')) {
    const snapPull: ActKey[] =
      sh === 'snap_3' || sh.startsWith('flour_') ? [
        {t: 0.0, armR: [1.9, 0.1, 0.1], chest: [0.15, 0, 0], expr: 'angry'},
        {t: 0.7, armR: [0.75, 0.35, 1.35], armL: [0.9, 0.4, 1.1], chest: [-0.32, 0.2, 0], expr: 'grin'}, // YANKING hard!
        {t: 2.0, armR: [1.3, 0.25, 0.9], chest: [-0.12, 0, 0], expr: 'smile'},
      ] : [
        {t: 0.0, armR: [2.0, 0.1, 0.05], armL: [-0.3, 0.4, 0.8], chest: [0.18, -0.15, 0], head: [-0.38, 0, 0], expr: 'angry'},
        {t: 1.5, armR: [2.05, 0.08, 0.05], chest: [0.12, -0.1, 0], head: [-0.4, 0, 0], expr: 'angry'},
      ];
    return [
      {who: 'bo', p: [3.25, 2.55, 19.5], ry: 0.68, expr: 'angry', act: snapPull, actT: shT, t},
      {who: 'ben', p: [4.2, 0, 16.0], ry: 0.2, expr: 'wow', pose: 'gasp', t},
    ];
  }

  if (sh === 'reveal_1' || sh === 'reveal_2') {
    const boLand: ActKey[] = [
      {t: 0.0, armR: [1.7, 0.25, 0.3], armL: [0.8, 0.4, 0.6], yOff: 0.1, expr: 'grin'},
      {t: 1.8, armR: [1.9, 0.35, 0.2], armL: [1.2, 0.5, 0.4], yOff: 0.22, expr: 'laugh'},
    ];
    return [
      {who: 'bo', p: [2.8, sh === 'reveal_1' ? 2.55 : 0, sh === 'reveal_1' ? 19.5 : 17.6], ry: 0.65, expr: 'grin', act: boLand, actT: shT, t},
      {who: 'ben', p: [4.2, 0, 16.0], ry: 0.2, expr: 'wow', pose: 'gasp', t},
      {who: 'lily', p: [5.6, 0, 16.2], ry: -0.1, expr: 'laugh', pose: 'cheer', t},
    ];
  }

  // =========================================================================
  // FINALE: LIGHT RETURNS, FRIENDS CHEER, GRAY F MORPHS TO BLAZING GOLD S!
  // =========================================================================
  const boHero: ActKey[] =
    sh === 'card_evolve_1' ? [
      {t: 0.0, armR: [1.1, 0.2, 0.7], head: [0.1, 0.25, 0], expr: 'wow'},
      {t: 1.6, armR: [1.3, 0.25, 0.6], head: [-0.08, 0.28, 0], expr: 'wow'},
    ] : sh === 'card_evolve_2' ? [
      {t: 0.0, armR: [1.85, 0.35, 0.2], armL: [1.85, 0.35, 0.2], yOff: 0.28, expr: 'laugh'},
      {t: 1.6, armR: [2.1, 0.45, 0.15], armL: [2.1, 0.45, 0.15], yOff: 0.05, expr: 'grin'},
      {t: 3.0, armR: [1.95, 0.4, 0.2], armL: [1.95, 0.4, 0.2], yOff: 0.24, expr: 'laugh'},
    ] : [
      {t: 0.0, armR: [1.6, 0.35, 0.3], armL: [1.5, 0.35, 0.4], yOff: 0.18, expr: 'laugh'},
      {t: 1.4, armR: [1.9, 0.45, 0.2], armL: [1.8, 0.45, 0.3], yOff: 0.0, expr: 'smile'},
      {t: 2.8, armR: [1.7, 0.4, 0.3], armL: [1.7, 0.4, 0.3], yOff: 0.22, expr: 'laugh'},
    ];

  const binShyThumbs: ActKey[] = [
    {t: 0.0, armR: [1.85, 0.3, 1.55], head: [0.15, -0.2, 0.15], expr: 'smile'}, // Scratching head sheepishly!
    {t: 1.8, armR: [1.25, 0.15, 0.55], head: [-0.05, -0.1, 0], expr: 'grin'},   // Giving thumbs up!
    {t: 3.8, armR: [1.8, 0.4, 0.2], armL: [1.8, 0.4, 0.2], yOff: 0.2, expr: 'laugh'},
  ];

  return [
    {who: 'bo', p: [2.4, 0, 10.6], ry: Math.PI, expr: 'laugh', talk: talk * 0.65, act: boHero, actT: shT, t},
    {who: 'ben', p: [1.1, 0, 10.9], ry: Math.PI - 0.35, expr: 'smile', act: binShyThumbs, actT: shT, t},
    {who: 'lily', p: [3.7, 0, 10.9], ry: Math.PI + 0.35, expr: 'laugh', pose: 'cheer', t},
    {who: 'milo', p: [4.6, 0, 11.4], ry: Math.PI + 0.45, expr: 'laugh', pose: 'cheer', t},
    {who: 'grandpa', p: [0.1, 0, 11.5], ry: Math.PI - 0.45, expr: 'smile', wave: 1, waveT: t, t},
  ];
};
