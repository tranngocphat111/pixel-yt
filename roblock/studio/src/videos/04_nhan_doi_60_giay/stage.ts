// Official Episode 04 — Bơ Ếch Xanh: "Tặng Đi Nhận Gấp Đôi, Cướp Giật Mất Gấp Đôi!"
// 85-Meter 5-Zone Sunlit Floating Market, Giant Balance Scales, Ancient Coin Vault & 60s Hourglass Square!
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
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10.5, nStoryCars: 0};
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, u: number) => a + (b - a) * clamp01(u);

// 100% BRAND-NEW EPISODE 04 CAST OUTFITS (ZERO Ep 1/2/3 reuse!)
const mkMit = (): BlockyOutfit => ({
  style: 'baker', shirt: '#ef4444', shirtAccent: '#facc15', pants: '#1d4ed8', shoe: '#ffffff',
  hat: 'beret', hatColor: '#dc2626', hairColor: '#2d1910',
});
const mkBoss = (): BlockyOutfit => ({
  style: 'suit', shirt: '#6d28d9', shirtAccent: '#facc15', pants: '#1e1b4b', shoe: '#0f172a',
  hat: 'tophat', hatColor: '#1e1b4b', hairColor: '#1f1612', sunglasses: true,
});
const mkGau = (): BlockyOutfit => ({
  style: 'casual', shirt: '#0f766e', shirtAccent: '#facc15', pants: '#1f2937', shoe: '#111827',
  hat: 'cap', hatColor: '#134e4a', hairColor: '#3a2214',
});
const mkCo = (): BlockyOutfit => ({
  style: 'casual', shirt: '#9f1239', shirtAccent: '#fde047', pants: '#1f2937', shoe: '#111827',
  hat: 'none', hairColor: '#451a03',
});
const mkGrandma = (): BlockyOutfit => ({
  style: 'baker', shirt: '#fb7185', shirtAccent: '#fef3c7', pants: '#7c2d12', shoe: '#78350f',
  hat: 'sunhat', hatColor: '#fde047', hairColor: '#d1d5db',
});
const mkHarborKid = (shirt = '#0ea5e9'): BlockyOutfit => ({
  style: 'casual', shirt, shirtAccent: '#ffffff', pants: '#334155', shoe: '#ffffff',
  hat: 'cap', hatColor: '#f97316', hairColor: '#29170f',
});

/** Hold/offer prop tray forward */
function holdOfferAct(expr: BlockyP['expr'] = 'smile'): ActKey[] {
  return [
    {t: 0.0, armL: [1.0, 0.1, 0.75], armR: [1.0, 0.1, 0.75], chest: [0.06, 0, 0], expr},
    {t: 1.5, armL: [1.1, 0.08, 0.8], armR: [1.1, 0.08, 0.8], chest: [0.08, 0.05, 0], expr},
  ];
}

/** Bá Hộ Râu slams heavy boulder down onto Mít's counter! */
function slamRockAct(): ActKey[] {
  return [
    {t: 0.0, armL: [2.2, 0.2, 0.3], armR: [2.2, 0.2, 0.3], chest: [-0.14, 0, 0], expr: 'grin'},
    {t: 1.6, armL: [0.9, 0.1, 0.4], armR: [0.9, 0.1, 0.4], chest: [0.22, 0, 0], expr: 'laugh'},
    {t: 3.0, armL: [0.3, 0.5, 0.8], armR: [0.3, 0.5, 0.8], chest: [-0.06, 0.1, 0], expr: 'laugh'},
  ];
}

