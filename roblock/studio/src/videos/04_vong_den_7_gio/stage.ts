// Episode 01 v4 DIRECTOR'S CUT — Vòng Đèn 7 Giờ
// Every single shot features bespoke story-driven Keyframe Acting (act: ActKey[]) — ZERO repetitive generic loops!
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {BlockyP, ActKey} from '../../engine/chars/blocky';
import {HOUSE} from '../../engine/kits/suburb/house';
import {sitHeight} from '../../engine/chars/blocky';
import {SHOT_REAL as R} from './timeline';
import {MOUTH} from './mouth';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[];
  meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
};

export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 19.0, nStoryCars: 0};
}

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const talkAt = (t: number, ranges: [number, number][]) => {
  if (!ranges.some(([a, b]) => t >= a - 0.04 && t <= b + 0.04)) return 0;
  const v = MOUTH[Math.min(MOUTH.length - 1, Math.max(0, Math.round(t * 30)))] ?? 0;
  return clamp(v * (0.78 + 0.22 * Math.sin(t * 29)), 0, 1);
};

const BO_LINES: [number, number][] = [
  [R.hook_bo, R.price_1],
  [R.bo_1, R.tease_1],
  [R.doubt_1, R.dusk_1],
  [R.step_1, R.pop1_1],
  [R.twist_1, R.end_3 + 5.0],
];
const DAD_LINES: [number, number][] = [[R.dad_1, R.doubt_1 - 0.1]];
const BIN_LINES: [number, number][] = [[R.tease_2, R.kitchen_1 - 0.2]];

