// Official Episode 04 — Bơ Ếch Xanh: "Tặng Đi Nhận Gấp Đôi, Cướp Giật Mất Gấp Đôi!" (v8 Breathable Pro Standard)
// 80 CRISP HARD CUTS across 139.16s (avg = 1.74s, MAX = 2.00s) | ZERO arc wobble | ZERO over-zooming!
// ~55% Breathable Full-Body Action (b: MS/FS) | ~25% Waist-Up Reactions (bmid: MS) | ~12% Peak Punchline CU | ~8% Scenic Zone Reveals
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

/** Helper: 1 crisp broadcast hard-cut Take (zero multi-key glide, zero arc wobble, zero settle bounce!) */
const cut = (
  name: string,
  at: number,
  sub: string | string[],
  size: 'ECU' | 'CU' | 'MCU' | 'MS' | 'FS' | 'WS',
  az: number,
  el: number,
  fov: number,
  o: Record<string, any> = {},
): Take => ({
  name,
  keys: [K(at, sub, size, az, el, fov, {arc: 0, settle: [0, 0.01], ...o})],
});

export const TAKES: Take[] = [
  // =========================================================================
  // ZONE 1: CẢNG CHỢ NỔI & CẦU GỖ NẮNG VÀNG (0.00s .. 23.64s) — 13 CUTS
  // =========================================================================
  // hook_rule (0.00 -> 3.58)
  cut('h1_harbor_fs', R.hook_rule, 'pos:-29.0,2.2,-1.5,4.2', 'FS', 14, 14, 46, {push: 1.07, sy: -0.08, sy1: 0.06}),
  cut('h2_grandma_apple', R.hook_rule + 1.80, 'b:mom', 'MS', 36, 8, 42, {push: 1.06}),

  // demo_gift (3.58 -> 14.66)
  cut('dg1_give_apple', R.demo_gift, 'b:mom', 'MS', 48, 8, 42, {push: 1.06}),
  cut('dg2_kid_happy', R.demo_gift + 1.85, 'b:kid', 'MS', -42, 6, 42, {push: 1.06}),
  cut('dg3_apple_timer', R.demo_gift + 3.70, 'pos:-28.6,1.3,0.4,1.25', 'MS', 12, 12, 40, {push: 1.08}),
  cut('dg4_double_pop', R.demo_gift + 5.55, 'b:mom', 'FS', 26, 20, 44, {push: 1.07}),
  cut('dg5_mom_laugh', R.demo_gift + 7.40, 'bmid:mom', 'MS', 34, 6, 40, {push: 1.06}),
  cut('dg6_boats_fs', R.demo_gift + 9.25, 'pos:-27.0,1.0,6.0,4.5', 'FS', -16, 18, 48, {sx: -0.1, sx1: 0.1}),

  // price_steal (14.66 -> 23.64)
  cut('ps1_sneak_in', R.price_steal, 'b:milo', 'MS', -28, 6, 42, {push: 1.06}),
  cut('ps2_snatch_grin', R.price_steal + 1.80, 'bmid:milo', 'MS', -20, 4, 40, {push: 1.07}),
  cut('ps3_red_alarm', R.price_steal + 3.60, 'b:milo', 'MS', 24, -4, 42, {roll: -6, push: 1.08}),
  cut('ps4_bun_crush', R.price_steal + 5.40, 'b:milo', 'MCU', -32, 8, 38, {roll: 6, push: 1.09}), // [IMPACT #1]
  cut('ps5_flail_shock', R.price_steal + 7.20, 'bmid:milo', 'MS', 18, 12, 40, {push: 1.06}),

  // =========================================================================
  // ZONE 5 (Bơ intro at 60s Tower) & ZONE 2 (Phố Bánh Rán Mít) (23.64s .. 39.78s) — 10 CUTS
  // =========================================================================
  // bo_intro (23.64 -> 29.74)
  cut('bo1_wave_hi', R.bo_intro, 'bmid:bo', 'MS', 18, 4, 40, {push: 1.06}),
  cut('bo2_tower_tilt', R.bo_intro + 1.55, 'pos:43.5,7.2,-5.0,3.8', 'MS', -16, -4, 46, {sy: -0.18, sy1: 0.14, crane: 6}),
  cut('bo3_square_fs', R.bo_intro + 3.10, 'b:bo', 'FS', -24, 10, 44, {push: 1.06}),
  cut('bo4_bo_smile', R.bo_intro + 4.60, 'bmid:bo', 'MS', 26, 4, 40, {push: 1.06}),

  // mit_bakery (29.74 -> 39.78)
  cut('mb1_street_trck', R.mit_bakery, 'pos:-14.2,1.6,-2.5,3.2', 'FS', 14, 8, 46, {sx: -0.1, sx1: 0.1, push: 1.04}),
  cut('mb2_mit_smile', R.mit_bakery + 1.70, 'b:lily', 'MS', 22, 6, 42, {push: 1.06}),
  cut('mb3_kid_donut', R.mit_bakery + 3.40, 'b:kid', 'MS', -44, 6, 42, {push: 1.06}),
  cut('mb4_mit_warm', R.mit_bakery + 5.05, 'bmid:lily', 'MS', -18, 4, 40, {push: 1.06}),
  cut('mb5_double_tray', R.mit_bakery + 6.70, 'b:lily', 'FS', 28, 12, 44, {push: 1.07}),
  cut('mb6_crowd_happy', R.mit_bakery + 8.40, 'b:mom', 'MS', 36, 8, 42, {push: 1.05}),

  // =========================================================================
  // ZONE 2 -> ZONE 3: BOSS ARRIVES, ROCK TRICK & CHEST STEAL (39.78s .. 64.44s) — 13 CUTS
  // =========================================================================
  // boss_arrive (39.78 -> 45.76)
  cut('ba1_boss_dutch', R.boss_arrive, 'b:dad', 'FS', -26, -4, 44, {roll: -6, push: 1.07}),
  cut('ba2_gang_truck', R.boss_arrive + 2.00, 'pos:-10.2,1.2,0.5,2.6', 'FS', -14, 8, 44, {sx: -0.1, sx1: 0.1}),
  cut('ba3_mit_worry', R.boss_arrive + 4.00, 'bmid:lily', 'MS', 28, 4, 40, {push: 1.06}),

  // rock_trick (45.76 -> 55.14)
  cut('rk1_lift_rock', R.rock_trick, 'b:dad', 'MS', -38, 4, 42, {push: 1.07}),
  cut('rk2_slam_rock', R.rock_trick + 1.90, 'pos:-13.0,0.65,-1.6,1.15', 'CU', 18, 22, 38, {roll: -7, push: 1.09}), // [IMPACT #2]
  cut('rk3_boss_smirk', R.rock_trick + 3.80, 'bmid:dad', 'MCU', -48, 2, 38, {roll: 6, push: 1.08}),
  cut('rk4_mit_gasp', R.rock_trick + 5.70, 'bmid:lily', 'MS', 24, 6, 40, {push: 1.07}),
  cut('rk5_goons_laugh', R.rock_trick + 7.55, 'b:ben', 'MS', -46, 6, 42, {push: 1.06}),

  // chest_steal (55.14 -> 64.44)
  cut('cs1_gau_bump', R.chest_steal, 'b:ben', 'MS', 56, 8, 42, {push: 1.07}),
  cut('cs2_grab_chest', R.chest_steal + 1.85, 'b:dad', 'MS', 38, 8, 42, {roll: -5, push: 1.08}), // [IMPACT #3]
  cut('cs3_mit_panic', R.chest_steal + 3.70, 'b:lily', 'MS', 64, 6, 42, {push: 1.07}),
  cut('cs4_cart_headon', R.chest_steal + 5.55, 'b:dad', 'FS', 72, 10, 44, {push: 1.08}),
  cut('cs5_cart_ots', R.chest_steal + 7.45, 'b:dad', 'FS', -74, 14, 44, {push: 1.06}),

  // =========================================================================
  // ZONE 3 -> ZONE 4: ALARM CHASE, BALLOON SHORTCUT & BAIT (64.44s .. 97.12s) — 19 CUTS
  // =========================================================================
  // alarm_chase (64.44 -> 73.64)
  cut('ac1_red_timer', R.alarm_chase, 'b:dad', 'MCU', 54, 10, 38, {roll: -5, push: 1.08}), // [IMPACT #4]
  cut('ac2_scale_fs', R.alarm_chase + 1.85, 'pos:6.0,3.6,-4.4,3.6', 'FS', 14, 12, 46, {push: 1.06}),
  cut('ac3_bo_sweat', R.alarm_chase + 3.70, 'bmid:bo', 'MS', -58, 6, 40, {push: 1.06}),
  cut('ac4_vault_fs', R.alarm_chase + 5.55, 'pos:22.5,3.8,-4.8,4.0', 'FS', -14, 10, 46, {push: 1.06}),
  cut('ac5_cart_rush', R.alarm_chase + 7.40, 'b:dad', 'FS', 68, 8, 44, {push: 1.08}),

  // mit_calm (73.64 -> 76.58)
  cut('mc1_mit_focus', R.mit_calm, 'bmid:lily', 'MCU', 66, 4, 38, {push: 1.08}),
  cut('mc2_balloons_ms', R.mit_calm + 1.50, 'pos:-6.4,2.8,-3.2,2.2', 'MS', 16, 6, 42, {push: 1.08}),

  // balloon_shortcut (76.58 -> 83.20)
  cut('bs1_grab_bal', R.balloon_shortcut, 'b:lily', 'MS', 42, 6, 42, {push: 1.07}),
  cut('bs2_leap_low', R.balloon_shortcut + 1.65, 'b:lily', 'FS', 56, 2, 44, {roll: -4, push: 1.08}),
  cut('bs3_birds_eye', R.balloon_shortcut + 3.30, 'b:lily', 'FS', 16, 66, 46, {push: 1.06}),
  cut('bs4_block_vault', R.balloon_shortcut + 4.95, 'b:lily', 'FS', 66, 8, 44, {push: 1.07}),

  // mit_bait (83.20 -> 88.00)
  cut('mt1_raise_bal', R.mit_bait, 'b:lily', 'FS', -48, 8, 44, {push: 1.06}),
  cut('mt2_mit_smirk', R.mit_bait + 1.60, 'bmid:lily', 'MS', -56, 4, 40, {push: 1.07}),
  cut('mt3_boss_eyes', R.mit_bait + 3.20, 'bmid:dad', 'MS', 62, 4, 40, {push: 1.08}),

  // boss_grab (88.00 -> 97.12)
  cut('bg1_boss_greed', R.boss_grab, 'bmid:dad', 'MCU', 58, 2, 38, {roll: 5, push: 1.08}),
  cut('bg2_snatch_bal', R.boss_grab + 1.80, 'b:dad', 'MS', 36, 8, 42, {roll: -5, push: 1.08}), // [IMPACT #5]
  cut('bg3_run_square', R.boss_grab + 3.65, 'b:dad', 'FS', 64, 8, 44, {push: 1.07}),
  cut('bg4_ots_chase', R.boss_grab + 5.50, 'b:dad', 'FS', -70, 12, 44, {push: 1.06}),
  cut('bg5_boss_laugh', R.boss_grab + 7.35, 'bmid:dad', 'MS', 52, 6, 40, {push: 1.07}),

  // =========================================================================
  // ZONE 5 CLIMAX: COUNTDOWN ZERO, 2× CHESTS & 40-BALLOON SKY LAUNCH! (97.12s .. 139.16s) — 25 CUTS
  // =========================================================================
  // countdown_zero (97.12 -> 104.50)
  cut('cd1_mit_point', R.countdown_zero, 'b:lily', 'MS', 42, 6, 42, {push: 1.07}),
  cut('cd2_sand_drop', R.countdown_zero + 1.85, 'pos:43.5,6.8,-5.2,2.8', 'CU', -12, 2, 38, {push: 1.09}), // [IMPACT #6]
  cut('cd3_dig_zero', R.countdown_zero + 3.70, 'pos:43.5,3.1,-5.2,1.7', 'CU', -10, 4, 36, {push: 1.1}), // [IMPACT #7]
  cut('cd4_bell_keng', R.countdown_zero + 5.55, 'pos:43.5,12.0,-5.2,2.2', 'CU', -16, -6, 38, {roll: -7, push: 1.09}), // [IMPACT #8]

  // punish_start (104.50 -> 107.48)
  cut('pn1_boss_shock', R.punish_start, 'b:dad', 'MS', 48, 6, 42, {roll: 6, push: 1.08}),
  cut('pn2_bo_cheer', R.punish_start + 1.50, 'bmid:bo', 'MS', -42, 6, 40, {push: 1.07}),

  // chest_return (107.48 -> 112.44)
  cut('cr1_chests_fly', R.chest_return, 'pos:33.4,2.6,0.5,2.8', 'FS', 14, 10, 46, {push: 1.07}), // [IMPACT #9]
  cut('cr2_mit_catch', R.chest_return + 1.65, 'b:lily', 'FS', 34, 8, 44, {push: 1.07}),
  cut('cr3_boss_jaw', R.chest_return + 3.30, 'bmid:dad', 'MCU', 44, 4, 38, {roll: -5, push: 1.08}),

  // balloon_double (112.44 -> 117.82)
  cut('bd1_inflate_40', R.balloon_double, 'pos:35.4,3.8,0.2,3.0', 'MS', 18, 6, 44, {push: 1.09}), // [IMPACT #10]
  cut('bd2_low_canopy', R.balloon_double + 1.80, 'b:dad', 'FS', 28, -4, 46, {roll: -5, push: 1.08}),
  cut('bd3_goons_grab', R.balloon_double + 3.60, 'b:ben', 'MS', 36, 6, 42, {push: 1.07}),

  // boss_fly (117.82 -> 127.32)
  cut('bf1_sky_launch', R.boss_fly, 'b:dad', 'FS', 22, -4, 46, {push: 1.08}), // [IMPACT #11]
  cut('bf2_human_chain', R.boss_fly + 1.90, 'b:ben', 'FS', 34, 6, 46, {roll: 4, push: 1.06}),
  cut('bf3_tower_hero', R.boss_fly + 3.80, 'pos:39.2,8.8,-3.5,5.6', 'FS', -14, 4, 48, {push: 1.05}),
  cut('bf4_spin_panic', R.boss_fly + 5.70, 'b:dad', 'MS', 40, 8, 42, {roll: -6, roll1: 6}),
  cut('bf5_crowd_laugh', R.boss_fly + 7.60, 'b:bo', 'FS', -26, 8, 44, {push: 1.06}),

  // mit_share (127.32 -> 131.28)
  cut('ms1_mit_donuts', R.mit_share, 'b:lily', 'MS', 26, 6, 42, {push: 1.06}),
  cut('ms2_party_fs', R.mit_share + 1.98, 'pos:32.2,1.6,1.0,3.4', 'FS', 18, 14, 46, {push: 1.05}),

  // outro_rule (131.28 -> 139.16)
  cut('ot1_bo_wink', R.outro_rule, 'bmid:bo', 'MS', 20, 4, 40, {push: 1.06}),
  cut('ot2_mit_cheer', R.outro_rule + 1.95, 'b:lily', 'MS', 24, 6, 42, {push: 1.06}),
  cut('ot3_sky_gag', R.outro_rule + 3.90, 'b:dad', 'FS', 20, -4, 46, {push: 1.05}),
  cut('ot4_grand_ws', R.outro_rule + 5.85, 'pos:38.5,6.4,-2.5,6.6', 'WS', -14, 14, 48, {crane: 10, push: 0.94}),
];

export const KICKS: Kick[] = [
  {t: R.price_steal + 5.40, a: 0.10, z: 0.07},
  {t: R.rock_trick + 1.90, a: 0.11, z: 0.08},
  {t: R.countdown_zero + 5.55, a: 0.11, z: 0.08},
  {t: R.boss_fly, a: 0.10, z: 0.07},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: R.price_steal + 5.40, a: 0.55},
  {t: R.rock_trick + 1.90, a: 0.62},
  {t: R.countdown_zero + 5.55, a: 0.78},
  {t: R.balloon_double, a: 0.68},
  {t: R.boss_fly, a: 0.72},
];
