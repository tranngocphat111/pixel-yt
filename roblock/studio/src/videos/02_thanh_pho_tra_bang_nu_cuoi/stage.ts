// Official Episode 02 — Bơ Ếch Xanh: "Thành Phố Trả Tiền Bằng Nụ Cười"
// Brand-new sunlit Rainbow Shopping Plaza cast & bespoke v10 Keyframe Acting!
// Bơ = Observer/Witness (bakery window cleaner), 100% NEW characters & custom outfits!
import {TOTAL, shotAt} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {BlockyP, BlockyOutfit, ActKey} from '../../engine/chars/blocky';
import {MOUTH} from './mouth';
import {SHOT_REAL as R} from './timeline';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[];
  meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
};

export function stage(_f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 11.5, nStoryCars: 0};
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, u: number) => a + (b - a) * clamp01(u);

// 100% BRAND-NEW EPISODE 02 CUSTOM OUTFITS (ZERO Episode 1 reuse!)
export const OUTFIT_HOANG_TUX: BlockyOutfit = {
  style: 'tuxedo', shirt: '#171925', shirtAccent: '#e63946', pants: '#12141e', shoe: '#0e0f14',
  hat: 'tophat', hatColor: '#161822', hairColor: '#2c2d35',
};
export const OUTFIT_HOANG_CAKE: BlockyOutfit = {
  style: 'tuxedo', shirt: '#171925', shirtAccent: '#e63946', pants: '#12141e', shoe: '#0e0f14',
  hat: 'none', hairColor: '#2c2d35', cakeHead: true,
};
export const OUTFIT_HOANG_DUCK: BlockyOutfit = {
  style: 'tuxedo', shirt: '#171925', shirtAccent: '#e63946', pants: '#12141e', shoe: '#0e0f14',
  hat: 'none', hairColor: '#2c2d35', cakeHead: true, duckNose: true,
};
export const OUTFIT_HOANG_CROWN: BlockyOutfit = {
  style: 'tuxedo', shirt: '#171925', shirtAccent: '#e63946', pants: '#12141e', shoe: '#0e0f14',
  hat: 'none', hairColor: '#2c2d35', cakeHead: true, duckNose: true, crownOnCake: true,
};
export const OUTFIT_KHOA: BlockyOutfit = {
  style: 'sport', shirt: '#ff6d24', shirtAccent: '#ffffff', pants: '#eef2f8', shoe: '#d62828',
  hat: 'none', hairColor: '#2a1d15',
};
export const OUTFIT_CLOWN_TIT: BlockyOutfit = {
  style: 'clown', shirt: '#ff3b7f', shirtAccent: '#ffe033', pants: '#2ec4ff', shoe: '#ff2e2e',
  hat: 'clown', hatColor: '#ffe033', clownNose: true,
};
export const OUTFIT_CLOWN_TUN: BlockyOutfit = {
  style: 'clown', shirt: '#2ec4ff', shirtAccent: '#ff3b7f', pants: '#ff9f1c', shoe: '#7b2cbf',
  hat: 'clown', hatColor: '#ff3b7f', clownNose: true,
};
export const OUTFIT_MAI: BlockyOutfit = {
  style: 'baker', shirt: '#ff85b3', shirtAccent: '#ffffff', pants: '#fff5f8', shoe: '#d6457a',
  hat: 'chef', hairColor: '#4e2c1e',
};
export const OUTFIT_MIT: BlockyOutfit = {
  style: 'casual', shirt: '#ffd13b', shirtAccent: '#ff5d8f', pants: '#4cc9f0', shoe: '#ffffff',
  hat: 'cap', hatColor: '#ff5d8f', hairColor: '#3a241b',
};
export const OUTFIT_SHOPPER: BlockyOutfit = {
  style: 'casual', shirt: '#6a4c93', shirtAccent: '#ffd166', pants: '#2b2d42', shoe: '#f4f4f4',
  hat: 'none', hairColor: '#3d2817',
};

/** Helper: Bơ circularly wiping the gleaming Bakery glass window */
function boWipeAct(phase = 0): ActKey[] {
  return [
    {t: 0.0, armR: [1.35, 0.35, 0.55], armL: [0.3, 0.15, 0.4], chest: [0.08, -0.1, 0], head: [-0.08, 0.06, 0.04], expr: 'smile'},
    {t: 0.55, armR: [1.55, 0.05, 0.35], armL: [0.35, 0.18, 0.45], chest: [0.1, 0.08, 0.04], head: [-0.04, -0.05, -0.04], expr: 'smile'},
    {t: 1.1, armR: [1.15, -0.05, 0.72], armL: [0.28, 0.15, 0.4], chest: [0.06, 0.04, -0.03], head: [-0.06, 0.04, 0.03], expr: 'grin'},
    {t: 1.65, armR: [1.35, 0.35, 0.55], armL: [0.32, 0.18, 0.42], chest: [0.08, -0.1, 0], head: [-0.08, 0.08, 0.05], expr: 'smile'},
    {t: 2.2 + phase * 0.1, armR: [1.52, 0.1, 0.38], armL: [0.3, 0.15, 0.4], chest: [0.1, 0.06, 0.02], head: [-0.05, -0.04, -0.03], expr: 'smile'},
    {t: 2.9, armR: [1.2, 0.25, 0.65], armL: [0.3, 0.15, 0.4], chest: [0.08, -0.06, 0], head: [-0.06, 0.05, 0.02], expr: 'grin'},
    {t: 3.6, armR: [1.45, 0.3, 0.45], armL: [0.32, 0.15, 0.42], chest: [0.09, 0.05, 0.03], head: [-0.06, 0, 0], expr: 'smile'},
  ];
}