/** Panic dangling in mid-air tied to 40 giant balloons! */
function skyFlailAct(): ActKey[] {
  return [
    {t: 0.0, armL: [2.4, 0.5, 0.3], armR: [2.1, -0.4, 0.3], legL: [0.65, 0.5], legR: [-0.55, 0.4], chest: [0.08, 0.15, 0.1], expr: 'scared'},
    {t: 0.45, armL: [2.0, -0.4, 0.3], armR: [2.5, 0.5, 0.3], legL: [-0.55, 0.4], legR: [0.65, 0.5], chest: [-0.08, -0.15, -0.1], expr: 'scared'},
    {t: 0.9, armL: [2.4, 0.5, 0.3], armR: [2.1, -0.4, 0.3], legL: [0.65, 0.5], legR: [-0.55, 0.4], chest: [0.08, 0.15, 0.1], expr: 'scared'},
  ];
}

/** Mít raises her hand holding the sparkling balloon cluster high! */
function holdBalloonAct(expr: BlockyP['expr'] = 'grin'): ActKey[] {
  return [
    {t: 0.0, armL: [0.25, 0.4, 0.5], armR: [2.1, 0.15, 0.25], chest: [-0.04, 0.08, 0], expr},
    {t: 1.4, armL: [0.3, 0.45, 0.55], armR: [2.25, 0.12, 0.2], chest: [-0.06, -0.06, 0], expr},
  ];
}

/** Helper: compute current sky-launch height for Bá Hộ Râu + Gấu + Cò during finale */
export function bossFlyState(sh: string, shT: number, t: number) {
  if (sh === 'boss_fly') {
    const u = clamp01(shT / 3.6);
    const y = lerp(0.0, 9.2, 1 - Math.pow(1 - u, 2)) + Math.sin(t * 2.8) * 0.25;
    return {flying: true, y, spin: t * 1.4, x: 35.8 + Math.sin(t * 1.2) * 0.65, z: -0.6 + Math.cos(t * 1.1) * 0.45};
  }
  if (sh === 'mit_share' || sh === 'outro_rule') {
    return {flying: true, y: 9.8 + Math.sin(t * 2.2) * 0.35, spin: t * 1.1, x: 36.2 + Math.sin(t * 0.9) * 0.8, z: -1.4};
  }
  return {flying: false, y: 0, spin: 0, x: 35.2, z: 0.4};
}