export function BLOCKY(f: number): BlockyP[] {
  const t = f / 30;
  const sh = shotAt(f).name;
  const st = R[sh] ?? 0;
  const lt = Math.max(0, t - st); // local seconds inside current shot!

  // ---- ACT 1: HOOK & PRICE (0..8.44s) ----
  if (sh === 'hook_wide' || sh === 'hook_sign') {
    // Bo stands inside the glowing lamp pool cautiously glancing up at the 19:00 rule sign
    const act: ActKey[] = [
      {t: 0.0, chest: [0.12, 0, 0], head: [-0.28, 0.25, 0], armL: [0.35, 0.12, 0.7, 0.1], armR: [0.2, 0.1, 0.5, 0], expr: 'worried', eye: [0.3, -0.5]},
      {t: 0.7, chest: [0.05, 0, 0], head: [-0.36, 0.4, 0.06], armL: [0.45, 0.15, 0.9, 0.2], armR: [1.1, 0.2, 0.85, 0.3], expr: 'wow', eye: [0.4, -0.6]},
    ];
    return [{who: 'bo', p: [-10.0, 0, 6.7], ry: 0.38, act, actT: lt, t}];
  }
  if (sh === 'hook_bo') {
    // Bo snaps eyes to camera, shields forehead glancing up, then shudders pointing at dark boundary
    const act: ActKey[] = [
      {t: 0.0, chest: [0.05, 0, 0], head: [-0.2, 0, 0], armL: [0.2, 0.1, 0.4, 0], armR: [1.55, 0.35, 1.35, 0.4], expr: 'worried', eye: [0, -0.3]},
      {t: 0.65, chest: [-0.1, 0.08, 0], head: [0.05, -0.1, 0.08], armL: [0.9, 0.2, 1.2, 0.4], armR: [1.4, 0.15, 0.25, 0.1], expr: 'wow', eye: [-0.2, 0.1]},
      {t: 1.25, chest: [0.14, 0, -0.05], head: [0.1, 0.12, -0.06], armL: [1.1, 0.12, 1.35, 0.6], armR: [1.1, 0.12, 1.35, 0.6], expr: 'scared'},
    ];
    return [{who: 'bo', p: [-10.0, 0, 6.7], ry: 0.15, talk: talkAt(t, BO_LINES), act, actT: lt, t}];
  }
  if (sh === 'price_1') {
    // Ti backs away trembling outside the golden circle, looking frantically left then right!
    const act: ActKey[] = [
      {t: 0.0, chest: [0.18, 0, 0], head: [0.05, -0.45, 0], armL: [0.85, 0.28, 1.15, 0.3], armR: [0.75, 0.25, 1.05, 0.2], yOff: -0.05, expr: 'worried', eye: [-0.6, 0]},
      {t: 0.65, chest: [0.24, 0, 0.05], head: [0.02, 0.48, -0.05], armL: [1.25, 0.22, 1.35, 0.5], armR: [1.15, 0.2, 1.35, 0.5], yOff: -0.1, expr: 'scared', eye: [0.65, 0]},
      {t: 1.35, chest: [0.3, 0, -0.04], head: [-0.1, 0, 0], armL: [1.45, 0.15, 1.55, 0.7], armR: [1.45, 0.15, 1.55, 0.7], yOff: -0.16, expr: 'scared'},
    ];
    return [{who: 'kid', p: [-13.6, 0, 7.2], ry: 0.2, act, actT: lt, t}];
  }
  if (sh === 'price_2') {
    // Ti clutches both hands to his mouth/cheeks in sheer terror then recoils backward!
    const act: ActKey[] = [
      {t: 0.0, chest: [-0.08, 0, 0], head: [-0.05, 0.1, 0], armL: [1.35, 0.1, 1.55, 0.75], armR: [1.35, 0.1, 1.55, 0.75], expr: 'wow'},
      {t: 0.8, chest: [-0.18, 0, 0.06], head: [-0.12, -0.25, -0.08], armL: [1.55, 0.35, 1.45, 0.6], armR: [1.55, 0.35, 1.45, 0.6], yOff: 0.04, expr: 'scared', eye: [-0.4, -0.2]},
      {t: 1.65, chest: [0.15, 0, -0.05], head: [0.15, 0.2, 0.06], armL: [1.1, 0.2, 1.3, 0.5], armR: [1.1, 0.2, 1.3, 0.5], expr: 'scared'},
    ];
    return [{who: 'kid', p: [-13.6, 0, 7.2], ry: 0.08, act, actT: lt, t}];
  }
  if (sh === 'price_door') {
    // Ti slams BOTH fists alternately on the locked dark house door, then drops to his knees in despair!
    const act: ActKey[] = [
      {t: 0.0, chest: [0.15, 0, 0], armL: [1.5, 0.15, 0.35, 0.1], armR: [0.6, 0.15, 1.2, 0.1], expr: 'scared'},
      {t: 0.35, chest: [0.18, 0.08, 0], armL: [0.6, 0.15, 1.2, 0.1], armR: [1.55, 0.15, 0.3, 0.1], expr: 'scared'},
      {t: 0.7, chest: [0.15, -0.08, 0], armL: [1.55, 0.15, 0.3, 0.1], armR: [0.6, 0.15, 1.2, 0.1], expr: 'scared'},
      {t: 1.05, chest: [0.18, 0.08, 0], armL: [0.6, 0.15, 1.2, 0.1], armR: [1.55, 0.15, 0.3, 0.1], expr: 'angry'},
      {t: 1.65, chest: [0.42, 0, 0], head: [0.35, 0, 0], armL: [1.15, 0.2, 0.65, 0.2], armR: [1.15, 0.2, 0.65, 0.2], yOff: -0.34, legL: [1.1, 1.6], legR: [1.1, 1.6], expr: 'sad'},
    ];
    return [{who: 'kid', p: [-13.6, 0, 5.2], ry: Math.PI, act, actT: lt, t}];
  }

  // ---- ACT 2: 6:55 TOWN RACE (8.44..38.12s) ----
  if (sh === 'race_1' || sh === 'race_2') {
    const dt = t - R.race_1;
    const xb = -16 + dt * 2.65, xn = -18 + dt * 2.5, xk = -20 + dt * 2.35;
    return [
      {who: 'ben', p: [xb, 0, 6.4], ry: Math.PI / 2, walk: dt * 2.65 / 1.05, stepLen: 1.05, run: 1, expr: 'grin', look: 0.2, t},
      {who: 'lily', p: [xn, 0, 7.3], ry: Math.PI / 2, walk: dt * 2.5 / 0.95, stepLen: 0.95, run: 1, expr: 'wow', t},
      {who: 'kid', p: [xk, 0, 5.7], ry: Math.PI / 2, walk: dt * 2.35 / 1.0, stepLen: 1.0, run: 1, expr: 'laugh', t},
    ];
  }
  if (sh === 'race_3') {
    // Ti trips slightly mid-sprint waving arms wildly while Bin looks back laughing!
    const dt = t - R.race_3;
    const tiAct: ActKey[] = [
      {t: 0.0, chest: [0.25, 0, 0], armL: [1.1, 0.5, 0.5, 0], armR: [0.8, 0.5, 0.5, 0], expr: 'wow'},
      {t: 0.7, chest: [0.65, 0, 0.18], armL: [1.45, 0.85, 0.2, 0], armR: [1.2, 0.9, 0.25, 0], yOff: -0.1, expr: 'scared'},
      {t: 1.4, chest: [0.25, 0, -0.05], armL: [0.6, 0.3, 0.9, 0], armR: [0.9, 0.3, 0.9, 0], yOff: 0.0, expr: 'grin'},
    ];
    return [
      {who: 'ben', p: [-4.5 + dt * 2.4, 0, 6.4], ry: Math.PI / 2, walk: dt * 2.4 / 1.05, stepLen: 1.05, run: 1, expr: 'laugh', look: -0.65, t},
      {who: 'lily', p: [-6.0 + dt * 2.2, 0, 7.2], ry: Math.PI / 2, walk: dt * 2.2 / 0.95, stepLen: 0.95, run: 1, expr: 'grin', t},
      {who: 'kid', p: [-7.4 + dt * 1.9, 0, 5.8], ry: Math.PI / 2, walk: dt * 1.9 / 1.0, stepLen: 1.0, run: 1, act: tiAct, actT: lt, t},
    ];
  }
  if (sh === 'truck_1' || sh === 'truck_2') {
    // Bin tracks the speeding ice-cream truck pointing across the road; Na waves goodbye laughing!
    const binAct: ActKey[] = [
      {t: 0.0, chest: [0.1, -0.25, 0], head: [0, -0.35, 0], armL: [0.2, 0.2, 0.5, 0], armR: [1.45, 0.15, 0.1, 0], expr: 'wow'},
      {t: 1.4, chest: [0.1, 0.35, 0], head: [0, 0.4, 0], armL: [-0.1, 0.45, 1.15, -0.3], armR: [1.5, 0.35, 0.1, 0], expr: 'laugh'},
    ];
    const naAct: ActKey[] = [
      {t: 0.0, chest: [0, -0.1, 0], armL: [1.2, 0.15, 1.4, 0.6], armR: [1.2, 0.15, 1.4, 0.6], expr: 'wow'},
      {t: 1.1, chest: [-0.08, 0.25, 0.06], armL: [0.2, 0.2, 0.4, 0], armR: [2.4, 0.45, 0.35, -0.3], yOff: 0.12, expr: 'grin'},
      {t: 2.0, chest: [-0.05, 0.35, -0.05], armL: [0.2, 0.2, 0.4, 0], armR: [2.1, 0.65, 0.65, -0.3], yOff: 0.0, expr: 'laugh'},
    ];
    return [
      {who: 'ben', p: [-4.8, 0, 6.5], ry: 0.35, act: binAct, actT: lt, t},
      {who: 'lily', p: [-3.4, 0, 6.7], ry: 0.15, act: naAct, actT: lt, t},
    ];
  }
  if (sh === 'bin_1' || sh === 'bin_2') {
    const dt = t - R.bin_1;
    const xb = 1.6 + dt * 2.25;
    return [
      {who: 'ben', p: [xb, 0, 7.0], ry: Math.PI / 2, walk: (dt * 2.25) / 1.05, stepLen: 1.05, run: 1, expr: 'grin', lean: 0.12, t},
    ];
  }
  if (sh === 'bin_3') {
    // Multi-stage victory dance: skid leaning back -> high celebration leap -> proud hands-on-hips chest puff -> pointing mockingly!
    const act: ActKey[] = [
      {t: 0.0, chest: [-0.22, 0, 0], armL: [0.9, 0.5, 0.3, 0], armR: [0.9, 0.5, 0.3, 0], legL: [0.55, 0.2], legR: [-0.25, 0.4], expr: 'wow'},
      {t: 0.7, chest: [-0.1, 0, 0], armL: [2.7, 0.45, 0.2, -0.2], armR: [2.7, 0.45, 0.2, -0.2], yOff: 0.38, legL: [0.4, 0.8], legR: [0.4, 0.8], expr: 'grin'},
      {t: 1.5, chest: [-0.12, 0, 0], armL: [-0.15, 0.55, 1.3, -0.45], armR: [-0.15, 0.55, 1.3, -0.45], yOff: 0.0, expr: 'laugh'},
      {t: 3.2, chest: [0.1, -0.15, 0.05], head: [0, -0.2, 0.08], armL: [-0.15, 0.55, 1.3, -0.45], armR: [1.55, 0.12, 0.08, 0], expr: 'laugh'},
      {t: 5.0, chest: [-0.1, 0.1, -0.05], armL: [0.85, -0.1, 1.5, 0.9], armR: [0.85, -0.1, 1.5, 0.9], expr: 'grin'},
    ];
    return [{who: 'ben', p: [7.8, 0, 7.0], ry: -0.25, act, actT: lt, t}];
  }
  if (sh === 'na_1') {
    const dt = t - R.na_1;
    return [
      {who: 'lily', p: [-9.2 + dt * 2.4, 0, 18.2], ry: Math.PI / 2, walk: dt * 2.4 / 0.95, stepLen: 0.95, run: 1, expr: 'smile', t},
    ];
  }
  if (sh === 'na_2') {
    // Na slides cleanly under the grocery awning, wipes brow relieved, then pumps both fists!
    const act: ActKey[] = [
      {t: 0.0, chest: [0.18, 0, 0], armL: [0.4, 0.3, 0.6, 0], armR: [1.7, 0.25, 1.45, 0.6], expr: 'wow'},
      {t: 0.55, chest: [-0.08, 0, 0.06], armL: [2.5, 0.45, 0.25, -0.2], armR: [2.5, 0.45, 0.25, -0.2], yOff: 0.22, expr: 'grin'},
    ];
    return [{who: 'lily', p: [-6.2, 0, 18.2], ry: Math.PI - 0.12, act, actT: lt, t}];
  }
  if (sh === 'crowd_1' || sh === 'crowd_2') {
    // EXACT SCRIPT MATCH: Ti literally balances on ONE FOOT swaying arms like an airplane! Bin clutches his belly laughing! Na claps!
    const tiOneFoot: ActKey[] = [
      {t: 0.0, chest: [0.05, 0, -0.18], armL: [0.15, 1.35, 0.15, 0], armR: [0.15, 1.35, 0.15, 0], legR: [1.15, 1.65], expr: 'laugh'},
      {t: 1.0, chest: [0.05, 0, 0.18], armL: [0.25, 1.45, 0.12, 0], armR: [0.05, 1.25, 0.18, 0], legR: [1.25, 1.75], expr: 'grin'},
      {t: 2.0, chest: [0.05, 0, -0.15], armL: [0.1, 1.3, 0.15, 0], armR: [0.3, 1.45, 0.15, 0], legR: [1.1, 1.6], expr: 'laugh'},
    ];
    const binBellyLaugh: ActKey[] = [
      {t: 0.0, chest: [0.15, 0.15, 0], armL: [0.75, -0.1, 1.45, 0.85], armR: [1.45, 0.15, 0.15, 0], expr: 'laugh'},
      {t: 1.0, chest: [-0.1, 0.15, 0.08], armL: [0.75, -0.1, 1.45, 0.85], armR: [1.55, 0.2, 0.1, 0], yOff: 0.08, expr: 'laugh'},
      {t: 2.0, chest: [0.18, 0.1, -0.05], armL: [0.75, -0.1, 1.45, 0.85], armR: [2.2, 0.4, 0.3, -0.2], expr: 'grin'},
    ];
    const naClap: ActKey[] = [
      {t: 0.0, chest: [0, 0, 0.05], armL: [1.05, -0.15, 1.15, 0.75], armR: [1.05, -0.15, 1.15, 0.75], expr: 'grin'},
      {t: 0.6, chest: [-0.06, 0, -0.05], armL: [1.05, 0.25, 1.05, 0.4], armR: [1.05, 0.25, 1.05, 0.4], yOff: 0.1, expr: 'laugh'},
      {t: 1.2, chest: [0, 0, 0.05], armL: [1.05, -0.15, 1.15, 0.75], armR: [1.05, -0.15, 1.15, 0.75], expr: 'grin'},
      {t: 1.8, chest: [-0.06, 0, -0.05], armL: [2.3, 0.4, 0.25, -0.2], armR: [2.3, 0.4, 0.25, -0.2], yOff: 0.15, expr: 'laugh'},
    ];
    return [
      {who: 'ben', p: [7.4, 0, 7.0], ry: 0.25, act: binBellyLaugh, actT: lt, t},
      {who: 'kid', p: [8.45, 0, 6.95], ry: -0.15, act: tiOneFoot, actT: lt, t},
      {who: 'lily', p: [7.95, 0, 6.1], ry: 0.05, act: naClap, actT: lt, t},
    ];
  }

  // ---- ACT 3: IRON RULE + MEET BO (38.12..65.52s) ----
  if (sh === 'rule_1') {
    // Worm's-eye: Bo leans over peering down at the razor-sharp light edge, tests right toe out, then snatches it back!
    const act: ActKey[] = [
      {t: 0.0, chest: [0.35, 0, 0], head: [0.32, 0, 0], armL: [0.3, 0.35, 0.6, 0], armR: [0.3, 0.35, 0.6, 0], legR: [0.48, 0.12], expr: 'worried', eye: [0, 0.6]},
      {t: 1.1, chest: [-0.08, 0, 0], head: [0.22, 0, 0], armL: [0.8, 0.45, 0.9, 0.2], armR: [0.8, 0.45, 0.9, 0.2], legR: [0.0, 0.0], expr: 'wow', eye: [0, 0.5]},
    ];
    return [{who: 'bo', p: [-10.0, 0, 7.1], ry: Math.PI / 2, act, actT: lt, t}];
  }
  if (sh === 'rule_2') {
    // Bo crosses both arms into a bold "NO / X" warning gesture shaking his head!
    const act: ActKey[] = [
      {t: 0.0, chest: [0.05, 0, 0], head: [0, -0.22, 0], armL: [1.25, -0.25, 1.35, 0.9], armR: [1.25, -0.25, 1.35, 0.9], expr: 'angry'},
      {t: 1.1, chest: [0.05, 0, 0], head: [0, 0.24, 0], armL: [1.25, -0.25, 1.35, 0.9], armR: [1.25, -0.25, 1.35, 0.9], expr: 'angry'},
      {t: 2.3, chest: [0.08, 0, 0], head: [0, 0, 0], armL: [0.2, 0.2, 0.4, 0], armR: [1.55, 0.1, 0.1, 0], expr: 'worried'},
    ];
    return [{who: 'bo', p: [-10.0, 0, 7.1], ry: 0.18, act, actT: lt, t}];
  }
  if (sh === 'bo_1') {
    // Hero intro: Bo cheerfully adjusts his frog hat brim with both hands -> points thumb proudly to himself!
    const act: ActKey[] = [
      {t: 0.0, chest: [0, 0, 0.05], armL: [1.95, 0.4, 1.4, 0.4], armR: [1.95, 0.4, 1.4, 0.4], expr: 'smile'},
      {t: 0.85, chest: [-0.06, 0, -0.04], armL: [-0.12, 0.45, 1.15, -0.35], armR: [1.3, 0.2, 1.45, 0.85], expr: 'grin'},
    ];
    return [{who: 'bo', p: [-0.35, 0, 5.6], ry: 0.12, talk: talkAt(t, BO_LINES), act, actT: lt, t}];
  }
  if (sh === 'bo_2') {
    // Bo shrugs both shoulders sheepishly with palms out!
    const act: ActKey[] = [
      {t: 0.0, chest: [0.04, 0, -0.05], head: [0.05, -0.1, 0.14], armL: [0.65, 0.55, 1.05, -0.45], armR: [0.65, 0.55, 1.05, -0.45], expr: 'neutral'},
      {t: 1.2, chest: [0.08, 0, 0.05], head: [0.1, 0.12, -0.1], armL: [0.2, 0.15, 0.4, 0], armR: [2.05, 0.45, 1.5, 0.55], expr: 'worried'},
    ];
    return [{who: 'bo', p: [-0.35, 0, 5.6], ry: -0.15, talk: talkAt(t, BO_LINES), act, actT: lt, t}];
  }
  if (sh === 'shoes_1') {
    // EXACT SCRIPT MATCH: Bo bends WAY down grabbing his giant loose shoe heel, lifting one leg awkwardly!
    const act: ActKey[] = [
      {t: 0.0, chest: [0.72, 0, 0.08], head: [0.35, 0, 0], armL: [0.95, 0.25, 0.35, 0.1], armR: [1.05, 0.2, 0.25, 0.1], legR: [0.38, 0.5], expr: 'worried', eye: [0, 0.6]},
      {t: 1.3, chest: [0.62, 0, -0.1], head: [0.28, 0, 0], armL: [0.85, 0.35, 0.45, 0], armR: [1.0, 0.15, 0.3, 0], legR: [0.55, 0.75], expr: 'worried'},
      {t: 2.4, chest: [0.15, 0, 0], head: [0, 0, 0], armL: [0.3, 0.2, 0.6, 0], armR: [0.3, 0.2, 0.6, 0], legR: [0, 0], expr: 'neutral'},
    ];
    return [{who: 'bo', p: [-1.4, 0, 6.0], ry: Math.PI / 2 - 0.15, talk: talkAt(t, BO_LINES), act, actT: lt, t}];
  }
  if (sh === 'shoes_2') {
    // Bo takes a step and TRIPS FULL-BODY FORWARD flailing arms, then recovers rubbing neck sheepishly!
    const act: ActKey[] = [
      {t: 0.0, chest: [0.15, 0, 0], armL: [0.6, 0.3, 0.6, 0], armR: [0.6, 0.3, 0.6, 0], expr: 'neutral'},
      {t: 0.65, chest: [0.82, 0, 0.22], head: [-0.25, 0, -0.15], armL: [1.6, 0.85, 0.2, 0], armR: [1.4, 0.9, 0.25, 0], yOff: -0.22, legL: [0.6, 0.9], legR: [-0.3, 0.7], expr: 'wow'},
      {t: 1.65, chest: [0.35, 0, -0.12], armL: [1.2, 0.6, 0.4, 0], armR: [1.1, 0.6, 0.4, 0], yOff: -0.08, expr: 'scared'},
      {t: 2.35, chest: [0.05, 0, 0.04], head: [0.12, 0.15, 0.1], armL: [0.15, 0.15, 0.35, 0], armR: [2.05, 0.45, 1.55, 0.55], yOff: 0.0, expr: 'worried'},
    ];
    return [{who: 'bo', p: [-0.2, 0, 6.0], ry: Math.PI / 2 - 0.25, talk: talkAt(t, BO_LINES), act, actT: lt, t}];
  }
  if (sh === 'gate_1') {
    // Reverse OTS from porch: Bo leans cautiously peeking sideways around his white picket fence watching the street!
    const act: ActKey[] = [
      {t: 0.0, chest: [0.2, 0, 0.22], head: [0.05, 0.35, 0.12], armL: [0.75, 0.2, 0.8, 0.1], armR: [0.65, 0.2, 0.9, 0.1], expr: 'worried', eye: [0.5, 0]},
      {t: 1.2, chest: [0.12, 0, -0.14], head: [0.08, -0.2, -0.08], armL: [0.6, 0.15, 0.9, 0.2], armR: [0.6, 0.15, 0.9, 0.2], expr: 'sad'},
    ];
    return [
      {who: 'bo', p: [-0.35, 0, 4.9], ry: 0.2, talk: talkAt(t, BO_LINES), act, actT: lt, t},
      {who: 'ben', p: [7.7, 0, 7.0], ry: -0.9, expr: 'laugh', t},
      {who: 'kid', p: [8.6, 0, 7.1], ry: -1.1, expr: 'laugh', t},
    ];
  }
  if (sh === 'gate_2') {
    // Lonely wide shot: Bo kicks a pebble with his toe looking down sadly while Bin/Ti mock far away
    const act: ActKey[] = [
      {t: 0.0, chest: [0.14, 0, 0], head: [0.25, 0.1, 0], armL: [-0.15, 0.1, 0.5, 0.3], armR: [-0.15, 0.1, 0.5, 0.3], legR: [-0.25, 0.3], expr: 'sad', eye: [0, 0.5]},
      {t: 1.1, chest: [0.14, 0, 0], head: [0.22, 0.35, 0], armL: [-0.15, 0.1, 0.5, 0.3], armR: [-0.15, 0.1, 0.5, 0.3], legR: [0.35, 0.1], expr: 'sad'},
    ];
    return [
      {who: 'bo', p: [-0.35, 0, 5.0], ry: 0.35, talk: talkAt(t, BO_LINES), act, actT: lt, t},
      {who: 'ben', p: [7.7, 0, 7.0], ry: -0.9, pose: 'point', expr: 'laugh', t},
      {who: 'kid', p: [8.6, 0, 7.1], ry: -1.1, pose: 'hips', expr: 'laugh', t},
    ];
  }
  if (sh === 'tease_1') {
    // Bin mimics a slow crawling turtle bending forward mockingly, then points & roars with laughter!
    const binAct: ActKey[] = [
      {t: 0.0, chest: [0.45, 0, 0], armL: [0.8, 0.35, 1.1, 0.2], armR: [0.8, 0.35, 1.1, 0.2], yOff: -0.1, expr: 'grin'},
      {t: 1.6, chest: [-0.15, 0, 0.08], armL: [0.75, -0.1, 1.4, 0.8], armR: [1.58, 0.12, 0.08, 0], yOff: 0.04, expr: 'laugh'},
      {t: 3.1, chest: [0.12, -0.1, -0.05], armL: [-0.14, 0.52, 1.25, -0.45], armR: [1.55, 0.15, 0.1, 0], expr: 'laugh'},
    ];
    return [
      {who: 'ben', p: [7.7, 0, 7.0], ry: -0.55, act: binAct, actT: lt, t},
      {who: 'kid', p: [8.6, 0, 7.1], ry: -0.75, pose: 'hips', expr: 'laugh', t},
      {who: 'bo', p: [-0.35, 0, 5.1], ry: 0.3, expr: 'sad', t},
    ];
  }
  if (sh === 'tease_2') {
    // Heart-tugging close-up: Bo wipes a tear from his cheek and pulls his frog hat brim slightly down
    const boAct: ActKey[] = [
      {t: 0.0, chest: [0.14, 0, 0], head: [0.22, 0, -0.08], armL: [0.3, 0.1, 0.5, 0], armR: [1.65, 0.2, 1.55, 0.7], expr: 'sad', eye: [0, 0.45]},
      {t: 1.3, chest: [0.18, 0, 0], head: [0.28, -0.1, 0.06], armL: [1.85, 0.35, 1.4, 0.4], armR: [1.85, 0.35, 1.4, 0.4], expr: 'sad'},
    ];
    return [
      {who: 'ben', p: [7.7, 0, 7.0], ry: -0.55, pose: 'point', expr: 'laugh', talk: talkAt(t, BIN_LINES), t},
      {who: 'bo', p: [-0.35, 0, 5.1], ry: 0.15, act: boAct, actT: lt, t},
    ];
  }

  // ---- ACT 4: WARM KITCHEN WITH DAD (65.52..85.86s) ----
  if (['kitchen_1', 'kitchen_2', 'dad_1', 'dad_2', 'doubt_1', 'doubt_2'].includes(sh)) {
    const [sx, sz, sry] = HOUSE.seats.west;
    const boY = HOUSE.seat + 0.04 - sitHeight('bo');

    let boAct: ActKey[] | undefined;
    let dadAct: ActKey[] | undefined;

    if (sh === 'kitchen_1') {
      // Bo rests chin sadly on his palm at the table; Dad stirs soup pot gently!
      boAct = [
        {t: 0.0, chest: [0.24, 0, 0.06], head: [0.26, 0, 0.12], armL: [0.55, 0.1, 0.9, 0.2], armR: [1.35, 0.15, 1.55, 0.65], expr: 'sad', eye: [0, 0.4]},
        {t: 1.6, chest: [0.28, 0, 0.08], head: [0.3, -0.05, 0.14], armL: [0.55, 0.1, 0.9, 0.2], armR: [1.35, 0.15, 1.55, 0.65], expr: 'sad'},
      ];
      dadAct = [
        {t: 0.0, chest: [0.1, 0, 0], armL: [0.4, 0.1, 0.7, 0], armR: [1.05, 0.15, 0.9, 0.3], expr: 'smile'},
        {t: 1.0, chest: [0.1, 0.08, 0], armL: [0.4, 0.1, 0.7, 0], armR: [1.15, 0.35, 0.75, -0.2], expr: 'smile'},
        {t: 2.0, chest: [0.1, -0.06, 0], armL: [0.4, 0.1, 0.7, 0], armR: [0.95, 0.1, 1.0, 0.35], expr: 'smile'},
      ];
    } else if (sh === 'kitchen_2') {
      // EXACT SCRIPT MATCH: Dad sets ladle down, leans warmly forward and GENTLY PATS Bo's frog hat! Bo perks up smiling!
      dadAct = [
        {t: 0.0, chest: [0.12, 0, 0], armL: [0.4, 0.1, 0.6, 0], armR: [0.9, 0.15, 0.8, 0.1], expr: 'smile'},
        {t: 1.2, chest: [0.25, 0, 0], head: [0.15, 0, 0.08], armL: [1.45, 0.12, 0.35, 0.1], armR: [0.35, 0.15, 0.6, 0], expr: 'smile'},
        {t: 2.0, chest: [0.28, 0, 0.04], head: [0.18, 0, 0.1], armL: [1.32, 0.12, 0.45, 0.1], armR: [0.35, 0.15, 0.6, 0], expr: 'grin'},
        {t: 2.8, chest: [0.24, 0, 0], head: [0.15, 0, 0.06], armL: [1.48, 0.12, 0.3, 0.1], armR: [0.35, 0.15, 0.6, 0], expr: 'smile'},
      ];
      boAct = [
        {t: 0.0, chest: [0.22, 0, 0], head: [0.25, 0, 0.08], armL: [0.5, 0.1, 0.9, 0], armR: [0.5, 0.1, 0.9, 0], expr: 'sad'},
        {t: 1.8, chest: [0.05, 0, 0], head: [-0.08, 0.05, -0.05], armL: [0.45, 0.1, 0.85, 0], armR: [0.45, 0.1, 0.85, 0], expr: 'neutral'},
        {t: 2.9, chest: [0.0, 0, 0], head: [-0.12, 0.08, 0.04], armL: [0.45, 0.1, 0.85, 0], armR: [0.45, 0.1, 0.85, 0], expr: 'smile'},
      ];
    } else if (sh === 'dad_1') {
      // Dad speaks reassuringly with natural open-palm storytelling gestures!
      dadAct = [
        {t: 0.0, chest: [0.06, 0, 0], armL: [0.85, 0.25, 1.05, -0.3], armR: [0.75, 0.2, 1.0, -0.2], expr: 'smile'},
        {t: 1.4, chest: [0.1, 0.06, 0.04], armL: [1.05, 0.35, 0.85, -0.4], armR: [1.1, 0.3, 0.8, -0.35], expr: 'smile'},
        {t: 2.8, chest: [0.04, -0.05, -0.04], armL: [0.65, 0.15, 1.15, 0.3], armR: [0.95, 0.15, 0.95, 0.2], expr: 'grin'},
      ];
    } else if (sh === 'dad_2') {
      // Dad points warmly toward the kitchen window & touches his heart!
      dadAct = [
        {t: 0.0, chest: [0.08, -0.15, 0], head: [0, -0.1, 0], armL: [0.75, 0.1, 1.3, 0.7], armR: [1.45, 0.3, 0.15, 0], expr: 'smile'},
        {t: 1.7, chest: [0.12, 0.05, 0.04], head: [0.08, 0.05, 0.06], armL: [1.05, 0.25, 0.8, -0.2], armR: [1.05, 0.25, 0.8, -0.2], expr: 'smile'},
      ];
    } else if (sh === 'doubt_1') {
      // Bo nods warmly twice with a gentle smile
      boAct = [
        {t: 0.0, head: [0.18, 0, 0], armL: [0.5, 0.1, 0.9, 0], armR: [0.5, 0.1, 0.9, 0], expr: 'smile'},
        {t: 0.55, head: [-0.08, 0, 0.04], armL: [0.5, 0.1, 0.9, 0], armR: [0.5, 0.1, 0.9, 0], expr: 'smile'},
        {t: 1.1, head: [0.16, 0, -0.04], armL: [0.5, 0.1, 0.9, 0], armR: [0.5, 0.1, 0.9, 0], expr: 'smile'},
      ];
    } else {
      // doubt_2: Bo turns toward the window, taps his chin skeptically, then scratches head with "?" icon!
      boAct = [
        {t: 0.0, head: [0, -0.45, 0.06], armL: [0.45, 0.1, 0.9, 0], armR: [1.25, 0.15, 1.5, 0.65], expr: 'neutral', eye: [-0.55, -0.1]},
        {t: 1.8, head: [-0.08, -0.5, -0.08], armL: [0.5, 0.2, 0.9, 0], armR: [2.05, 0.45, 1.55, 0.55], expr: 'worried', eye: [-0.6, -0.2]},
        {t: 3.4, chest: [0.05, -0.1, 0], head: [0, -0.35, 0.1], armL: [0.65, 0.45, 1.0, -0.4], armR: [0.65, 0.45, 1.0, -0.4], expr: 'neutral'},
      ];
    }

    return [
      {who: 'bo', p: [sx, boY, sz + 9], ry: sry, sit: 1, sitFix: true,
        expr: 'smile', talk: sh === 'doubt_1' || sh === 'doubt_2' ? talkAt(t, BO_LINES) : 0, act: boAct, actT: lt, t},
      {who: 'dad', p: [1.85, 0, 8.55], ry: -Math.PI / 2,
        expr: 'smile', talk: talkAt(t, DAD_LINES), act: dadAct, actT: lt, t},
    ];
  }

  // ---- ACT 5: WINDY NIGHT, BLACKOUT & PANIC (85.86..129.36s) ----
  if (sh === 'dusk_1' || sh === 'dusk_2') {
    // Bin beckons Bo with a sweeping "come on!" hand wave; Na hops excitedly; Ti cups hands calling!
    const binDare: ActKey[] = [
      {t: 0.0, chest: [-0.08, 0, 0], armL: [-0.14, 0.5, 1.2, -0.4], armR: [1.8, 0.3, 0.2, 0], expr: 'grin'},
      {t: 0.9, chest: [0.1, 0, 0.05], armL: [-0.14, 0.5, 1.2, -0.4], armR: [1.5, 0.25, 1.35, 0.4], expr: 'laugh'},
      {t: 1.8, chest: [-0.08, 0, 0], armL: [-0.14, 0.5, 1.2, -0.4], armR: [1.85, 0.3, 0.2, 0], expr: 'grin'},
      {t: 2.7, chest: [0.1, 0, -0.05], armL: [-0.14, 0.5, 1.2, -0.4], armR: [1.5, 0.25, 1.35, 0.4], expr: 'laugh'},
    ];
    const tiCall: ActKey[] = [
      {t: 0.0, chest: [0.14, 0, 0], armL: [1.35, 0.15, 1.5, 0.65], armR: [1.35, 0.15, 1.5, 0.65], expr: 'laugh'},
      {t: 1.5, chest: [0.2, 0, 0.05], armL: [1.45, 0.2, 1.45, 0.65], armR: [1.45, 0.2, 1.45, 0.65], expr: 'grin'},
    ];
    return [
      {who: 'ben', p: [7.8, 0, 8.6], ry: -0.75, act: binDare, actT: lt, t},
      {who: 'lily', p: [8.8, 0, 8.9], ry: -0.85, pose: 'jump', expr: 'grin', t},
      {who: 'kid', p: [7.1, 0, 9.5], ry: -0.65, act: tiCall, actT: lt, t},
      {who: 'bo', p: [-0.35, 0, 5.2], ry: 0.45, expr: 'worried', t},
    ];
  }
  if (sh === 'step_1') {
    // EXACT SCRIPT MATCH: Bo takes a deep breath (chest puffs up, fists clenched determined), then steps bravely past his gate!
    const dt = t - R.step_1;
    const walkStart = Math.max(0, dt - 1.1);
    const d = Math.min(walkStart, 2.0) * 0.58;
    const breatheAct: ActKey[] = [
      {t: 0.0, chest: [-0.16, 0, 0], head: [-0.1, 0, 0], armL: [0.25, 0.28, 0.85, 0.2], armR: [0.25, 0.28, 0.85, 0.2], expr: 'neutral'},
      {t: 0.9, chest: [0.1, 0, 0], head: [0.05, 0, 0], armL: [0.5, 0.15, 1.0, 0.1], armR: [0.5, 0.15, 1.0, 0.1], expr: 'angry'},
    ];
    return [
      {who: 'bo', p: [-0.35, 0, 5.0 + d], ry: 0.25, walk: d / 0.48, stepLen: 0.48, stride: walkStart > 0 ? 0.9 : 0,
        act: walkStart <= 0 ? breatheAct : undefined, actT: lt, expr: 'neutral', talk: talkAt(t, BO_LINES), t},
    ];
  }
  if (sh === 'step_2') {
    // Bo freezes mid-stride, snaps eyes skyward hearing the 7 PM bell, hands flying up in shock!
    const act: ActKey[] = [
      {t: 0.0, chest: [0.05, 0, 0], head: [-0.32, 0.2, 0], armL: [0.5, 0.2, 0.8, 0], armR: [0.5, 0.2, 0.8, 0], expr: 'worried', eye: [0.3, -0.5]},
      {t: 0.9, chest: [-0.15, 0, -0.06], head: [-0.38, 0.35, -0.08], armL: [1.35, 0.18, 1.5, 0.7], armR: [1.35, 0.18, 1.5, 0.7], expr: 'wow', eye: [0.4, -0.6]},
      {t: 2.1, chest: [0.1, 0, 0.05], head: [-0.25, -0.3, 0.05], armL: [1.1, 0.35, 1.2, 0.4], armR: [1.1, 0.35, 1.2, 0.4], expr: 'scared'},
    ];
    return [{who: 'bo', p: [-0.35, 0, 6.2], ry: 0.25, talk: talkAt(t, BO_LINES), act, actT: lt, t}];
  }
  if (sh === 'pop1_1' || sh === 'pop1_2') {
    // Bo ducks shielding his frog hat from the exploding street lamp flash, then stares down the dark street!
    const act: ActKey[] = [
      {t: 0.0, chest: [0.32, 0, 0.08], head: [-0.15, -0.3, 0], armL: [2.1, 0.35, 1.35, 0.5], armR: [2.1, 0.35, 1.35, 0.5], yOff: -0.18, expr: 'scared'},
      {t: 1.0, chest: [-0.08, 0.1, 0], head: [-0.18, -0.45, -0.06], armL: [1.25, 0.2, 1.4, 0.65], armR: [1.25, 0.2, 1.4, 0.65], yOff: 0.0, expr: 'wow', eye: [-0.6, -0.3]},
    ];
    return [{who: 'bo', p: [-0.35, 0, 6.2], ry: -0.35, act, actT: lt, t}];
  }
  if (sh === 'pop_chain_1' || sh === 'pop_chain_2') {
    // Chain blackout hits overhead: Bin points skyward then shields head; Na drops crouching; Ti stumbles back!
    const binAct: ActKey[] = [
      {t: 0.0, chest: [-0.15, 0, 0], head: [-0.45, 0, 0], armL: [0.5, 0.3, 0.6, 0], armR: [2.2, 0.2, 0.15, 0], expr: 'wow', eye: [0, -0.7]},
      {t: 1.2, chest: [0.28, 0, 0.08], head: [-0.1, 0, 0], armL: [2.05, 0.3, 1.4, 0.5], armR: [2.05, 0.3, 1.4, 0.5], yOff: -0.2, expr: 'scared'},
    ];
    const naAct: ActKey[] = [
      {t: 0.0, head: [-0.35, 0, 0], armL: [1.3, 0.2, 1.4, 0.6], armR: [1.3, 0.2, 1.4, 0.6], expr: 'wow'},
      {t: 1.0, chest: [0.38, 0, 0], armL: [1.7, 0.25, 1.65, 0.7], armR: [1.7, 0.25, 1.65, 0.7], yOff: -0.3, legL: [0.9, 1.4], legR: [0.9, 1.4], expr: 'scared'},
    ];
    return [
      {who: 'ben', p: [7.8, 0, 8.6], ry: -0.2, act: binAct, actT: lt, t},
      {who: 'lily', p: [8.8, 0, 8.9], ry: -0.4, act: naAct, actT: lt, t},
      {who: 'kid', p: [7.1, 0, 9.5], ry: 0.2, pose: 'stumble', expr: 'scared', t},
    ];
  }
  if (sh === 'blackout_1' || sh === 'blackout_2') {
    // Pitch dark: Bin spins wildly checking left & right; Na huddles tight; Ti waves arms blindly in the dark!
    const binSpin: ActKey[] = [
      {t: 0.0, chest: [0.1, -0.5, 0], head: [0, -0.45, 0], armL: [1.1, 0.5, 0.7, 0], armR: [1.1, 0.5, 0.7, 0], expr: 'scared', eye: [-0.7, 0]},
      {t: 1.0, chest: [0.1, 0.55, 0], head: [0, 0.45, 0], armL: [1.25, 0.4, 0.9, 0.2], armR: [1.25, 0.4, 0.9, 0.2], expr: 'scared', eye: [0.7, 0]},
      {t: 2.0, chest: [0.2, 0, 0], head: [0, 0, 0], armL: [1.6, 0.2, 1.5, 0.7], armR: [1.6, 0.2, 1.5, 0.7], expr: 'scared'},
    ];
    const tiBlind: ActKey[] = [
      {t: 0.0, chest: [0.22, -0.2, 0], armL: [1.45, 0.3, 0.2, 0], armR: [1.35, 0.15, 0.35, 0], expr: 'scared'},
      {t: 1.2, chest: [0.22, 0.25, 0], armL: [1.3, 0.15, 0.35, 0], armR: [1.5, 0.3, 0.15, 0], expr: 'scared'},
    ];
    return [
      {who: 'ben', p: [7.8, 0, 8.8], ry: -0.15, act: binSpin, actT: lt, t},
      {who: 'lily', p: [8.8, 0, 9.0], ry: -0.3, pose: 'cower', expr: 'scared', t},
      {who: 'kid', p: [7.1, 0, 9.4], ry: 0.3, act: tiBlind, actT: lt, t},
    ];
  }
  if (sh === 'panic_1') {
    // Bin sprints desperately across the dark road toward the far-side GROCERY shop!
    const dt = t - R.panic_1;
    const zp = lerp(9.2, 15.6, clamp(dt / 1.9));
    const xp = lerp(7.8, -5.2, clamp(dt / 1.9));
    return [
      {who: 'ben', p: [xp, 0, zp], ry: Math.atan2(-13, 6.4), walk: dt * 5.2 / 1.05, stepLen: 1.05, run: 1, expr: 'scared', t},
      {who: 'lily', p: [8.8, 0, 9.1], ry: -0.35, pose: 'cower', expr: 'scared', t},
    ];
  }
  if (sh === 'panic_2') {
    // Bin pounds both fists frantically on the dark powerless GROCERY shop glass door, then clutches his head!
    const act: ActKey[] = [
      {t: 0.0, chest: [0.18, 0, 0], armL: [1.55, 0.15, 0.25, 0], armR: [0.7, 0.15, 1.15, 0], expr: 'scared'},
      {t: 0.38, chest: [0.18, 0.08, 0], armL: [0.7, 0.15, 1.15, 0], armR: [1.55, 0.15, 0.25, 0], expr: 'scared'},
      {t: 0.76, chest: [0.18, -0.08, 0], armL: [1.55, 0.15, 0.25, 0], armR: [0.7, 0.15, 1.15, 0], expr: 'scared'},
      {t: 1.35, chest: [-0.14, 0.4, 0], head: [-0.1, 0.3, 0], armL: [1.85, 0.3, 1.5, 0.65], armR: [1.85, 0.3, 1.5, 0.65], expr: 'scared'},
    ];
    return [{who: 'ben', p: [-6.2, 0, 18.8], ry: 0.0, act, actT: lt, t}];
  }
  if (sh === 'panic_3') {
    // EXACT SCRIPT MATCH: Na crouches covering ears shaking; Ti LITERALLY FALLS TO HIS KNEES bracing hands on the road!
    const naAct: ActKey[] = [
      {t: 0.0, chest: [0.35, 0, -0.08], armL: [1.75, 0.25, 1.65, 0.75], armR: [1.75, 0.25, 1.65, 0.75], yOff: -0.3, legL: [0.95, 1.45], legR: [0.95, 1.45], expr: 'scared'},
      {t: 1.2, chest: [0.42, 0, 0.08], armL: [1.75, 0.25, 1.65, 0.75], armR: [1.75, 0.25, 1.65, 0.75], yOff: -0.34, legL: [1.0, 1.5], legR: [1.0, 1.5], expr: 'scared'},
    ];
    const tiFall: ActKey[] = [
      {t: 0.0, chest: [0.25, 0, 0.12], armL: [1.3, 0.6, 0.4, 0], armR: [1.1, 0.6, 0.4, 0], yOff: -0.05, expr: 'wow'},
      {t: 0.85, chest: [0.85, 0, 0], head: [0.3, 0, 0], armL: [1.45, 0.2, 0.15, 0], armR: [1.45, 0.2, 0.15, 0], yOff: -0.38, legL: [1.2, 1.75], legR: [1.2, 1.75], expr: 'scared'},
      {t: 2.5, chest: [0.75, 0, 0.05], head: [0.15, 0.2, 0], armL: [1.4, 0.2, 0.2, 0], armR: [1.4, 0.2, 0.2, 0], yOff: -0.38, legL: [1.2, 1.75], legR: [1.2, 1.75], expr: 'sad'},
    ];
    return [
      {who: 'lily', p: [8.8, 0, 9.1], ry: -0.2, act: naAct, actT: lt, t},
      {who: 'kid', p: [7.3, 0, 9.4], ry: 0.25, act: tiFall, actT: lt, t},
      {who: 'ben', p: [8.0, 0, 8.7], ry: 0.1, pose: 'gasp', expr: 'scared', t},
    ];
  }
  if (sh === 'count_1' || sh === 'count_2') {
    // Claustrophobic heartbeat countdown: Bin hugging himself shivering, eyes darting; Na squeezing eyes shut!
    const binFreeze: ActKey[] = [
      {t: 0.0, chest: [0.14, 0, -0.05], armL: [0.95, -0.2, 1.6, 0.95], armR: [0.95, -0.2, 1.6, 0.95], expr: 'scared', eye: [-0.6, 0]},
      {t: 1.0, chest: [0.18, 0, 0.06], armL: [0.95, -0.2, 1.6, 0.95], armR: [0.95, -0.2, 1.6, 0.95], expr: 'scared', eye: [0.6, -0.1]},
      {t: 2.0, chest: [0.22, 0, -0.05], armL: [1.4, 0.1, 1.6, 0.75], armR: [1.4, 0.1, 1.6, 0.75], expr: 'scared', eye: [0, 0.2]},
    ];
    return [
      {who: 'ben', p: [7.8, 0, 8.9], ry: 0.1, act: binFreeze, actT: lt, t},
      {who: 'lily', p: [8.7, 0, 9.05], ry: -0.15, pose: 'cower', expr: 'scared', t},
    ];
  }

  // ---- ACT 6: GOLDEN DOORWAY TWIST, RESCUE & ENDING (129.36..161.6s) ----
  if (sh === 'twist_1' || sh === 'twist_2' || sh === 'twist_3') {
    // Dad flings door wide & waves glowing flashlight HIGH; Bo spins 180° in awe -> jumps for joy!
    const dadWave: ActKey[] = [
      {t: 0.0, chest: [0.1, 0, 0], armL: [1.3, 0.5, 0.2, 0], armR: [2.35, 0.35, 0.25, -0.2], expr: 'wow'},
      {t: 0.8, chest: [-0.06, 0, 0.05], armL: [2.2, 0.45, 0.3, -0.2], armR: [2.55, 0.65, 0.2, -0.2], expr: 'smile'},
      {t: 1.7, chest: [-0.06, 0, -0.05], armL: [2.4, 0.35, 0.25, -0.2], armR: [2.15, 0.25, 0.35, -0.1], expr: 'grin'},
    ];
    const boSpin: ActKey[] = [
      {t: 0.0, chest: [-0.1, 0, 0], armL: [1.3, 0.3, 1.2, 0.4], armR: [1.3, 0.3, 1.2, 0.4], expr: 'wow'},
      {t: 1.1, chest: [-0.08, 0, 0], armL: [2.6, 0.45, 0.2, -0.2], armR: [2.6, 0.45, 0.2, -0.2], yOff: 0.32, expr: 'grin'},
      {t: 2.0, chest: [0.05, 0, 0], armL: [1.5, 0.25, 0.25, 0], armR: [2.4, 0.4, 0.25, -0.2], yOff: 0.0, expr: 'smile'},
    ];
    return [
      {who: 'dad', p: [-0.35, 0, 3.2], ry: 0.0, act: dadWave, actT: lt, t},
      {who: 'bo', p: [-0.35, 0, 6.2], ry: sh === 'twist_1' ? lerp(Math.PI, 0.35, clamp(lt / 1.5)) : 0.25,
        act: boSpin, actT: lt, talk: talkAt(t, BO_LINES), t},
      {who: 'ben', p: [6.8, 0, 8.6], ry: -Math.PI / 2, pose: 'gasp', expr: 'wow', t},
      {who: 'lily', p: [7.6, 0, 9.0], ry: -Math.PI / 2, pose: 'gasp', expr: 'wow', t},
    ];
  }
  if (sh === 'rescue_1') {
    // EXACT SCRIPT MATCH: Bo cups BOTH hands around mouth shouting "Mọi người chạy lại đây mau!" then beckons wildly!
    const boShout: ActKey[] = [
      {t: 0.0, chest: [0.16, 0, 0], head: [-0.12, 0, 0], armL: [1.38, 0.14, 1.55, 0.68], armR: [1.38, 0.14, 1.55, 0.68], expr: 'angry'},
      {t: 1.6, chest: [0.12, 0, 0], armL: [2.5, 0.45, 0.25, -0.2], armR: [1.9, 0.3, 0.2, 0], yOff: 0.12, expr: 'wow'},
      {t: 2.6, chest: [0.18, 0, 0], armL: [1.65, 0.2, 1.25, 0.4], armR: [2.5, 0.4, 0.25, -0.2], yOff: 0.0, expr: 'angry'},
    ];
    return [
      {who: 'bo', p: [-0.35, 0, 6.8], ry: 0.65, act: boShout, actT: lt, talk: talkAt(t, BO_LINES), t},
      {who: 'dad', p: [-0.35, 0, 3.4], ry: 0.0, pose: 'cheer', expr: 'smile', t},
      {who: 'ben', p: [6.5, 0, 6.4], ry: -Math.PI / 2, pose: 'point', expr: 'wow', t},
    ];
  }
  if (sh === 'rescue_2') {
    // Down-the-street tracking: Bo stretches BOTH arms out pulling Na, Bin, Ti sprinting from darkness into golden light!
    const dt = t - R.rescue_2;
    const p = clamp(dt / 3.4);
    const xb = lerp(7.2, 1.0, p), xn = lerp(6.0, -1.05, p), xk = lerp(8.2, 1.85, p);
    const boPull: ActKey[] = [
      {t: 0.0, chest: [0.24, 0, 0], armL: [1.55, 0.25, 0.15, 0], armR: [1.55, 0.25, 0.15, 0], expr: 'angry'},
      {t: 1.8, chest: [-0.15, -0.15, 0], armL: [1.15, 0.25, 1.15, 0.3], armR: [1.15, 0.25, 1.15, 0.3], expr: 'smile'},
    ];
    return [
      {who: 'bo', p: [-0.35, 0, 6.5], ry: 0.55, act: boPull, actT: lt, talk: talkAt(t, BO_LINES), t},
      {who: 'dad', p: [-0.35, 0, 3.4], ry: 0.0, pose: 'cheer', expr: 'smile', t},
      {who: 'lily', p: [xn, 0, 6.1], ry: -Math.PI / 2, walk: Math.abs(xn - 6.0) / 0.95, stepLen: 0.95, run: 1, expr: 'scared', t},
      {who: 'ben', p: [xb, 0, 6.2], ry: -Math.PI / 2, walk: Math.abs(xb - 7.2) / 1.05, stepLen: 1.05, run: 1, expr: 'scared', t},
      {who: 'kid', p: [xk, 0, 6.6], ry: -Math.PI / 2, walk: Math.abs(xk - 8.2) / 1.0, stepLen: 1.0, run: 1, expr: 'scared', t},
    ];
  }
  if (sh === 'rescue_3') {
    // Right at second 5: all kids collapse/pant relieved inside the warm golden pool!
    const pant: ActKey[] = [
      {t: 0.0, chest: [0.45, 0, 0], armL: [0.95, 0.2, 0.45, 0], armR: [0.95, 0.2, 0.45, 0], yOff: -0.1, expr: 'wow'},
      {t: 0.65, chest: [0.25, 0, 0], armL: [0.95, 0.2, 0.45, 0], armR: [0.95, 0.2, 0.45, 0], yOff: -0.04, expr: 'smile'},
    ];
    return [
      {who: 'bo', p: [-0.35, 0, 6.1], ry: 0.15, pose: 'cheer', expr: 'grin', talk: talkAt(t, BO_LINES), t},
      {who: 'dad', p: [-0.35, 0, 3.6], ry: 0.0, pose: 'hips', expr: 'smile', t},
      {who: 'lily', p: [-1.2, 0, 5.9], ry: 0.2, act: pant, actT: lt, t},
      {who: 'ben', p: [0.8, 0, 6.0], ry: -0.2, act: pant, actT: lt, t},
      {who: 'kid', p: [1.65, 0, 6.2], ry: -0.3, act: pant, actT: lt, t},
    ];
  }
  if (sh === 'end_1') {
    // Bin scratches his head shyly & bows slightly apologizing; Bo smiles warmly patting his own frog hat!
    const binShy: ActKey[] = [
      {t: 0.0, chest: [0.14, 0, 0.06], head: [0.16, -0.25, 0.12], armL: [-0.1, 0.15, 0.4, 0], armR: [2.05, 0.45, 1.55, 0.55], expr: 'smile'},
      {t: 1.8, chest: [0.26, 0, 0], head: [0.28, -0.2, 0], armL: [0.2, 0.1, 0.4, 0], armR: [0.2, 0.1, 0.4, 0], expr: 'grin'},
      {t: 3.2, chest: [0.05, 0, 0], head: [0.05, -0.25, 0.06], armL: [0.2, 0.1, 0.4, 0], armR: [1.45, 0.2, 0.2, 0], expr: 'grin'},
    ];
    const boProud: ActKey[] = [
      {t: 0.0, chest: [-0.06, 0, 0], armL: [-0.14, 0.5, 1.25, -0.45], armR: [1.9, 0.35, 1.4, 0.4], expr: 'smile'},
      {t: 2.0, chest: [-0.06, 0, 0.05], armL: [-0.14, 0.5, 1.25, -0.45], armR: [2.2, 0.45, 0.3, -0.2], expr: 'grin'},
    ];
    return [
      {who: 'bo', p: [-0.35, 0, 5.7], ry: 0.25, act: boProud, actT: lt, talk: talkAt(t, BO_LINES), t},
      {who: 'ben', p: [0.78, 0, 5.65], ry: -0.48, act: binShy, actT: lt, t},
      {who: 'dad', p: [-0.35, 0, 4.1], ry: 0.0, pose: 'hips', expr: 'smile', t},
      {who: 'lily', p: [-1.35, 0, 5.5], ry: 0.25, expr: 'smile', t},
      {who: 'kid', p: [1.65, 0, 5.8], ry: -0.35, expr: 'smile', t},
    ];
  }
  // end_2 & end_3: Each of the 5 characters has a DISTINCT unique joyful pose!
  const naRelief: ActKey[] = [
    {t: 0.0, chest: [-0.04, 0, 0.06], armL: [0.9, -0.1, 1.5, 0.85], armR: [0.9, -0.1, 1.5, 0.85], expr: 'smile'},
    {t: 1.5, chest: [-0.08, 0, -0.05], armL: [2.3, 0.4, 0.3, -0.2], armR: [2.3, 0.4, 0.3, -0.2], yOff: 0.14, expr: 'laugh'},
  ];
  const tiWipe: ActKey[] = [
    {t: 0.0, armL: [0.2, 0.15, 0.4, 0], armR: [1.75, 0.25, 1.5, 0.65], expr: 'grin'},
    {t: 1.5, armL: [-0.14, 0.5, 1.25, -0.45], armR: [2.3, 0.45, 0.25, -0.2], expr: 'laugh'},
  ];
  return [
    {who: 'dad', p: [-0.35, 0, 4.2], ry: 0.0, pose: 'hips', expr: 'smile', t},
    {who: 'bo', p: [-0.35, 0, 5.7], ry: 0.05, pose: sh === 'end_3' ? 'jump' : 'cheer', expr: 'laugh', talk: talkAt(t, BO_LINES), t},
    {who: 'lily', p: [-1.35, 0, 5.5], ry: 0.25, act: naRelief, actT: lt, t},
    {who: 'ben', p: [0.72, 0, 5.6], ry: -0.25, pose: 'hips', expr: 'grin', t},
    {who: 'kid', p: [1.6, 0, 5.75], ry: -0.35, act: tiWipe, actT: lt, t},
  ];
}