/** Helper: Clowns wild jumping, juggling & somersaulting energy */
function clownDanceAct(offset = 0): ActKey[] {
  const s = offset;
  return [
    {t: 0.0, armL: [1.8, 0.9, 0.3], armR: [0.4, 0.8, 1.1], yOff: 0.26, legL: [0.6, 0.9], legR: [-0.3, 0.4], chest: [0.05, 0.3 * s, 0.15 * s], expr: 'laugh'},
    {t: 0.55, armL: [0.4, 0.8, 1.1], armR: [1.9, 0.9, 0.3], yOff: 0.0, legL: [-0.2, 0.3], legR: [0.65, 0.95], chest: [0.12, -0.3 * s, -0.18 * s], expr: 'grin'},
    {t: 1.1, armL: [2.1, 0.5, 0.2], armR: [2.1, 0.5, 0.2], yOff: 0.38, legL: [0.8, 1.1], legR: [0.8, 1.1], chest: [-0.15, 0, 0], expr: 'laugh'},
    {t: 1.65, armL: [1.4, 1.1, 0.4], armR: [1.4, 1.1, 0.4], yOff: 0.02, legL: [0.2, 0.5], legR: [-0.2, 0.5], chest: [0.25, 0.25 * s, 0.2 * s], expr: 'grin'},
    {t: 2.2, armL: [1.9, 0.8, 0.3], armR: [0.5, 0.7, 1.2], yOff: 0.32, legL: [0.65, 0.95], legR: [-0.25, 0.35], chest: [0.0, -0.35 * s, -0.15 * s], expr: 'laugh'},
    {t: 2.8, armL: [0.5, 0.9, 1.0], armR: [2.0, 0.8, 0.2], yOff: 0.04, legL: [-0.3, 0.4], legR: [0.7, 1.0], chest: [0.15, 0.3 * s, 0.16 * s], expr: 'grin'},
    {t: 3.4, armL: [2.2, 0.7, 0.15], armR: [2.2, 0.7, 0.15], yOff: 0.36, legL: [0.75, 1.1], legR: [0.75, 1.1], chest: [-0.12, 0, 0], expr: 'laugh'},
    {t: 4.1, armL: [1.2, 1.0, 0.5], armR: [1.2, 1.0, 0.5], yOff: 0.0, legL: [0.1, 0.2], legR: [0.1, 0.2], chest: [0.18, -0.2 * s, 0.12 * s], expr: 'laugh'},
  ];
}