export const BLOCKY = (f: number): BlockyP[] => {
  const t = f / 30;
  const sh = shotAt(f).name;
  const shT = Math.max(0, t - (R[sh] ?? 0));
  const talk = MOUTH[Math.min(Math.max(0, Math.round(f)), MOUTH.length - 1)] ?? 0;

  // =========================================================================
  // ZONE 1: CẢNG CHỢ NỔI & CẦU GỖ NẮNG VÀNG (x = -33..-22)
  // =========================================================================
  if (sh === 'hook_rule' || sh === 'demo_gift' || sh === 'price_steal') {
    const crushed = sh === 'price_steal' && shT > 4.2;
    return [
      {who: 'mom', outfit: mkGrandma(), p: [-29.4, 0, 0.3], ry: 0.72,
        act: holdOfferAct(sh === 'demo_gift' && shT > 4.4 ? 'laugh' : 'smile'), actT: shT,
        expr: sh === 'demo_gift' && shT > 4.4 ? 'laugh' : 'smile', t},
      {who: 'kid', outfit: mkHarborKid('#0ea5e9'), p: [-27.4, 0, 0.6], ry: -0.78,
        expr: sh === 'demo_gift' ? 'laugh' : 'smile', pose: sh === 'demo_gift' ? 'cheer' : undefined, t},
      {who: 'milo', outfit: mkCo(), p: [-24.5, 0, 0.7], ry: -0.35,
        expr: crushed ? 'scared' : 'grin', pose: crushed ? 'gasp' : 'hips',
        act: crushed ? skyFlailAct() : undefined, actT: shT % 0.9, t},
      {who: 'bo', p: [40.4, 0, 1.1], ry: 0.15, expr: 'smile', wave: 0.7, waveT: t, talk: talk * 0.5, t},
    ];
  }

  // =========================================================================
  // ZONE 5 (Bơ intro at 60s Hourglass Tower) & ZONE 2 (Mít's Honey Donut Street)
  // =========================================================================
  if (sh === 'bo_intro' || sh === 'mit_bakery') {
    return [
      {who: 'bo', p: [40.2, 0, 1.0], ry: 0.22, expr: 'grin', pose: sh === 'bo_intro' ? 'cheer' : undefined, wave: 0.8, waveT: t, talk, t},
      {who: 'lily', outfit: mkMit(), p: [-14.2, 0, -1.55], ry: 0.18,
        act: holdOfferAct('laugh'), actT: shT, expr: 'laugh', t},
      {who: 'kid', outfit: mkHarborKid('#38bdf8'), p: [-12.3, 0, 0.75], ry: -0.75, expr: 'laugh', pose: 'cheer', t},
      {who: 'mom', outfit: mkGrandma(), p: [-15.9, 0, 0.85], ry: 0.65, expr: 'smile', t},
    ];
  }

  // =========================================================================
  // ZONE 2 -> ZONE 3: BÁ HỘ RÂU ARRIVES, ROCK TRICK & CHEST STEAL!
  // =========================================================================
  if (sh === 'boss_arrive' || sh === 'rock_trick') {
    const bx = sh === 'boss_arrive' ? lerp(-6.5, -11.6, shT / 3.2) : -11.8;
    return [
      {who: 'lily', outfit: mkMit(), p: [-14.2, 0, -1.5], ry: 0.45,
        expr: sh === 'rock_trick' ? 'wow' : 'worried', pose: sh === 'rock_trick' ? 'gasp' : undefined, t},
      {who: 'dad', outfit: mkBoss(), p: [bx, 0, 0.3], ry: -Math.PI / 2 + 0.3,
        walk: sh === 'boss_arrive' && shT < 3.2 ? (bx + 6.5) / -0.5 : 0, stride: sh === 'boss_arrive' && shT < 3.2 ? 1.1 : 0,
        act: sh === 'rock_trick' ? slamRockAct() : undefined, actT: shT, expr: 'laugh', t},
      {who: 'ben', outfit: mkGau(), p: [bx + 1.5, 0, 1.2], ry: -1.1, expr: 'grin', pose: 'hips', t},
      {who: 'milo', outfit: mkCo(), p: [bx + 1.8, 0, -0.7], ry: -1.3, expr: 'grin', t},
      {who: 'bo', p: [-16.6, 0, 1.35], ry: 0.95, expr: 'worried', talk: talk * 0.4, t},
    ];
  }

  if (sh === 'chest_steal') {
    const cartX = lerp(-10.5, 5.5, shT / 5.4);
    return [
      {who: 'lily', outfit: mkMit(), p: [-13.6, 0, -1.1], ry: Math.PI / 2 - 0.15, expr: 'scared', pose: 'gasp', t},
      {who: 'dad', outfit: mkBoss(), p: [cartX, 0.55, 0.3], ry: Math.PI / 2, expr: 'laugh', pose: 'cheer', t},
      {who: 'ben', outfit: mkGau(), p: [cartX + 2.2, 0, -0.45], ry: Math.PI / 2, walk: shT * 4.2, stride: 1.4, run: 1, expr: 'grin', t},
      {who: 'milo', outfit: mkCo(), p: [cartX + 2.2, 0, 1.05], ry: Math.PI / 2, walk: shT * 4.2, stride: 1.4, run: 1, expr: 'grin', t},
      {who: 'bo', p: [-16.2, 0, 1.4], ry: 1.2, expr: 'wow', pose: 'gasp', talk: talk * 0.4, t},
    ];
  }

  // =========================================================================
  // ZONE 3 -> ZONE 4: ALARM CHASE, MÍT CALM, BALLOON SHORTCUT & BAIT!
  // =========================================================================
  if (sh === 'alarm_chase') {
    const cartX = lerp(5.5, 19.2, shT / 6.2);
    return [
      {who: 'dad', outfit: mkBoss(), p: [cartX, 0.55, 0.3], ry: Math.PI / 2, expr: 'laugh', pose: 'point', t},
      {who: 'ben', outfit: mkGau(), p: [cartX + 2.2, 0, -0.45], ry: Math.PI / 2, walk: shT * 4.4, stride: 1.45, run: 1, expr: 'grin', t},
      {who: 'milo', outfit: mkCo(), p: [cartX + 2.2, 0, 1.05], ry: Math.PI / 2, walk: shT * 4.4, stride: 1.45, run: 1, expr: 'grin', t},
      {who: 'lily', outfit: mkMit(), p: [-8.5, 0, 0.4], ry: Math.PI / 2, expr: 'worried', t},
      {who: 'bo', p: [39.5, 0, 1.25], ry: -1.1, expr: 'worried', pose: 'gasp', talk, t},
    ];
  }

  if (sh === 'mit_calm' || sh === 'balloon_shortcut') {
    const mx = sh === 'mit_calm' ? -6.6 : lerp(-6.6, 22.8, shT / 5.0);
    const my = sh === 'balloon_shortcut' ? Math.sin(clamp01(shT / 5.0) * Math.PI) * 1.45 + Math.abs(Math.sin(shT * 3.8)) * 0.45 : 0;
    const cartX = sh === 'mit_calm' ? 19.2 : lerp(19.2, 23.2, shT / 5.0);
    return [
      {who: 'lily', outfit: mkMit(), p: [mx, my, 0.55], ry: Math.PI / 2,
        walk: sh === 'balloon_shortcut' ? shT * 4.0 : 0, stride: sh === 'balloon_shortcut' ? 1.2 : 0,
        act: holdBalloonAct('grin'), actT: shT, expr: 'grin', t},
      {who: 'dad', outfit: mkBoss(), p: [cartX, 0.55, 0.3], ry: Math.PI / 2, expr: 'laugh', t},
      {who: 'ben', outfit: mkGau(), p: [cartX + 2.1, 0, -0.45], ry: Math.PI / 2, walk: shT * 3.2, stride: 1.2, expr: 'grin', t},
      {who: 'milo', outfit: mkCo(), p: [cartX + 2.1, 0, 1.05], ry: Math.PI / 2, walk: shT * 3.2, stride: 1.2, expr: 'grin', t},
      {who: 'bo', p: [39.5, 0, 1.25], ry: -1.1, expr: 'wow', talk: talk * 0.4, t},
    ];
  }

  // =========================================================================
  // ZONE 4 -> ZONE 5: MÍT BAITS, BOSS GRABS BALLOONS & COUNTDOWN TO ZERO!
  // =========================================================================
  if (sh === 'mit_bait' || sh === 'boss_grab' || sh === 'countdown_zero') {
    const grabbed = sh === 'boss_grab' && shT > 2.2 || sh === 'countdown_zero';
    const bx = sh === 'mit_bait' ? 23.5 : (sh === 'boss_grab' ? lerp(23.5, 34.8, shT / 5.6) : 35.2);
    const mx = sh === 'countdown_zero' ? 30.8 : 26.8;
    return [
      {who: 'lily', outfit: mkMit(), p: [mx, 0, 0.85], ry: sh === 'mit_bait' ? -Math.PI / 2 + 0.25 : 0.95,
        act: !grabbed ? holdBalloonAct('grin') : undefined, actT: shT,
        pose: sh === 'countdown_zero' ? 'point' : (grabbed ? 'cross' : undefined), expr: 'grin', t},
      {who: 'dad', outfit: mkBoss(), p: [bx, 0, 0.25], ry: sh === 'mit_bait' ? Math.PI / 2 - 0.15 : Math.PI / 2,
        walk: sh === 'boss_grab' ? shT * 3.6 : 0, stride: sh === 'boss_grab' ? 1.3 : 0, run: sh === 'boss_grab' ? 1 : 0,
        expr: 'laugh', pose: grabbed ? 'cheer' : 'point', t},
      {who: 'ben', outfit: mkGau(), p: [bx - 1.5, 0, -0.8], ry: Math.PI / 2, walk: sh === 'boss_grab' ? shT * 3.6 : 0, stride: 1.2, expr: 'grin', t},
      {who: 'milo', outfit: mkCo(), p: [bx - 1.4, 0, 1.25], ry: Math.PI / 2, walk: sh === 'boss_grab' ? shT * 3.6 : 0, stride: 1.2, expr: 'grin', t},
      {who: 'bo', p: [39.6, 0, 1.35], ry: -0.95, expr: 'wow', pose: sh === 'countdown_zero' ? 'cheer' : undefined, talk, t},
    ];
  }

  // =========================================================================
  // ZONE 5 CLIMAX: CHEST DOUBLES BACK, 40 GIANT BALLOONS LIFT BOSS TO SKY!
  // =========================================================================
  const fly = bossFlyState(sh, shT, t);
  const bossY = fly.flying ? fly.y : 0;
  const bossX = fly.flying ? fly.x : 35.4;
  const bossZ = fly.flying ? fly.z : 0.2;
  const gauPos: [number, number, number] = fly.flying ? [bossX - 0.15, Math.max(0.2, bossY - 1.55), bossZ + 0.15] : [34.0, 0, -0.9];
  const coPos: [number, number, number] = fly.flying ? [bossX + 0.15, Math.max(0.1, bossY - 3.05), bossZ - 0.15] : [34.2, 0, 1.25];
  const mitCelebrate = sh === 'mit_share' || sh === 'outro_rule';

  return [
    {who: 'dad', outfit: mkBoss(), p: [bossX, bossY, bossZ], ry: fly.flying ? fly.spin : Math.PI / 2 - 0.4,
      act: fly.flying ? skyFlailAct() : undefined, actT: (shT * 1.4) % 0.9,
      expr: fly.flying ? 'scared' : 'wow', pose: !fly.flying ? 'gasp' : undefined, t},
    {who: 'ben', outfit: mkGau(), p: gauPos, ry: fly.flying ? fly.spin + 0.8 : 0.6,
      act: fly.flying ? skyFlailAct() : undefined, actT: (shT * 1.4 + 0.3) % 0.9,
      expr: 'scared', pose: !fly.flying ? 'gasp' : undefined, t},
    {who: 'milo', outfit: mkCo(), p: coPos, ry: fly.flying ? fly.spin + 1.6 : 0.4,
      act: fly.flying ? skyFlailAct() : undefined, actT: (shT * 1.4 + 0.6) % 0.9,
      expr: 'scared', pose: !fly.flying ? 'gasp' : undefined, t},
    {who: 'lily', outfit: mkMit(), p: [31.5, 0, 0.8], ry: mitCelebrate ? 0.35 : 0.85,
      act: mitCelebrate ? holdOfferAct('laugh') : undefined, actT: shT,
      expr: 'laugh', pose: !mitCelebrate ? 'cheer' : undefined, t},
    {who: 'bo', p: [39.4, 0, 1.35], ry: mitCelebrate ? 0.15 : -0.65,
      expr: 'laugh', pose: mitCelebrate ? undefined : 'cheer', wave: mitCelebrate ? 0.9 : 0, waveT: t, talk, t},
    {who: 'mom', outfit: mkGrandma(), p: [33.8, 0, 1.65], ry: -0.45, expr: 'laugh', pose: 'cheer', t},
    {who: 'kid', outfit: mkHarborKid('#38bdf8'), p: [29.6, 0, 1.4], ry: 0.55, expr: 'laugh', pose: 'cheer', t},
  ];
};
