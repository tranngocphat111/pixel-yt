// Official Episode 03 — Bơ Ếch Xanh: "Mỗi Ngày Chỉ Được Đi Đúng 100 Bước Chân!"
// 85-Meter 5-Zone Adventure World with Dynamic Ankle LED Counters, Petrified Stone Feet & UPSIDE-DOWN HANDSTAND WALKING!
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
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 11.95, nStoryCars: 0};
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, u: number) => a + (b - a) * clamp01(u);

/** Exact ground elevation across all 85 meters (Zones 1-2: y=0, Zone 3 Stairs: y=0..3.0, Zones 4-5: y=3.0) */
export function groundY(x: number): number {
  if (x <= -1.0) return 0;
  if (x >= 13.0) return 3.0;
  return ((x + 1.0) / 14.0) * 3.0;
}

// 100% BRAND-NEW EPISODE 03 CAST OUTFITS (ZERO Ep 1/2 reuse!)
const mkSoc = (led: string, stoneFeet = false): BlockyOutfit => ({
  style: 'sport', shirt: '#f97316', shirtAccent: '#ffffff', pants: '#1e3a8a', shoe: '#ffffff',
  hat: 'cap', hatColor: '#0ea5e9', hairColor: '#2d1a10', ankleLed: led, stoneFeet,
});
const mkVinh = (led: string, stoneFeet = false): BlockyOutfit => ({
  style: 'sport', shirt: '#dc2626', shirtAccent: '#181820', pants: '#111827', shoe: '#ef4444',
  hat: 'none', hairColor: '#1f1612', sunglasses: true, ankleLed: led, stoneFeet,
});
const mkGoon1 = (led: string, stoneFeet = false): BlockyOutfit => ({
  style: 'casual', shirt: '#b91c1c', shirtAccent: '#facc15', pants: '#1f2937', shoe: '#181820',
  hat: 'cap', hatColor: '#181820', hairColor: '#3a2314', ankleLed: led, stoneFeet,
});
const mkGoon2 = (led: string, stoneFeet = false): BlockyOutfit => ({
  style: 'casual', shirt: '#991b1b', shirtAccent: '#facc15', pants: '#1f2937', shoe: '#181820',
  hat: 'none', hairColor: '#451a03', ankleLed: led, stoneFeet,
});
const mkCitizen = (shirt: string, led: string, stoneFeet = false): BlockyOutfit => ({
  style: 'casual', shirt, shirtAccent: '#ffffff', pants: '#334155', shoe: '#ffffff',
  hat: 'sunhat', hatColor: '#fde047', hairColor: '#4a3222', ankleLed: led, stoneFeet,
});
const mkHost = (): BlockyOutfit => ({
  style: 'baker', shirt: '#ec4899', shirtAccent: '#fef08a', pants: '#4c1d95', shoe: '#ffffff',
  hat: 'beret', hatColor: '#facc15', hairColor: '#2c1c14', ankleLed: '#22c55e',
});

/** Carry Birthday Cake Box with both hands in front of chest! */
function carryCakeAct(expr: BlockyP['expr'] = 'grin'): ActKey[] {
  return [
    {t: 0.0, armL: [1.05, 0.08, 0.85], armR: [1.05, 0.08, 0.85], chest: [0.05, 0, 0], expr},
    {t: 1.5, armL: [1.12, 0.06, 0.88], armR: [1.12, 0.06, 0.88], chest: [0.07, 0.04, 0], expr},
  ];
}

/** Skateboarding dynamic crouch & lean! */
function skateAct(expr: BlockyP['expr'] = 'grin'): ActKey[] {
  return [
    {t: 0.0, armL: [0.95, 0.15, 0.85], armR: [0.95, 0.15, 0.85], chest: [0.16, 0.12, 0.06], legL: [0.22, 0.35], legR: [-0.15, 0.25], expr},
    {t: 1.0, armL: [1.02, 0.12, 0.88], armR: [1.02, 0.12, 0.88], chest: [0.2, -0.08, -0.05], legL: [0.18, 0.3], legR: [-0.12, 0.28], expr},
  ];
}

/** Vinh kicks Sóc's skateboard mid-slope! */
function kickAct(): ActKey[] {
  return [
    {t: 0.0, armL: [0.6, 0.4, 0.4], armR: [-0.4, 0.4, 0.4], chest: [-0.08, 0.2, 0], legR: [-0.4, 0.5], expr: 'grin'},
    {t: 1.4, armL: [-0.5, 0.5, 0.3], armR: [0.8, 0.5, 0.3], chest: [0.16, -0.35, -0.1], legR: [1.15, 0.12], expr: 'laugh'},
    {t: 2.8, armL: [0.4, 0.3, 0.4], armR: [0.4, 0.3, 0.4], chest: [0.05, 0, 0], legR: [0.1, 0.1], expr: 'laugh'},
  ];
}