export const BLOCKY = (f: number): BlockyP[] => {
  const t = f / 30;
  const sh = shotAt(f).name;
  const shT = Math.max(0, t - (R[sh] ?? 0));
  const talk = MOUTH[Math.min(Math.max(0, Math.round(f)), MOUTH.length - 1)] ?? 0;

  // =========================================================================
  // ACT 1: HOOK & RULES (Sunlit Rainbow Plaza + Smile Scanner + Fake Alarm + 24h Freeze)
  // =========================================================================
  if (sh === 'hook_plaza' || sh === 'hook_scanner') {
    const shopperSmile: ActKey[] = [
      {t: 0.0, armL: [0.4, 0.3, 0.8], armR: [0.5, 0.3, 0.7], head: [-0.08, 0, 0], expr: 'smile'},
      {t: 1.0, armL: [1.3, 0.6, 0.4], armR: [1.3, 0.6, 0.4], yOff: 0.14, head: [-0.12, 0, 0.06], expr: 'laugh'},
      {t: 2.1, armL: [0.9, 0.4, 0.6], armR: [1.5, 0.5, 0.3], yOff: 0.05, head: [-0.1, 0.05, -0.05], expr: 'grin'},
    ];
    return [
      // Shopper smiling genuinely in front of the Plaza Scanner!
      {who: 'lily', outfit: OUTFIT_SHOPPER, p: [1.25, 0, 2.35], ry: 2.75, expr: 'laugh', act: shopperSmile, actT: shT, t},
      // Bơ working quietly in the background left cleaning bakery glass (Observer!)
      {who: 'bo', p: [-4.85, 0, 2.55], ry: -1.52, expr: 'smile', talk: talk * 0.45, act: boWipeAct(0), actT: shT, t},
      // Bé Mít strolling happily near Ice Cream kiosk
      {who: 'zoe', outfit: OUTFIT_MIT, p: [-2.8, 0, -4.6], ry: 0.4, expr: 'grin', pose: 'cheer', t},
      // Chị Mai waving warmly outside her bakery
      {who: 'mom', outfit: OUTFIT_MAI, p: [-4.5, 0, 0.3], ry: 1.35, expr: 'smile', wave: 0.8, waveT: t, t},
    ];
  }

  if (sh === 'price_fake') {
    // Funny shopper forcing a fake grin with both hands -> Scanner flashes RED!
    const fakeAct: ActKey[] = [
      {t: 0.0, armL: [1.55, 0.18, 1.45], armR: [1.55, 0.18, 1.45], chest: [0.1, 0, 0], head: [-0.05, 0, 0.06], expr: 'grin'},
      {t: 0.9, armL: [1.62, 0.15, 1.52], armR: [1.62, 0.15, 1.52], chest: [0.12, 0, -0.06], head: [-0.06, 0, -0.06], expr: 'grin'},
      {t: 1.55, armL: [1.8, 0.9, 0.5], armR: [1.8, 0.9, 0.5], yOff: 0.22, chest: [-0.22, 0, 0], head: [-0.15, 0, 0.1], expr: 'scared'},
      {t: 2.3, armL: [1.2, 0.6, 1.1], armR: [1.2, 0.6, 1.1], yOff: 0.0, chest: [-0.12, 0, 0], expr: 'scared'},
    ];
    return [
      {who: 'lily', outfit: OUTFIT_SHOPPER, p: [1.3, 0, 2.35], ry: 2.75, expr: 'scared', act: fakeAct, actT: shT, t},
      {who: 'bo', p: [-4.85, 0, 2.55], ry: 1.2, expr: 'laugh', pose: 'hips', talk: talk * 0.4, t},
    ];
  }

  if (sh === 'price_rule' || sh === 'price_freeze') {
    // Shopper pays with big grin -> then freezes stone-faced like a wooden statue for 24h!
    const isFreeze = sh === 'price_freeze';
    const freezeAct: ActKey[] = isFreeze ? [
      {t: 0.0, armL: [0.7, 0.3, 0.8], armR: [1.3, 0.3, 0.7], chest: [0, 0, 0], head: [0, 0, 0], expr: 'laugh'},
      {t: 0.85, armL: [0.02, 0.03, 0.05], armR: [0.02, 0.03, 0.05], chest: [0, 0, 0], head: [0, 0, 0], expr: 'neutral', eye: [0, 0]},
      {t: 3.8, armL: [0.02, 0.03, 0.05], armR: [0.02, 0.03, 0.05], chest: [0, 0, 0], head: [0, 0, 0], expr: 'neutral', eye: [0, 0]},
    ] : [
      {t: 0.0, armL: [1.4, 0.5, 0.5], armR: [1.4, 0.5, 0.5], yOff: 0.16, expr: 'laugh'},
      {t: 1.1, armL: [1.7, 0.6, 0.3], armR: [1.7, 0.6, 0.3], yOff: 0.22, expr: 'laugh'},
      {t: 2.0, armL: [1.1, 0.4, 0.6], armR: [1.5, 0.4, 0.4], yOff: 0.06, expr: 'grin'},
    ];
    return [
      {who: 'lily', outfit: OUTFIT_SHOPPER, p: [1.2, 0, 2.5], ry: 0.2, expr: isFreeze ? 'neutral' : 'laugh', act: freezeAct, actT: shT, idle: isFreeze ? 0.05 : 1, blink: !isFreeze, t},
      {who: 'bo', p: [-0.2, 0, 3.1], ry: 0.75, expr: 'smile', wave: isFreeze ? 0.9 : 0, waveT: t, talk: talk * 0.55, t},
    ];
  }

  // =========================================================================
  // ACT 2: BƠ OBSERVER INTRO & EVERYDAY EXAMPLES (Ice Cream 5% + Anh Khoa Supercar 80%)
  // =========================================================================
  if (sh === 'bo_intro_1' || sh === 'bo_intro_2') {
    const boObs: ActKey[] = sh === 'bo_intro_1' ? boWipeAct(1) : [
      {t: 0.0, armR: [1.3, 0.3, 0.6], armL: [0.3, 0.2, 0.4], chest: [0.05, 0.35, 0], head: [0, 0.55, 0.04], expr: 'smile'},
      {t: 1.1, armR: [0.7, 0.3, 1.0], armL: [0.8, 0.3, 1.0], chest: [0.18, 0.45, 0.05], head: [0.06, 0.45, -0.05], expr: 'laugh'},
      {t: 2.3, armR: [1.1, 0.4, 0.8], armL: [0.5, 0.2, 0.9], chest: [0.12, 0.35, -0.04], head: [0.04, 0.35, 0.06], expr: 'laugh'},
      {t: 3.4, armR: [1.35, 0.35, 0.55], armL: [0.3, 0.15, 0.4], chest: [0.06, 0.2, 0], head: [0, 0.25, 0], expr: 'grin'},
    ];
    return [
      {who: 'bo', p: [-4.85, 0, 2.55], ry: sh === 'bo_intro_1' ? -1.45 : 0.85, expr: 'smile', talk, act: boObs, actT: shT, t},
      {who: 'mom', outfit: OUTFIT_MAI, p: [-4.5, 0, 0.2], ry: 1.1, expr: 'smile', pose: 'hips', t},
      {who: 'lily', outfit: OUTFIT_SHOPPER, p: [1.25, 0, 2.35], ry: 2.75, expr: 'grin', pose: 'scratch', t},
    ];
  }

  if (sh === 'kid_ice') {
    // Little Bé Mít smiles gently at the 5% Ice Cream Kiosk Scanner -> TING!
    const mitAct: ActKey[] = [
      {t: 0.0, armL: [0.25, 0.15, 0.4], armR: [0.25, 0.15, 0.4], head: [-0.06, 0, 0.06], expr: 'neutral'},
      {t: 1.5, armL: [0.55, 0.25, 0.7], armR: [0.55, 0.25, 0.7], head: [-0.08, 0, -0.06], expr: 'smile'},
      {t: 3.1, armL: [1.3, 0.5, 0.4], armR: [1.45, 0.45, 0.55], yOff: 0.2, head: [-0.1, 0, 0.04], expr: 'grin'},
      {t: 4.5, armL: [0.8, 0.3, 0.6], armR: [1.15, 0.2, 0.95], yOff: 0.04, head: [-0.04, 0.1, 0], expr: 'smile'},
    ];
    const mitRy = shT > 2.3 ? lerp(Math.PI, 0.3, (shT - 2.3) / 0.5) : Math.PI;
    return [
      {who: 'zoe', outfit: OUTFIT_MIT, p: [-3.3, 0, -5.25], ry: mitRy, expr: 'smile', act: mitAct, actT: shT, t},
      {who: 'bo', p: [-4.85, 0, 2.55], ry: 2.8, expr: 'smile', talk: talk * 0.4, t},
    ];
  }

  if (sh === 'khoa_car' || sh === 'khoa_try') {
    // Anh Khoa admires the gleaming Red Convertible Supercar (80%) & tries smiling alone (30%!)
    const khoaAct: ActKey[] = sh === 'khoa_car' ? [
      {t: 0.0, armL: [0.4, 0.2, 0.7], armR: [1.35, 0.25, 0.25], chest: [0.06, -0.15, 0], head: [-0.05, -0.25, 0.04], expr: 'wow'},
      {t: 2.2, armL: [0.7, 0.3, 0.9], armR: [1.5, 0.3, 0.2], chest: [0.1, 0.05, 0], head: [-0.08, 0.1, -0.04], expr: 'grin'},
      {t: 4.4, armL: [0.5, 0.4, 1.0], armR: [0.5, 0.4, 1.0], chest: [-0.04, 0, 0], head: [-0.05, 0, 0], expr: 'smile'},
    ] : [
      {t: 0.0, armL: [0.7, 0.4, 1.0], armR: [0.7, 0.4, 1.0], chest: [0.15, 0, 0], head: [-0.06, 0, 0.06], expr: 'smile'},
      {t: 1.1, armL: [1.1, 0.5, 0.8], armR: [1.1, 0.5, 0.8], chest: [0.18, 0, -0.06], head: [-0.08, 0, -0.05], expr: 'grin'},
      {t: 2.3, armL: [0.25, 0.2, 0.6], armR: [0.9, 0.25, 1.3], chest: [0.12, 0, 0.04], head: [0.14, 0.1, 0.08], expr: 'worried'},
    ];
    return [
      {who: 'ben', outfit: OUTFIT_KHOA, p: [3.25, 0, 1.25], ry: 1.48, expr: sh === 'khoa_car' ? 'wow' : 'worried', act: khoaAct, actT: shT, t},
      {who: 'bo', p: [-4.85, 0, 2.55], ry: 1.45, expr: 'smile', talk: talk * 0.4, t},
    ];
  }

  if (sh === 'khoa_clown' || sh === 'khoa_win') {
    // 2 Clowns Tít & Tũn jump and tickle Anh Khoa -> He laughs wildly -> 80% THÀNH CÔNG!
    const khoaLaugh: ActKey[] = [
      {t: 0.0, armL: [1.1, 0.6, 1.1], armR: [1.1, 0.6, 1.1], chest: [0.25, -0.15, 0.1], head: [-0.15, 0.15, 0.12], yOff: 0.04, expr: 'laugh'},
      {t: 0.7, armL: [0.7, 0.3, 1.3], armR: [0.7, 0.3, 1.3], chest: [0.42, 0.18, -0.12], head: [0.1, -0.15, -0.14], yOff: -0.08, expr: 'laugh'},
      {t: 1.4, armL: [1.5, 0.8, 0.6], armR: [1.5, 0.8, 0.6], chest: [-0.1, 0, 0.08], head: [-0.28, 0, 0.08], yOff: 0.18, expr: 'laugh'},
      {t: 2.2, armL: [0.8, 0.4, 1.2], armR: [0.8, 0.4, 1.2], chest: [0.38, -0.18, -0.1], head: [0.05, 0.12, -0.1], yOff: -0.06, expr: 'laugh'},
      {t: 3.1, armL: [1.7, 0.7, 0.4], armR: [1.7, 0.7, 0.4], chest: [-0.08, 0.1, 0.05], head: [-0.22, 0, 0], yOff: 0.22, expr: 'laugh'},
      {t: 4.1, armL: [1.2, 0.6, 0.8], armR: [1.2, 0.6, 0.8], chest: [0.22, 0, 0], head: [-0.12, 0, 0], yOff: 0.08, expr: 'laugh'},
    ];
    return [
      {who: 'ben', outfit: OUTFIT_KHOA, p: [3.2, 0, 1.2], ry: 1.5, expr: 'laugh', act: khoaLaugh, actT: shT, t},
      {who: 'milo', outfit: OUTFIT_CLOWN_TIT, p: [2.4, 0, 0.55], ry: 0.75, expr: 'laugh', act: clownDanceAct(1), actT: shT, t},
      {who: 'kid', outfit: OUTFIT_CLOWN_TUN, p: [2.45, 0, 1.95], ry: 2.35, expr: 'grin', act: clownDanceAct(-1), actT: shT, t},
      {who: 'bo', p: [-4.85, 0, 2.55], ry: 1.4, expr: 'laugh', talk: talk * 0.45, t},
    ];
  }

  if (sh === 'khoa_freeze') {
    // Anh Khoa sits proudly in the Red Convertible driver's seat -> instantly FREEZES deadpan!
    const freezeOn = shT > 2.0;
    return [
      // Seated inside the open cockpit of the Red Convertible at [5.4, 0, -1.5]
      {who: 'ben', outfit: OUTFIT_KHOA, p: [5.45, 0.24, -1.55], ry: -Math.PI / 2, sit: 1, sitFix: true,
        arms: {flex: 0.95, abd: 0.18, elbow: 0.55, k: 1},
        expr: freezeOn ? 'neutral' : 'grin', idle: freezeOn ? 0.02 : 0.8, blink: !freezeOn, t},
      // Clowns waving cheerfully beside the car while he stares blankly!
      {who: 'milo', outfit: OUTFIT_CLOWN_TIT, p: [3.4, 0, -2.5], ry: 1.05, expr: 'smile', wave: 1, waveT: t, t},
      {who: 'kid', outfit: OUTFIT_CLOWN_TUN, p: [3.4, 0, -0.5], ry: 2.05, expr: 'grin', wave: 1, waveT: t + 0.4, t},
      {who: 'bo', p: [2.8, 0, 0.9], ry: 2.25, expr: 'smile', wave: 0.9, waveT: t + 0.2, talk: talk * 0.5, t},
    ];
  }

  // =========================================================================
  // ACT 3: ÔNG HOÀNG "MẶT BĂNG GIÁ" & THE 100% CANDY CROWN
  // =========================================================================
  if (sh === 'hoang_1' || sh === 'hoang_2') {
    const u = sh === 'hoang_1' ? lerp(0, 0.45, shT / 2.44) : lerp(0.45, 1, shT / 5.16);
    const hz = lerp(6.8, 3.0, u);
    const walkDist = (6.8 - hz) / 0.56;
    const isWalking = u < 0.96;
    return [
      {who: 'dad', outfit: OUTFIT_HOANG_TUX, p: [0.55, 0, hz], ry: Math.PI,
        walk: isWalking ? walkDist : 0, stride: isWalking ? 0.85 : 0,
        pose: isWalking ? undefined : 'cross',
        expr: sh === 'hoang_2' ? 'angry' : 'neutral', idle: 0.3, blink: false, t},
      {who: 'bo', p: [-4.85, 0, 2.55], ry: 1.25, expr: 'wow', talk: talk * 0.45, t},
      {who: 'mom', outfit: OUTFIT_MAI, p: [-4.5, 0, 0.25], ry: 1.2, expr: 'wow', t},
    ];
  }

  if (sh === 'crown_1' || sh === 'crown_2' || sh === 'hoang_want') {
    const pointAct: ActKey[] = [
      {t: 0.0, armR: [0.4, 0.2, 0.8], head: [-0.22, 0, 0], expr: 'wow'},
      {t: 0.7, armR: [1.45, 0.1, 0.15], chest: [0.08, -0.1, 0], head: [-0.26, 0, 0], expr: 'neutral'},
      {t: 1.8, armR: [1.55, 0.1, 0.1], chest: [0.1, -0.12, 0], head: [-0.28, 0, 0], expr: 'angry'},
    ];
    return [
      {who: 'dad', outfit: OUTFIT_HOANG_TUX, p: [0.55, 0, 3.0], ry: 2.95,
        expr: sh === 'hoang_want' ? 'angry' : 'wow',
        act: sh === 'hoang_want' ? pointAct : undefined, actT: shT,
        nod: sh === 'hoang_want' ? 0 : -0.22, t},
      {who: 'bo', p: [-4.85, 0, 2.55], ry: 1.75, expr: 'wow', talk: talk * 0.4, t},
      {who: 'mom', outfit: OUTFIT_MAI, p: [-4.5, 0, 0.25], ry: 1.45, expr: 'smile', t},
    ];
  }

  // ATTEMPT 1: Pulling his own cheeks up -> 0% CƯỜI GIẢ TẠO!
  if (sh === 'try1_pull' || sh === 'try1_fail') {
    const pullAct: ActKey[] = sh === 'try1_pull' ? [
      {t: 0.0, armL: [0.3, 0.1, 0.3], armR: [0.3, 0.1, 0.3], head: [0, 0, 0], expr: 'neutral'},
      {t: 1.2, armL: [1.55, 0.18, 1.55], armR: [1.55, 0.18, 1.55], chest: [0.1, 0, 0], head: [-0.04, 0, 0], expr: 'grin'},
      {t: 2.6, armL: [1.68, 0.15, 1.62], armR: [1.68, 0.15, 1.62], chest: [0.14, 0, 0.05], head: [-0.06, 0, 0.05], expr: 'grin'},
      {t: 4.1, armL: [1.62, 0.16, 1.58], armR: [1.62, 0.16, 1.58], chest: [0.12, 0, -0.05], head: [-0.06, 0, -0.05], expr: 'grin'},
    ] : [
      {t: 0.0, armL: [1.62, 0.16, 1.58], armR: [1.62, 0.16, 1.58], chest: [0.1, 0, 0], expr: 'grin'},
      {t: 0.45, armL: [0.9, 0.6, 0.9], armR: [0.9, 0.6, 0.9], chest: [-0.15, 0, 0], yOff: 0.08, expr: 'angry'},
      {t: 1.5, armL: [0.25, 0.25, 0.8], armR: [0.25, 0.25, 0.8], chest: [0.06, 0, 0], yOff: 0, expr: 'angry'},
      {t: 4.5, armL: [0.25, 0.25, 0.8], armR: [0.25, 0.25, 0.8], chest: [0.06, 0, 0], yOff: 0, expr: 'angry'},
    ];
    const hRy = (sh === 'try1_pull' && shT > 2.15) || (sh === 'try1_fail' && shT > 2.25) ? -2.25 : 2.85;
    return [
      {who: 'dad', outfit: OUTFIT_HOANG_TUX, p: [1.55, 0, 2.55], ry: hRy, expr: sh === 'try1_pull' ? 'grin' : 'angry', act: pullAct, actT: shT, t},
      {who: 'bo', p: [-4.85, 0, 2.55], ry: 1.48, expr: 'laugh', talk: talk * 0.45, t},
    ];
  }

  // ATTEMPT 2: 2 Clowns doing wild flips/juggling -> Bơ laughs hard -> Ông Hoàng stone-cold 0%!
  if (sh === 'try2_clown' || sh === 'try2_bo') {
    const boLaughAct: ActKey[] = [
      {t: 0.0, armL: [0.8, 0.25, 1.2], armR: [1.1, 0.35, 1.0], chest: [0.3, 0, 0.06], head: [0.08, 0, 0.1], expr: 'laugh'},
      {t: 0.9, armL: [0.7, 0.2, 1.3], armR: [0.9, 0.3, 1.1], chest: [0.42, 0.08, -0.08], head: [0.12, 0.06, -0.1], expr: 'laugh'},
      {t: 1.8, armL: [0.9, 0.3, 1.1], armR: [1.3, 0.4, 0.9], chest: [0.22, -0.08, 0.06], head: [-0.08, -0.05, 0.08], expr: 'laugh'},
      {t: 2.9, armL: [0.75, 0.25, 1.25], armR: [1.0, 0.35, 1.05], chest: [0.36, 0.05, -0.05], head: [0.08, 0, -0.08], expr: 'laugh'},
    ];
    return [
      {who: 'dad', outfit: OUTFIT_HOANG_TUX, p: [1.3, 0, 2.35], ry: 2.85, pose: 'cross', expr: 'neutral', idle: 0.12, blink: false, t},
      {who: 'milo', outfit: OUTFIT_CLOWN_TIT, p: [0.25, 0, 3.65], ry: 0.65, expr: 'laugh', act: clownDanceAct(1), actT: shT, t},
      {who: 'kid', outfit: OUTFIT_CLOWN_TUN, p: [2.15, 0, 3.75], ry: -0.55, expr: 'grin', act: clownDanceAct(-1), actT: shT, t},
      {who: 'bo', p: [-4.65, 0, 2.55], ry: 1.5, expr: 'laugh', act: boLaughAct, actT: shT, talk: talk * 0.55, t},
    ];
  }

  // ATTEMPT 3: Chị Mai joins in with a hilarious Chicken Dance + party horn -> STILL 0% THẤT BẠI!
  if (sh === 'try3_mai' || sh === 'try3_fail') {
    const chickenDance: ActKey[] = [
      {t: 0.0, armL: [0.2, 1.35, 1.75], armR: [0.2, 1.35, 1.75], yOff: 0.18, chest: [0.2, 0.15, 0.12], head: [0.1, 0, 0.1], expr: 'laugh'},
      {t: 0.45, armL: [0.1, 0.45, 1.75], armR: [0.1, 0.45, 1.75], yOff: 0.0, chest: [0.28, -0.15, -0.12], head: [0.15, 0, -0.1], expr: 'grin'},
      {t: 0.9, armL: [0.2, 1.4, 1.75], armR: [0.2, 1.4, 1.75], yOff: 0.22, chest: [0.18, 0.18, 0.14], head: [0.05, 0, 0.12], expr: 'laugh'},
      {t: 1.35, armL: [0.1, 0.4, 1.75], armR: [0.1, 0.4, 1.75], yOff: 0.0, chest: [0.26, -0.18, -0.14], head: [0.14, 0, -0.12], expr: 'grin'},
      {t: 1.8, armL: [0.2, 1.45, 1.75], armR: [0.2, 1.45, 1.75], yOff: 0.2, chest: [0.18, 0.15, 0.12], head: [0.08, 0, 0.1], expr: 'laugh'},
      {t: 2.3, armL: [0.1, 0.45, 1.75], armR: [0.1, 0.45, 1.75], yOff: 0.0, chest: [0.25, -0.15, -0.12], head: [0.12, 0, -0.1], expr: 'laugh'},
      {t: 2.9, armL: [0.2, 1.4, 1.75], armR: [0.2, 1.4, 1.75], yOff: 0.24, chest: [0.15, 0.12, 0.1], head: [0.05, 0, 0.08], expr: 'laugh'},
      {t: 3.6, armL: [0.1, 0.45, 1.75], armR: [0.1, 0.45, 1.75], yOff: 0.0, chest: [0.22, -0.12, -0.1], head: [0.1, 0, -0.08], expr: 'grin'},
      {t: 4.4, armL: [0.2, 1.38, 1.75], armR: [0.2, 1.38, 1.75], yOff: 0.18, chest: [0.18, 0.14, 0.1], head: [0.08, 0, 0.08], expr: 'laugh'},
      {t: 5.2, armL: [0.1, 0.5, 1.75], armR: [0.1, 0.5, 1.75], yOff: 0.0, chest: [0.22, -0.14, -0.1], head: [0.1, 0, -0.08], expr: 'grin'},
    ];
    return [
      {who: 'dad', outfit: OUTFIT_HOANG_TUX, p: [1.3, 0, 2.35], ry: 2.9, pose: 'cross', expr: 'angry', idle: 0.12, blink: false, t},
      {who: 'mom', outfit: OUTFIT_MAI, p: [1.0, 0, 3.8], ry: Math.PI, expr: 'laugh', act: chickenDance, actT: shT, t},
      {who: 'milo', outfit: OUTFIT_CLOWN_TIT, p: [-0.2, 0, 3.55], ry: 0.9, expr: 'laugh', act: clownDanceAct(1), actT: shT, t},
      {who: 'kid', outfit: OUTFIT_CLOWN_TUN, p: [2.25, 0, 3.6], ry: -0.9, expr: 'grin', act: clownDanceAct(-1), actT: shT, t},
      {who: 'bo', p: [-4.65, 0, 2.55], ry: 1.45, expr: 'laugh', talk: talk * 0.45, t},
    ];
  }

  // =========================================================================
  // ACT 4: GIVE UP -> BANANA PEEL -> EPIC SLIDE -> 3-TIER STRAWBERRY CAKE + DUCK!
  // =========================================================================
  if (sh === 'giveup_1') {
    // Ông Hoàng sighs, slumps shoulders, turns away walking slowly toward the bakery walkway!
    const u = clamp01(shT / 4.38);
    const hx = lerp(1.1, -1.65, u);
    const hz = lerp(2.35, 2.15, u);
    const walkD = (1.1 - hx) / 0.56;
    const boShake: ActKey[] = [
      {t: 0.0, armR: [0.9, 0.25, 0.9], head: [0.06, -0.25, 0.05], expr: 'sad'},
      {t: 1.4, armR: [0.9, 0.25, 0.9], head: [0.06, 0.25, -0.05], expr: 'sad'},
      {t: 2.8, armR: [0.9, 0.25, 0.9], head: [0.06, -0.22, 0.05], expr: 'worried'},
      {t: 4.1, armR: [0.8, 0.25, 0.95], head: [0.08, 0.15, -0.04], expr: 'sad'},
    ];
    return [
      {who: 'dad', outfit: OUTFIT_HOANG_TUX, p: [hx, 0, hz], ry: -Math.PI / 2 - 0.08,
        walk: walkD, stride: 0.72, lean: 0.14, nod: 0.22, expr: 'sad', t},
      {who: 'bo', p: [-4.75, 0, 2.65], ry: 1.65, expr: 'sad', act: boShake, actT: shT, talk: talk * 0.55, t},
      {who: 'mom', outfit: OUTFIT_MAI, p: [-3.9, 0, 0.0], ry: 0.9, expr: 'worried', t},
      {who: 'milo', outfit: OUTFIT_CLOWN_TIT, p: [0.8, 0, 4.1], ry: -1.4, expr: 'sad', t},
      {who: 'kid', outfit: OUTFIT_CLOWN_TUN, p: [2.1, 0, 4.0], ry: -1.6, expr: 'sad', t},
    ];
  }

  if (sh === 'banana_1') {
    // 3 slow steps right toward the glowing yellow Banana Peel at [-2.55, 0, 2.05]!
    const u = clamp01(shT / 5.36);
    const hx = lerp(-1.65, -2.55, u);
    const hz = lerp(2.15, 2.05, u);
    return [
      {who: 'dad', outfit: OUTFIT_HOANG_TUX, p: [hx, 0, hz], ry: -Math.PI / 2 - 0.1,
        walk: (1.65 + (-hx)) / 0.56, stride: 0.65, lean: 0.08, nod: 0.12, expr: 'sad', t},
      {who: 'bo', p: [-4.75, 0, 2.75], ry: 1.75, expr: 'wow', pose: 'gasp', talk: talk * 0.4, t},
      {who: 'mom', outfit: OUTFIT_MAI, p: [-4.3, 0, -0.15], ry: 0.3, expr: 'smile', t},
    ];
  }

  if (sh === 'slip_1' || sh === 'slip_2') {
    // VÈO! Stepping on the banana peel -> skating wildly -> flailing straight into Chị Mai's cake cart!
    const totalDur = 5.54;
    const localT = sh === 'slip_1' ? shT : 2.42 + shT;
    const u = clamp01(localT / totalDur);
    const hx = lerp(-2.55, -3.95, u);
    const hz = lerp(2.05, 1.48, u);
    const slipAct: ActKey[] = [
      {t: 0.0, armL: [2.4, 0.9, 0.2], armR: [2.4, 0.9, 0.2], chest: [-0.45, 0.1, 0.15], legL: [1.15, 0.25], legR: [-0.25, 0.3], yOff: 0.22, expr: 'wow'},
      {t: 0.85, armL: [1.5, 1.3, 0.3], armR: [2.7, 0.6, 0.15], chest: [-0.52, -0.25, -0.2], legL: [-0.15, 0.4], legR: [1.25, 0.2], yOff: 0.32, expr: 'scared'},
      {t: 1.85, armL: [2.6, 0.7, 0.2], armR: [1.3, 1.3, 0.3], chest: [-0.4, 0.3, 0.22], legL: [1.2, 0.3], legR: [-0.2, 0.4], yOff: 0.26, expr: 'scared'},
      {t: 2.9, armL: [2.2, 1.1, 0.3], armR: [2.5, 1.0, 0.2], chest: [-0.28, -0.2, -0.18], legL: [0.95, 0.5], legR: [0.85, 0.6], yOff: 0.35, expr: 'scared'},
      {t: 4.1, armL: [2.5, 0.5, 0.2], armR: [2.5, 0.5, 0.2], chest: [0.35, 0.0, 0.08], legL: [-0.4, 0.5], legR: [0.6, 0.4], yOff: 0.12, expr: 'scared'},
      {t: 5.4, armL: [1.8, 0.4, 0.6], armR: [1.8, 0.4, 0.6], chest: [0.55, 0, 0], legL: [-0.2, 0.3], legR: [0.2, 0.3], yOff: 0.0, expr: 'scared'},
    ];
    return [
      {who: 'dad', outfit: OUTFIT_HOANG_TUX, p: [hx, 0, hz], ry: -Math.PI / 2 - 0.35, expr: 'scared', act: slipAct, actT: localT, t},
      {who: 'bo', p: [-4.75, 0, 3.05], ry: 2.35, expr: 'scared', pose: 'gasp', talk: talk * 0.4, t},
      {who: 'mom', outfit: OUTFIT_MAI, p: [-4.25, 0, -0.25], ry: 0.15, expr: 'scared', pose: 'gasp', t},
      {who: 'milo', outfit: OUTFIT_CLOWN_TIT, p: [0.4, 0, 3.5], ry: -1.1, expr: 'wow', pose: 'gasp', t},
      {who: 'kid', outfit: OUTFIT_CLOWN_TUN, p: [1.4, 0, 3.2], ry: -1.2, expr: 'wow', pose: 'gasp', t},
    ];
  }

  if (sh === 'cake_1' || sh === 'duck_1') {
    // BẸP! 3-tier Strawberry Cake splats right onto Ông Hoàng's head + Top Hat flies + Rubber Duck lands on his nose (CHÍP!)
    const hasDuck = sh === 'duck_1' && shT > 0.9;
    const outfit = hasDuck ? OUTFIT_HOANG_DUCK : OUTFIT_HOANG_CAKE;
    const splatAct: ActKey[] = sh === 'cake_1' ? [
      {t: 0.0, armL: [1.6, 0.9, 0.7], armR: [1.6, 0.9, 0.7], chest: [0.35, 0, 0], yOff: -0.14, expr: 'wow'},
      {t: 0.8, armL: [0.5, 0.45, 0.8], armR: [0.5, 0.45, 0.8], chest: [0.05, 0, 0.04], yOff: 0, expr: 'wow'},
      {t: 2.4, armL: [0.12, 0.15, 0.25], armR: [0.12, 0.15, 0.25], chest: [0, 0, 0], yOff: 0, expr: 'neutral'},
      {t: 5.0, armL: [0.1, 0.12, 0.2], armR: [0.1, 0.12, 0.2], chest: [0, 0, 0], yOff: 0, expr: 'neutral'},
    ] : [
      {t: 0.0, armL: [0.1, 0.12, 0.2], armR: [0.1, 0.12, 0.2], head: [0, 0, 0], expr: 'neutral'},
      {t: 0.95, armL: [0.25, 0.25, 0.3], armR: [0.25, 0.25, 0.3], head: [0.16, 0, 0], yOff: -0.04, expr: 'wow', eye: [0, 0.45]},
      {t: 1.5, armL: [0.1, 0.12, 0.2], armR: [0.1, 0.12, 0.2], head: [0.06, 0, 0], yOff: 0, expr: 'neutral', eye: [0, 0.5]},
      {t: 4.3, armL: [0.1, 0.12, 0.2], armR: [0.1, 0.12, 0.2], head: [0.05, 0, 0], yOff: 0, expr: 'neutral', eye: [0, 0.5]},
    ];
    return [
      {who: 'dad', outfit, p: [-3.95, 0, 1.55], ry: 0.65, expr: 'neutral', act: splatAct, actT: shT, t},
      {who: 'bo', p: [-4.65, 0, 3.25], ry: 2.75, expr: 'wow', pose: 'gasp', talk: talk * 0.4, t},
      {who: 'mom', outfit: OUTFIT_MAI, p: [-4.15, 0, -0.35], ry: 0.15, expr: 'scared', pose: 'gasp', t},
      {who: 'milo', outfit: OUTFIT_CLOWN_TIT, p: [-1.4, 0, 3.1], ry: -1.0, expr: 'wow', pose: 'gasp', t},
      {who: 'kid', outfit: OUTFIT_CLOWN_TUN, p: [-0.8, 0, 1.8], ry: -1.5, expr: 'wow', pose: 'gasp', t},
    ];
  }

  if (sh === 'silence_1') {
    // Entire plaza holds its breath in dead silence! Everyone thinks he will explode!
    return [
      {who: 'dad', outfit: OUTFIT_HOANG_DUCK, p: [-3.95, 0, 1.55], ry: 0.65, expr: 'neutral', idle: 0.08, blink: false, t},
      {who: 'bo', p: [-4.65, 0, 3.25], ry: 2.75, expr: 'scared', pose: 'cower', talk: talk * 0.35, t},
      {who: 'mom', outfit: OUTFIT_MAI, p: [-4.15, 0, -0.35], ry: 0.15, expr: 'scared', pose: 'cower', t},
      {who: 'milo', outfit: OUTFIT_CLOWN_TIT, p: [-1.4, 0, 3.1], ry: -1.0, expr: 'scared', pose: 'cower', t},
      {who: 'kid', outfit: OUTFIT_CLOWN_TUN, p: [-0.8, 0, 1.8], ry: -1.5, expr: 'scared', pose: 'cower', t},
    ];
  }

  // =========================================================================
  // ACT 5: THE GLASS REFLECTION -> 100% BELLY LAUGH -> CONFETTI -> STATUE FINALE!
  // =========================================================================
  if (sh === 'mirror_1' || sh === 'mirror_2') {
    // Slowly turns toward the sparkling clean Bakery Glass Window at x = -5.65!
    const ry = sh === 'mirror_1' ? lerp(0.65, -Math.PI / 2, shT / 2.2) : -Math.PI / 2;
    return [
      {who: 'dad', outfit: OUTFIT_HOANG_DUCK, p: [-4.25, 0, 1.85], ry, expr: sh === 'mirror_2' ? 'wow' : 'neutral',
        lean: sh === 'mirror_2' ? 0.12 : 0.03, eyeX: 0, eyeY: 0, t},
      {who: 'bo', p: [-4.65, 0, 3.55], ry: 2.9, expr: 'worried', talk: talk * 0.45, t},
      {who: 'mom', outfit: OUTFIT_MAI, p: [-4.15, 0, -0.55], ry: 0.0, expr: 'worried', t},
      {who: 'milo', outfit: OUTFIT_CLOWN_TIT, p: [-2.2, 0, 4.1], ry: -2.4, expr: 'worried', t},
      {who: 'kid', outfit: OUTFIT_CLOWN_TUN, p: [-2.0, 0, -0.7], ry: -0.9, expr: 'worried', t},
    ];
  }

  if (sh === 'laugh_1' || sh === 'laugh_2') {
    // Shoulders start shaking... then he clutches his belly & ROARS with the purest 100% laugh of his life!
    const shakeAct: ActKey[] = [
      {t: 0.0, armL: [0.35, 0.18, 0.8], armR: [0.35, 0.18, 0.8], chest: [0.08, 0, 0.04], yOff: 0.02, expr: 'neutral'},
      {t: 0.3, armL: [0.45, 0.22, 0.9], armR: [0.45, 0.22, 0.9], chest: [0.14, 0, -0.05], yOff: 0.0, expr: 'smile'},
      {t: 0.65, armL: [0.6, 0.2, 1.1], armR: [0.6, 0.2, 1.1], chest: [0.22, 0, 0.06], yOff: 0.03, expr: 'grin'},
      {t: 1.1, armL: [0.75, 0.2, 1.25], armR: [0.75, 0.2, 1.25], chest: [0.3, 0, -0.06], yOff: 0.0, expr: 'laugh'},
    ];
    const bellyLaugh: ActKey[] = [
      {t: 0.0, armL: [0.85, 0.2, 1.45], armR: [0.85, 0.2, 1.45], chest: [0.4, 0.1, 0.08], head: [-0.28, 0, 0.1], yOff: 0.08, expr: 'laugh'},
      {t: 0.7, armL: [0.75, 0.18, 1.5], armR: [0.75, 0.18, 1.5], chest: [0.5, -0.12, -0.1], head: [0.08, 0, -0.1], yOff: -0.06, expr: 'laugh'},
      {t: 1.45, armL: [1.5, 0.65, 0.6], armR: [0.8, 0.2, 1.45], chest: [-0.12, 0.08, 0.08], head: [-0.36, 0, 0.08], yOff: 0.22, legL: [0.3, 0.5], expr: 'laugh'},
      {t: 2.3, armL: [0.85, 0.2, 1.45], armR: [0.85, 0.2, 1.45], chest: [0.46, -0.1, -0.08], head: [0.05, 0, -0.08], yOff: -0.05, expr: 'laugh'},
      {t: 3.2, armL: [0.8, 0.2, 1.45], armR: [1.6, 0.6, 0.5], chest: [-0.1, 0.1, 0.06], head: [-0.32, 0, 0.06], yOff: 0.18, legR: [0.3, 0.5], expr: 'laugh'},
      {t: 4.3, armL: [0.85, 0.2, 1.45], armR: [0.85, 0.2, 1.45], chest: [0.36, 0, 0], head: [-0.22, 0, 0], yOff: 0.08, expr: 'laugh'},
    ];
    return [
      {who: 'dad', outfit: OUTFIT_HOANG_DUCK, p: [-3.95, 0, 1.85], ry: sh === 'laugh_1' ? 0.55 : 1.05,
        expr: 'laugh', act: sh === 'laugh_1' ? shakeAct : bellyLaugh, actT: shT, t},
      {who: 'bo', p: [-4.65, 0, 3.35], ry: 2.55, expr: 'laugh', pose: 'cheer', talk: talk * 0.45, t},
      {who: 'mom', outfit: OUTFIT_MAI, p: [-4.1, 0, -0.2], ry: 0.35, expr: 'laugh', pose: 'cheer', t},
      {who: 'milo', outfit: OUTFIT_CLOWN_TIT, p: [-1.5, 0, 3.0], ry: -1.1, expr: 'laugh', act: clownDanceAct(1), actT: shT, t},
      {who: 'kid', outfit: OUTFIT_CLOWN_TUN, p: [-1.0, 0, 1.5], ry: -1.5, expr: 'laugh', act: clownDanceAct(-1), actT: shT, t},
    ];
  }

  if (sh === 'scan_100' || sh === 'confetti_1') {
    // TING TING TING! Rainbow Scanner shoots to 100% THÀNH CÔNG! Glass Dome opens & Candy Crown lands atop his cake head!
    const hasCrown = sh === 'confetti_1' && shT > 1.8;
    const cheerAct: ActKey[] = [
      {t: 0.0, armL: [1.9, 0.6, 0.3], armR: [1.9, 0.6, 0.3], yOff: 0.22, head: [-0.2, 0, 0], expr: 'laugh'},
      {t: 1.0, armL: [1.5, 0.4, 0.7], armR: [1.5, 0.4, 0.7], yOff: 0.0, head: [-0.12, 0, 0.06], expr: 'laugh'},
      {t: 2.1, armL: [2.1, 0.7, 0.2], armR: [2.1, 0.7, 0.2], yOff: 0.28, head: [-0.24, 0, -0.05], expr: 'laugh'},
      {t: 3.4, armL: [1.6, 0.5, 0.5], armR: [1.6, 0.5, 0.5], yOff: 0.06, head: [-0.1, 0, 0], expr: 'laugh'},
    ];
    return [
      {who: 'dad', outfit: hasCrown ? OUTFIT_HOANG_CROWN : OUTFIT_HOANG_DUCK, p: [0.35, 0, 2.55], ry: 0.2,
        expr: 'laugh', act: cheerAct, actT: shT, t},
      {who: 'bo', p: [-2.15, 0, 3.15], ry: 0.95, expr: 'laugh', pose: 'cheer', talk: talk * 0.5, t},
      {who: 'mom', outfit: OUTFIT_MAI, p: [-1.35, 0, 1.85], ry: 1.15, expr: 'laugh', pose: 'cheer', t},
      {who: 'milo', outfit: OUTFIT_CLOWN_TIT, p: [2.1, 0, 3.25], ry: -0.95, expr: 'laugh', act: clownDanceAct(1), actT: shT, t},
      {who: 'kid', outfit: OUTFIT_CLOWN_TUN, p: [2.45, 0, 1.9], ry: -1.35, expr: 'laugh', act: clownDanceAct(-1), actT: shT, t},
      {who: 'ben', outfit: OUTFIT_KHOA, p: [3.4, 0, 3.8], ry: -0.85, expr: 'neutral', idle: 0.05, blink: false, t}, // Still frozen from buying his car!
    ];
  }

  if (sh === 'end_freeze' || sh === 'end_happy') {
    // 1 second later -> FREEZE! Ông Hoàng becomes the happiest deadpan statue in town:
    // Strawberry cake on head + Yellow duck on nose + Golden Candy Crown gleaming on top!
    return [
      {who: 'dad', outfit: OUTFIT_HOANG_CROWN, p: [0.35, 0, 2.55], ry: 0.0,
        expr: 'neutral', idle: 0.02, blink: false,
        arms: {flex: 0.05, abd: 0.04, elbow: 0.08, k: 1}, t},
      {who: 'bo', p: [-1.45, 0, 3.25], ry: 0.72, expr: 'grin', pose: 'point', talk: talk * 0.55, t},
      {who: 'mom', outfit: OUTFIT_MAI, p: [-1.25, 0, 1.75], ry: 0.95, expr: 'laugh', pose: 'cheer', t},
      {who: 'milo', outfit: OUTFIT_CLOWN_TIT, p: [1.85, 0, 3.1], ry: -0.8, expr: 'laugh', pose: 'cheer', t},
      {who: 'kid', outfit: OUTFIT_CLOWN_TUN, p: [2.25, 0, 1.85], ry: -1.15, expr: 'grin', wave: 1, waveT: t, t},
      {who: 'zoe', outfit: OUTFIT_MIT, p: [-2.3, 0, 2.5], ry: 1.05, expr: 'laugh', pose: 'cheer', t},
    ];
  }

  // OUTRO: Bơ steps forward smiling warmly to the viewer, gesturing back at the happy plaza & banana peel!
  const outroAct: ActKey[] = [
    {t: 0.0, armR: [1.2, 0.5, 0.7], armL: [0.3, 0.15, 0.4], head: [0, 0.05, 0.04], expr: 'smile'},
    {t: 1.4, armR: [1.45, 0.4, 0.45], armL: [0.9, 0.35, 0.8], chest: [0.05, -0.08, 0], head: [-0.04, -0.05, -0.05], expr: 'grin'},
    {t: 2.8, armR: [1.6, 0.5, 0.3], armL: [0.5, 0.25, 0.6], chest: [0.02, 0.06, 0.03], head: [-0.05, 0.04, 0.04], expr: 'laugh'},
  ];
  return [
    {who: 'bo', p: [-1.85, 0, 3.55], ry: 0.15, expr: 'grin', talk, act: outroAct, actT: shT, t},
    {who: 'dad', outfit: OUTFIT_HOANG_CROWN, p: [0.35, 0, 2.55], ry: 0.0, expr: 'neutral', idle: 0.02, blink: false, t},
    {who: 'mom', outfit: OUTFIT_MAI, p: [-1.05, 0, 1.55], ry: 0.35, expr: 'laugh', wave: 0.85, waveT: t, t},
    {who: 'milo', outfit: OUTFIT_CLOWN_TIT, p: [1.75, 0, 2.95], ry: -0.45, expr: 'laugh', wave: 0.9, waveT: t + 0.3, t},
    {who: 'kid', outfit: OUTFIT_CLOWN_TUN, p: [2.15, 0, 1.75], ry: -0.6, expr: 'grin', pose: 'cheer', t},
  ];
};