/** Stone-frozen shock pose (Vinh & crew trapped as grey stone statues!) */
function stoneShockAct(): ActKey[] {
  return [
    {t: 0.0, armL: [1.5, 0.55, 0.7], armR: [1.5, 0.55, 0.7], chest: [-0.18, 0.08, 0.06], expr: 'scared'},
    {t: 1.5, armL: [1.3, 0.4, 1.05], armR: [1.3, 0.4, 1.05], chest: [0.08, -0.08, -0.04], expr: 'sad'},
  ];
}

export const BLOCKY = (f: number): BlockyP[] => {
  const t = f / 30;
  const sh = shotAt(f).name;
  const shT = Math.max(0, t - (R[sh] ?? 0));
  const talk = MOUTH[Math.min(Math.max(0, Math.round(f)), MOUTH.length - 1)] ?? 0;

  // =========================================================================
  // ZONE 1: PHỐ CÁP TREO & QUẢNG TRƯỜNG ĐẾM BƯỚC (x = -34..-20)
  // =========================================================================
  if (sh === 'hook_rule' || sh === 'price_stone' || sh === 'world_commute') {
    const stoneNow = sh === 'price_stone' && shT > 1.8;
    const skateX = sh === 'world_commute' ? lerp(-31.5, -21.5, shT / 5.5) : -29.2;
    return [
      {who: 'ben', outfit: mkCitizen('#38bdf8', stoneNow ? '#ef4444' : '#facc15', stoneNow),
        p: [-26.2, 0, 0.6], ry: 0.18, expr: stoneNow ? 'scared' : 'worried',
        act: stoneNow ? stoneShockAct() : undefined, actT: shT, t},
      {who: 'lily', outfit: mkCitizen('#f472b6', '#22c55e', false),
        p: [skateX, 0.18, 1.3], ry: Math.PI / 2, expr: 'laugh', act: skateAct('laugh'), actT: shT, t},
      {who: 'milo', outfit: mkCitizen('#a855f7', '#22c55e', false),
        p: [-23.4, 0, -0.4], ry: -0.45, expr: 'smile', pose: 'point', t},
      {who: 'bo', p: [-14.5, 0, -1.8], ry: 0.15, expr: 'smile', wave: 0.6, waveT: t, talk: talk * 0.4, t},
    ];
  }

  // =========================================================================
  // ZONE 2: CHỢ VÁN TRƯỢT & TIỆM BÁNH MẬT (x = -18..-3)
  // =========================================================================
  if (sh === 'bo_intro' || sh === 'soc_order' || sh === 'soc_twelve' || sh === 'vinh_taunt') {
    const socX = sh === 'soc_order' ? lerp(-7.5, -12.8, shT / 3.2) : -12.8;
    const vinhX = sh === 'vinh_taunt' ? lerp(-18.2, -9.8, shT / 2.6) : -21.0;
    return [
      {who: 'bo', p: [-14.5, 0, -1.75], ry: 0.25, expr: sh === 'soc_twelve' ? 'wow' : 'smile',
        pose: sh === 'bo_intro' ? 'point' : (sh === 'soc_twelve' ? 'gasp' : undefined), talk, t},
      {who: 'kid', outfit: mkSoc(sh === 'soc_twelve' || sh === 'vinh_taunt' ? '#ef4444' : '#facc15', false),
        p: [socX, 0, 0.75], ry: sh === 'vinh_taunt' ? Math.PI / 2 - 0.3 : -0.35,
        walk: sh === 'soc_order' && shT < 3.2 ? (socX + 7.5) / -0.48 : 0, stride: sh === 'soc_order' && shT < 3.2 ? 0.9 : 0,
        act: carryCakeAct(sh === 'soc_twelve' ? 'worried' : 'smile'), actT: shT, expr: sh === 'soc_twelve' ? 'worried' : 'smile', t},
      ...(sh === 'vinh_taunt' ? [
        {who: 'dad' as const, outfit: mkVinh('#22c55e', false), p: [vinhX, 0.18, 1.35] as [number, number, number], ry: -Math.PI / 2 + 0.35, expr: 'laugh' as const, pose: 'hips' as const, t},
        {who: 'ben' as const, outfit: mkGoon1('#22c55e', false), p: [vinhX - 1.3, 0.18, 0.4] as [number, number, number], ry: -0.6, expr: 'grin' as const, t},
        {who: 'milo' as const, outfit: mkGoon2('#22c55e', false), p: [vinhX - 1.5, 0.18, 1.9] as [number, number, number], ry: -0.9, expr: 'grin' as const, t},
      ] : []),
    ];
  }

  // =========================================================================
  // ZONE 2 -> ZONE 3: RACE START, SABOTAGE, CRACK & PARKOUR UP STAIRS (x = -10..+13)
  // =========================================================================
  if (sh === 'race_start') {
    const sx = lerp(-12.0, -1.5, shT / 5.2);
    const vx = lerp(-9.5, -0.5, shT / 5.2);
    return [
      {who: 'kid', outfit: mkSoc('#ef4444', false), p: [sx, groundY(sx) + 0.18, 0.5], ry: Math.PI / 2, act: skateAct('grin'), actT: shT, expr: 'grin', t},
      {who: 'dad', outfit: mkVinh('#22c55e', false), p: [vx, groundY(vx) + 0.18, -0.9], ry: Math.PI / 2, act: skateAct('angry'), actT: shT, expr: 'angry', t},
      {who: 'ben', outfit: mkGoon1('#22c55e', false), p: [vx - 1.6, groundY(vx - 1.6) + 0.18, -1.3], ry: Math.PI / 2, act: skateAct('grin'), actT: shT, expr: 'grin', t},
      {who: 'bo', p: [-14.2, 0, -1.5], ry: 1.3, expr: 'wow', pose: 'cheer', talk: talk * 0.4, t},
    ];
  }

  if (sh === 'vinh_sabotage' || sh === 'board_crack') {
    const sx = sh === 'vinh_sabotage' ? lerp(0.5, 3.8, shT / 4.2) : lerp(3.8, 5.2, shT / 3.8);
    const vx = sh === 'vinh_sabotage' ? lerp(1.2, 4.2, shT / 4.2) : lerp(4.8, 8.2, shT / 3.8);
    const onBoard = sh === 'vinh_sabotage';
    return [
      {who: 'kid', outfit: mkSoc('#ef4444', false),
        p: [sx, groundY(sx) + (onBoard ? 0.18 : 0), 0.7], ry: Math.PI / 2 - 0.15,
        walk: !onBoard ? (sx - 3.8) / 0.42 : 0, stride: !onBoard ? 1.1 : 0,
        act: onBoard ? skateAct('worried') : carryCakeAct('scared'), actT: shT, expr: onBoard ? 'worried' : 'scared', t},
      {who: 'dad', outfit: mkVinh('#22c55e', false),
        p: [vx, groundY(vx) + (onBoard ? 0.18 : 0), -0.45], ry: Math.PI / 2 + (onBoard ? 0.3 : 0),
        walk: !onBoard ? (vx - 4.8) / 0.52 : 0, stride: !onBoard ? 1.4 : 0, run: !onBoard ? 1 : 0,
        act: onBoard ? kickAct() : undefined, actT: shT, expr: 'laugh', t},
      {who: 'ben', outfit: mkGoon1('#22c55e', false), p: [vx - 1.3, groundY(vx - 1.3), -1.4], ry: Math.PI / 2, walk: shT * 3.2, stride: 1.35, run: 1, expr: 'laugh', t},
      {who: 'milo', outfit: mkGoon2('#22c55e', false), p: [vx - 2.1, groundY(vx - 2.1), 1.6], ry: Math.PI / 2, walk: shT * 3.1, stride: 1.35, run: 1, expr: 'grin', t},
    ];
  }

  if (sh === 'vinh_sprint' || sh === 'soc_parkour') {
    const vx = sh === 'vinh_sprint' ? lerp(6.8, 12.8, shT / 4.5) : 15.0;
    const sx = sh === 'vinh_sprint' ? 5.3 : lerp(5.4, 12.4, shT / 5.5);
    // In soc_parkour, Sóc hops playfully across the raised wooden crates & handrail (y + 0.95 + hop arc!) NEVER touching stone stairs!
    const parkourHop = sh === 'soc_parkour' ? 0.88 + Math.abs(Math.sin(shT * 3.6)) * 0.45 : 0;
    const socZ = sh === 'soc_parkour' ? -1.85 : 0.7;
    return [
      {who: 'dad', outfit: mkVinh('#facc15', false), p: [vx, groundY(vx), 0.2], ry: Math.PI / 2, walk: shT * 4.2, stride: 1.4, run: 1, expr: 'laugh', t},
      {who: 'ben', outfit: mkGoon1('#facc15', false), p: [vx - 1.4, groundY(vx - 1.4), -0.9], ry: Math.PI / 2, walk: shT * 4.0, stride: 1.4, run: 1, expr: 'grin', t},
      {who: 'milo', outfit: mkGoon2('#facc15', false), p: [vx - 1.7, groundY(vx - 1.7), 1.15], ry: Math.PI / 2, walk: shT * 4.1, stride: 1.4, run: 1, expr: 'grin', t},
      {who: 'kid', outfit: mkSoc('#ef4444', false), p: [sx, groundY(sx) + parkourHop, socZ], ry: Math.PI / 2,
        act: carryCakeAct(sh === 'soc_parkour' ? 'grin' : 'worried'), actT: shT, expr: sh === 'soc_parkour' ? 'grin' : 'worried', t},
      {who: 'bo', p: [-1.6, 0, 1.45], ry: 1.15, expr: 'worried', pose: 'gasp', talk: talk * 0.45, t},
    ];
  }

  // =========================================================================
  // ZONE 4: CÂY CẦU TREO GIÓ TRÊN HẺM XANH (x = +14..+28, y = 3.0)
  // =========================================================================
  if (sh === 'bridge_wind' || sh === 'bridge_99') {
    const sx = sh === 'bridge_wind' ? lerp(15.2, 20.5, shT / 5.0) : lerp(20.5, 25.8, shT / 5.5);
    const swayY = Math.sin(t * 5.2) * 0.06;
    const bridgeHover = sh === 'bridge_wind' ? 0.42 : 0.0;
    return [
      {who: 'kid', outfit: mkSoc('#ef4444', false),
        p: [sx, 3.0 + swayY + bridgeHover, Math.sin(t * 4.0) * 0.25], ry: Math.PI / 2,
        walk: sh === 'bridge_99' ? shT * 3.0 : 0, stride: sh === 'bridge_99' ? 1.1 : 0,
        act: carryCakeAct('scared'), actT: shT, expr: 'scared', t},
      {who: 'dad', outfit: mkVinh('#facc15', false), p: [lerp(24.5, 31.0, shT / 5.5), 3.0, 0.2], ry: Math.PI / 2, walk: shT * 4.2, stride: 1.4, run: 1, expr: 'laugh', t},
      {who: 'ben', outfit: mkGoon1('#facc15', false), p: [lerp(23.5, 29.8, shT / 5.5), 3.0, -0.9], ry: Math.PI / 2, walk: shT * 4.1, stride: 1.4, run: 1, expr: 'grin', t},
    ];
  }

  // =========================================================================
  // ZONE 5: ĐỈNH ĐỒI THÁP CHUÔNG MẶT TRỜI (x = +29..+45, y = 3.0)
  // =========================================================================
  if (sh === 'hill_clock' || sh === 'vinh_close' || sh === 'vinh_stone' || sh === 'bo_watch' || sh === 'soc_idea') {
    const frozen = sh === 'vinh_stone' || sh === 'bo_watch' || sh === 'soc_idea';
    const vx = sh === 'hill_clock' ? lerp(32.0, 35.0, shT / 4.2) : (sh === 'vinh_close' ? lerp(35.0, 36.8, shT / 3.2) : 36.8);
    const sx = sh === 'hill_clock' ? lerp(28.5, 30.8, shT / 4.2) : 31.0;
    return [
      {who: 'kid', outfit: mkSoc('#ef4444', false), p: [sx, 3.0, 0.4], ry: Math.PI / 2 - 0.15,
        act: carryCakeAct(sh === 'soc_idea' && shT > 2.2 ? 'grin' : 'worried'), actT: shT,
        expr: sh === 'soc_idea' && shT > 2.2 ? 'grin' : 'worried', t},
      {who: 'dad', outfit: mkVinh(frozen ? '#ef4444' : '#facc15', frozen), p: [vx, 3.0, -0.2], ry: Math.PI / 2,
        walk: !frozen ? shT * 4.2 : 0, stride: !frozen ? 1.4 : 0, run: !frozen ? 1 : 0,
        act: frozen ? stoneShockAct() : undefined, actT: shT, expr: frozen ? 'scared' : 'laugh', t},
      {who: 'ben', outfit: mkGoon1(frozen ? '#ef4444' : '#facc15', frozen), p: [vx - 1.1, 3.0, -1.25], ry: Math.PI / 2,
        walk: !frozen ? shT * 4.0 : 0, stride: !frozen ? 1.35 : 0, run: !frozen ? 1 : 0,
        act: frozen ? stoneShockAct() : undefined, actT: shT, expr: frozen ? 'scared' : 'grin', t},
      {who: 'milo', outfit: mkGoon2(frozen ? '#ef4444' : '#facc15', frozen), p: [vx - 0.9, 3.0, 1.1], ry: Math.PI / 2,
        walk: !frozen ? shT * 4.1 : 0, stride: !frozen ? 1.35 : 0, run: !frozen ? 1 : 0,
        act: frozen ? stoneShockAct() : undefined, actT: shT, expr: frozen ? 'scared' : 'grin', t},
      {who: 'bo', p: [29.4, 3.0, 1.85], ry: 1.15, expr: 'wow', pose: sh === 'bo_watch' ? 'gasp' : undefined, talk, t},
      {who: 'lily', outfit: mkHost(), p: [40.8, 3.0, 0.0], ry: -Math.PI / 2, expr: 'worried', pose: 'gasp', t},
    ];
  }

  // HERO CLIMAX TWIST: UPSIDE-DOWN HANDSTAND WALKING PAST PETRIFIED STATUES!!
  if (sh === 'handstand_flip' || sh === 'handstand_walk' || sh === 'pass_statues') {
    const flipK = sh === 'handstand_flip' ? clamp01((shT - 1.5) / 0.9) : 1.0;
    const sx = sh === 'handstand_flip'
      ? 31.2
      : (sh === 'handstand_walk' ? lerp(31.2, 35.4, shT / 5.2) : lerp(35.4, 39.2, shT / 5.0));
    const hsPhase = sh === 'handstand_flip' ? 0.1 : (shT * 3.8);
    return [
      {who: 'kid', outfit: mkSoc('#ef4444', false), p: [sx, 3.0, 1.0], ry: Math.PI / 2,
        handstand: hsPhase, handstandK: flipK, expr: 'laugh', t},
      {who: 'dad', outfit: mkVinh('#ef4444', true), p: [36.8, 3.0, -0.95], ry: Math.PI / 2 + 0.55, expr: 'wow', pose: 'gasp', t},
      {who: 'ben', outfit: mkGoon1('#ef4444', true), p: [35.4, 3.0, -1.75], ry: Math.PI / 2 + 0.4, expr: 'scared', pose: 'gasp', t},
      {who: 'milo', outfit: mkGoon2('#ef4444', true), p: [34.4, 3.0, -1.25], ry: Math.PI / 2 + 0.5, expr: 'wow', pose: 'gasp', t},
      {who: 'bo', p: [29.8, 3.0, 1.85], ry: 1.25, expr: 'laugh', pose: 'cheer', talk: talk * 0.5, t},
      {who: 'lily', outfit: mkHost(), p: [40.8, 3.0, 0.0], ry: -Math.PI / 2, expr: 'laugh', pose: 'cheer', t},
    ];
  }

  // FINISH BELL (12:00 BOONG!), AFTERMATH & OUTRO RULE!
  const socStone = sh === 'aftermath_laugh' || sh === 'outro_rule';
  const landK = sh === 'finish_bell' ? clamp01(1.0 - shT / 1.1) : 0;
  return [
    {who: 'kid', outfit: mkSoc('#ef4444', socStone), p: [39.6, 3.0, 0.2], ry: sh === 'finish_bell' ? Math.PI / 2 : 0.25,
      handstand: landK > 0.02 ? 0.2 : undefined, handstandK: landK,
      expr: 'laugh', pose: landK <= 0.02 ? 'cheer' : undefined, t},
    {who: 'lily', outfit: mkHost(), p: [41.2, 3.0, 0.0], ry: -0.6, expr: 'laugh', pose: 'cheer', t},
    {who: 'bo', p: [38.2, 3.0, 1.35], ry: 0.2, expr: 'grin', wave: 0.95, waveT: t, talk, t},
    // Vinh & crew stuck frozen as grumpy grey stone statues behind the party!
    {who: 'dad', outfit: mkVinh('#ef4444', true), p: [35.6, 3.0, -0.75], ry: 0.35, expr: 'sad', pose: 'cross', t},
    {who: 'ben', outfit: mkGoon1('#ef4444', true), p: [34.4, 3.0, -1.45], ry: 0.45, expr: 'sad', t},
    {who: 'milo', outfit: mkGoon2('#ef4444', true), p: [34.7, 3.0, 1.65], ry: -0.35, expr: 'sad', t},
  ];
};
