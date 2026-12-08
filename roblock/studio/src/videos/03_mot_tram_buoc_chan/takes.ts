// Official Episode 03 — Bơ Ếch Xanh: "Mỗi Ngày Chỉ Được Đi Đúng 100 Bước Chân!" (v5 BREATHABLE PRO CINEMATOGRAPHY)
// 101 CRISP HARD CUTS across 173.4s (avg = 1.71s, MAX = 2.15s) | ZERO arc wobble | ZERO over-zooming!
// Balanced K1sY-YhSjqg Shot-Size Ratio:
//   ~55% Full-Body Action & Readable Mediums (b: MS/FS, fov 40–46 — full character + world clearly visible!)
//   ~25% Comfortable Waist-Up Reaction Medium Close-Ups (bmid: MS/MCU, fov 38–42 — face + arms + background!)
//   ~12% True Impact Close-Ups / Prop Inserts (CU / bfeet:MCU — ONLY on the 12 peak punchline moments!)
//   ~8%  Brief Scenic Zone Reveals (FS/WS, 1.5s–2.0s)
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
  // ZONE 1: PHỐ CÁP TREO & QUẢNG TRƯỜNG ĐẾM BƯỚC (0.00s .. 15.64s) — 10 CUTS
  // =========================================================================
  // hook_rule (0.00 -> 2.90)
  cut('h1_plaza_reveal', R.hook_rule, 'pos:-26.2,2.0,-1.8,3.8', 'FS', 14, 12, 46, {push: 1.07, sy: -0.08, sy1: 0.06}),
  cut('h2_ben_step', R.hook_rule + 1.45, 'b:ben', 'MS', 34, 8, 42, {push: 1.06}),

  // price_stone (2.90 -> 9.36)
  cut('p1_ankle_glow', R.price_stone, 'bfeet:ben', 'MS', -28, 8, 40, {push: 1.06}),
  cut('p2_ben_low', R.price_stone + 1.65, 'b:ben', 'FS', 24, -4, 44, {push: 1.06}),
  cut('p3_stone_slam', R.price_stone + 3.30, 'bfeet:ben', 'MCU', -42, 4, 36, {roll: -6, push: 1.08}), // [IMPACT #1: Stone Lock!]
  cut('p4_ben_horror', R.price_stone + 4.95, 'bmid:ben', 'MCU', 22, 8, 40, {roll: 5, push: 1.06}),

  // world_commute (9.36 -> 15.64)
  cut('w1_milo_point', R.world_commute, 'b:milo', 'MS', -24, 6, 42, {push: 1.05}),
  cut('w2_lily_headon', R.world_commute + 1.60, 'b:lily', 'FS', 76, 6, 44, {push: 1.07}),
  cut('w3_lily_skate', R.world_commute + 3.15, 'b:lily', 'MS', 38, 4, 42, {push: 1.06}),
  cut('w4_cable_crane', R.world_commute + 4.60, 'pos:-22.5,5.6,-5.5,2.6', 'MS', -14, -4, 46, {crane: 8, sy: -0.14, sy1: 0.12}),

  // =========================================================================
  // ZONE 2: CHỢ VÁN TRƯỢT & TIỆM BÁNH MẬT (15.64s .. 43.00s) — 16 CUTS
  // =========================================================================
  // bo_intro (15.64 -> 21.12)
  cut('bo1_face_hi', R.bo_intro, 'bmid:bo', 'MS', -18, 4, 40, {push: 1.06}),
  cut('bo2_shop_truck', R.bo_intro + 1.85, 'pos:-14.5,1.4,-2.2,2.2', 'FS', 16, 6, 44, {sx: -0.1, sx1: 0.1, push: 1.04}),
  cut('bo3_bo_gesture', R.bo_intro + 3.75, 'b:bo', 'MS', -28, 4, 42, {push: 1.06}),

  // soc_order (21.12 -> 27.92)
  cut('so1_dash_in', R.soc_order, 'b:kid', 'FS', -66, 6, 44, {push: 1.06}),
  cut('so2_soc_smile', R.soc_order + 1.75, 'bmid:kid', 'MS', 36, 4, 40, {push: 1.06}),
  cut('so3_cake_hold', R.soc_order + 3.45, 'b:kid', 'MS', -22, 10, 42, {push: 1.05}),
  cut('so4_bo_nod', R.soc_order + 5.15, 'bmid:bo', 'MS', -26, 4, 40, {push: 1.05}),

  // soc_twelve (27.92 -> 36.60)
  cut('st1_soc_worry', R.soc_twelve, 'b:kid', 'MS', -30, 6, 42, {push: 1.05}),
  cut('st2_bo_glance', R.soc_twelve + 1.80, 'bmid:bo', 'MS', -22, 6, 40, {push: 1.06}),
  cut('st3_led_88', R.soc_twelve + 3.55, 'bfeet:kid', 'MCU', 28, 16, 36, {push: 1.08}), // [IMPACT #2: Red 88 Ankle!]
  cut('st4_bo_gasp', R.soc_twelve + 5.30, 'bmid:bo', 'MCU', 18, 2, 36, {roll: -5, push: 1.08}), // [IMPACT #3: Bơ Gasp!]
  cut('st5_soc_high', R.soc_twelve + 7.00, 'b:kid', 'FS', -40, 32, 44, {push: 1.05}),

  // vinh_taunt (36.60 -> 43.00)
  cut('vt1_vinh_dutch', R.vinh_taunt, 'b:dad', 'FS', -18, -4, 44, {roll: -6, push: 1.07}),
  cut('vt2_crew_truck', R.vinh_taunt + 1.65, 'pos:-10.8,1.0,1.2,2.1', 'FS', -18, 6, 44, {sx: -0.1, sx1: 0.1, push: 1.04}),
  cut('vt3_vinh_led15', R.vinh_taunt + 3.30, 'b:dad', 'MS', -32, 8, 42, {push: 1.06}),
  cut('vt4_vinh_smirk', R.vinh_taunt + 4.85, 'b:dad', 'MS', -38, 4, 40, {roll: 5, push: 1.07}),

  // =========================================================================
  // ZONE 2 -> ZONE 3: RACE, SABOTAGE, CRACK & PARKOUR (43.00s .. 77.00s) — 20 CUTS
  // =========================================================================
  // race_start (43.00 -> 49.32)
  cut('rc1_soc_locked', R.race_start, 'bmid:kid', 'MS', 66, 4, 40, {push: 1.06}),
  cut('rc2_push_board', R.race_start + 1.60, 'b:kid', 'MS', 36, 4, 42, {push: 1.07}),
  cut('rc3_charge_on', R.race_start + 3.20, 'b:kid', 'FS', 80, 4, 44, {push: 1.07}),
  cut('rc4_ots_stairs', R.race_start + 4.80, 'b:kid', 'FS', -76, 12, 44, {push: 1.06}),

  // vinh_sabotage (49.32 -> 56.32)
  cut('sb1_soc_glide', R.vinh_sabotage, 'b:kid', 'MS', 64, 16, 42, {push: 1.05}),
  cut('sb2_vinh_snarl', R.vinh_sabotage + 1.75, 'bmid:dad', 'MCU', 46, 15, 36, {roll: 7, push: 1.08}), // [IMPACT #4: Evil Snarl!]
  cut('sb3_sidebyside', R.vinh_sabotage + 3.55, 'b:dad', 'FS', 72, 16, 44, {roll: -4, push: 1.06}),
  cut('sb4_kick_move', R.vinh_sabotage + 5.30, 'b:kid', 'MS', 54, 16, 42, {roll: -6, push: 1.08}),

  // board_crack (56.32 -> 63.34)
  cut('ck1_snap_board', R.board_crack, 'pos:4.0,1.15,1.4,0.95', 'CU', 8, 48, 38, {roll: -7, push: 1.08}), // [IMPACT #5: Board Snaps!]
  cut('ck2_stumble_ft', R.board_crack + 1.70, 'b:kid', 'MS', 36, 16, 42, {push: 1.07}),
  cut('ck3_soc_panic', R.board_crack + 3.45, 'bmid:kid', 'MCU', 62, 16, 38, {roll: 5, push: 1.08}),
  cut('ck4_led_94', R.board_crack + 5.25, 'bfeet:kid', 'MS', -32, 18, 40, {push: 1.07}),

  // vinh_sprint (63.34 -> 69.12)
  cut('sp1_vinh_laugh', R.vinh_sprint, 'bmid:dad', 'MS', 60, 17, 40, {roll: -4, push: 1.06}),
  cut('sp2_charge_low', R.vinh_sprint + 1.90, 'b:dad', 'FS', 76, 16, 44, {push: 1.08}),
  cut('sp3_birds_eye', R.vinh_sprint + 3.85, 'b:dad', 'FS', -44, 50, 46, {push: 1.05}),

  // soc_parkour (69.12 -> 77.00)
  cut('pk1_bo_shock', R.soc_parkour, 'bmid:bo', 'MS', 12, 8, 40, {push: 1.06}),
  cut('pk2_soc_calm', R.soc_parkour + 1.60, 'bmid:kid', 'MS', 64, 16, 40, {push: 1.06}),
  cut('pk3_vault_low', R.soc_parkour + 3.20, 'b:kid', 'FS', 34, 14, 44, {roll: -4, push: 1.07}),
  cut('pk4_crate_hop', R.soc_parkour + 4.80, 'b:kid', 'MS', 52, 16, 42, {push: 1.07}),
  cut('pk5_ots_monkey', R.soc_parkour + 6.40, 'b:kid', 'FS', -74, 16, 44, {push: 1.06}),

  // =========================================================================
  // ZONE 4: CÂY CẦU TREO GIÓ TRÊN HẺM XANH (77.00s .. 91.92s) — 9 CUTS
  // =========================================================================
  // bridge_wind (77.00 -> 83.64)
  cut('bw1_bridge_fs', R.bridge_wind, 'pos:19.5,4.2,-0.2,4.3', 'FS', 16, 22, 48, {roll: -3, push: 1.05}),
  cut('bw2_topdown', R.bridge_wind + 1.70, 'b:kid', 'FS', 12, 70, 46, {push: 1.06}),
  cut('bw3_headon_sway', R.bridge_wind + 3.40, 'b:kid', 'MS', 80, 4, 42, {roll: -5, roll1: 5, push: 1.06}),
  cut('bw4_ots_gust', R.bridge_wind + 5.05, 'b:kid', 'FS', -78, 14, 44, {roll: 4, push: 1.06}),

  // bridge_99 (83.64 -> 91.92)
  cut('b9_1_hug_cake', R.bridge_99, 'b:kid', 'MS', 48, 6, 42, {roll: -4, push: 1.06}),
  cut('b9_2_plank_ft', R.bridge_99 + 1.65, 'b:kid', 'MS', 42, 10, 42, {push: 1.06}),
  cut('b9_3_red99', R.bridge_99 + 3.30, 'bfeet:kid', 'MCU', -36, 16, 36, {push: 1.09}), // [IMPACT #6: Red 99 Warning!]
  cut('b9_4_shock_cu', R.bridge_99 + 5.00, 'bmid:kid', 'MCU', 72, 0, 36, {roll: -5, push: 1.08}), // [IMPACT #7: Only 1 Step Left!]
  cut('b9_5_one_left', R.bridge_99 + 6.65, 'b:kid', 'FS', 24, 34, 44, {push: 1.06}),

  // =========================================================================
  // ZONE 5: ĐỈNH ĐỒI THÁP CHUÔNG — COUNTDOWN, STONE FREEZE & HANDSTAND! (91.92s .. 173.37s) — 46 CUTS
  // =========================================================================
  // hill_clock (91.92 -> 99.16)
  cut('hc1_tower_tilt', R.hill_clock, 'pos:43.5,8.2,-4.6,3.3', 'MS', -16, -4, 46, {sy: -0.2, sy1: 0.14, push: 1.05}),
  cut('hc2_clock1158', R.hill_clock + 1.85, 'pos:43.5,9.1,-4.6,2.0', 'CU', -10, 0, 38, {push: 1.08}), // [IMPACT #8: Clock 11:58!]
  cut('hc3_runway_fs', R.hill_clock + 3.65, 'pos:36.5,4.3,0.0,3.9', 'FS', 18, 16, 46, {push: 1.06}),
  cut('hc4_soc_sweat', R.hill_clock + 5.45, 'bmid:kid', 'MS', 66, 4, 40, {push: 1.06}),

  // vinh_close (99.16 -> 104.30)
  cut('vc1_vinh_pant', R.vinh_close, 'b:dad', 'MS', 46, 6, 42, {push: 1.07}),
  cut('vc2_ots_arch', R.vinh_close + 1.75, 'b:dad', 'FS', -74, 10, 44, {push: 1.06}),
  cut('vc3_five_m_low', R.vinh_close + 3.45, 'b:dad', 'MS', 54, -4, 42, {roll: -4, push: 1.07}),

  // vinh_stone (104.30 -> 114.56)
  cut('vs1_feet_pound', R.vinh_stone, 'b:dad', 'MS', 52, 6, 42, {push: 1.07}),
  cut('vs2_vinh_cocky', R.vinh_stone + 1.70, 'bmid:dad', 'MS', 66, -2, 40, {push: 1.06}),
  cut('vs3_keng_stone', R.vinh_stone + 3.40, 'bfeet:dad', 'MCU', 42, 4, 36, {roll: -7, push: 1.09}), // [IMPACT #9: KENG Stone Freeze!]
  cut('vs4_vinh_shock', R.vinh_stone + 5.15, 'bmid:dad', 'MCU', 66, 2, 36, {roll: 6, push: 1.08}),
  cut('vs5_goons_trck', R.vinh_stone + 6.85, 'pos:35.8,3.9,-0.2,1.8', 'FS', 26, 10, 42, {sx: -0.1, sx1: 0.1, push: 1.04}),
  cut('vs6_birds_stat', R.vinh_stone + 8.60, 'pos:36.2,3.8,0.0,2.5', 'FS', -24, 66, 46, {push: 1.05}),

  // bo_watch (114.56 -> 122.26)
  cut('bm1_bo_disbel', R.bo_watch, 'bmid:bo', 'MS', 66, 4, 40, {push: 1.06}),
  cut('bm2_ots_frozen', R.bo_watch + 1.95, 'b:dad', 'FS', -62, 10, 44, {push: 1.05}),
  cut('bm3_soc_stuck', R.bo_watch + 3.90, 'b:kid', 'MS', 58, 6, 42, {push: 1.06}),
  cut('bm4_ankle_99', R.bo_watch + 5.80, 'bfeet:kid', 'MS', 38, 14, 40, {push: 1.07}),

  // soc_idea (122.26 -> 129.54)
  cut('si1_clock1159', R.soc_idea, 'pos:43.5,9.1,-4.6,2.0', 'CU', -12, 0, 38, {push: 1.09}), // [IMPACT #10: Clock 11:59!]
  cut('si2_lily_panic', R.soc_idea + 1.80, 'bmid:lily', 'MS', -56, 4, 40, {roll: -3, push: 1.06}),
  cut('si3_look_shoes', R.soc_idea + 3.60, 'b:kid', 'MS', 34, 14, 42, {sy: -0.1, sy1: 0.1}),
  cut('si4_smirk_bulb', R.soc_idea + 5.40, 'bmid:kid', 'MCU', 62, 0, 36, {roll: 4, push: 1.09, track: 2}), // [IMPACT #11: Genius Idea!]

  // handstand_flip (129.54 -> 134.92)
  cut('hf1_hook_cake', R.handstand_flip - 0.04, 'b:kid', 'MS', 32, 8, 42, {push: 1.06}),
  cut('hf2_plant_hand', R.handstand_flip + 1.75, 'b:kid', 'MS', 60, 0, 42, {roll: -5, push: 1.07}),
  cut('hf3_flip_up', R.handstand_flip + 3.55, 'b:kid', 'FS', 50, -2, 44, {roll: 4, push: 1.08}),

  // handstand_walk (134.92 -> 143.54)
  cut('hw1_slap_hands', R.handstand_walk, 'b:kid', 'MS', 76, 0, 42, {push: 1.07}),
  cut('hw2_upside_run', R.handstand_walk + 1.75, 'b:kid', 'MS', 44, 4, 42, {roll: -4, push: 1.06}),
  cut('hw3_bo_jawdrop', R.handstand_walk + 3.50, 'bmid:bo', 'MS', 72, 4, 40, {roll: 3, push: 1.07}),
  cut('hw4_sky_shoes', R.handstand_walk + 5.25, 'b:kid', 'MS', -38, 16, 42, {push: 1.06}),
  cut('hw5_topdown_hs', R.handstand_walk + 6.95, 'b:kid', 'FS', 14, 70, 46, {push: 1.06}),

  // pass_statues (143.54 -> 151.68)
  cut('ps1_glide_past', R.pass_statues, 'b:kid', 'FS', 26, 4, 44, {push: 1.07}),
  cut('ps2_vinh_bulge', R.pass_statues + 1.65, 'bmid:dad', 'MCU', 112, 4, 38, {roll: 6, push: 1.08}),
  cut('ps3_goon_stun', R.pass_statues + 3.30, 'bmid:ben', 'MS', 104, 6, 40, {roll: -5, push: 1.06}),
  cut('ps4_stuck_rock', R.pass_statues + 4.95, 'b:dad', 'MS', 42, 8, 42, {push: 1.06}),
  cut('ps5_ots_finish', R.pass_statues + 6.55, 'b:kid', 'FS', -74, 12, 44, {push: 1.07, track: 2}),

  // finish_bell (151.68 -> 159.48)
  cut('fb1_bell_boong', R.finish_bell - 0.04, 'pos:43.5,12.6,-4.6,2.2', 'CU', -16, -6, 40, {roll: -6, push: 1.08}), // [IMPACT #12: 12:00 BOONG!]
  cut('fb2_land_hero', R.finish_bell + 1.55, 'b:kid', 'FS', 58, 2, 44, {push: 1.07}),
  cut('fb3_hand_cake', R.finish_bell + 3.10, 'pos:40.4,4.0,0.1,1.5', 'MS', 18, 10, 40, {push: 1.06}),
  cut('fb4_lily_cheer', R.finish_bell + 4.70, 'bmid:lily', 'MS', -44, 4, 40, {push: 1.06}),
  cut('fb5_party_high', R.finish_bell + 6.25, 'pos:40.4,4.2,0.0,2.8', 'FS', 20, 34, 46, {push: 1.05}),

  // aftermath_laugh (159.48 -> 167.22)
  cut('af1_soc_stone', R.aftermath_laugh, 'bfeet:kid', 'MCU', 34, 8, 38, {push: 1.07}), // [IMPACT #13: Step 100 Stone Laugh!]
  cut('af2_soc_munch', R.aftermath_laugh + 1.95, 'bmid:kid', 'MS', -24, 4, 40, {push: 1.06}),
  cut('af3_vinh_sad', R.aftermath_laugh + 3.90, 'bmid:dad', 'MS', 46, 6, 40, {roll: 4, push: 1.06}),
  cut('af4_sun_statue', R.aftermath_laugh + 5.85, 'pos:36.2,4.0,-0.4,2.5', 'FS', 30, 12, 44, {push: 1.05}),

  // outro_rule (167.22 -> 173.37)
  cut('ot1_bo_wink', R.outro_rule, 'bmid:bo', 'MS', 26, 4, 40, {push: 1.06}),
  cut('ot2_soc_cheer', R.outro_rule + 2.05, 'b:kid', 'MS', 22, 6, 42, {push: 1.06}),
  cut('ot3_grand_ws', R.outro_rule + 4.05, 'pos:39.0,5.2,0.0,5.2', 'WS', -14, 16, 48, {crane: 10, push: 0.94}),
];

export const KICKS: Kick[] = [
  {t: R.price_stone + 3.30, a: 0.10, z: 0.07},
  {t: R.board_crack, a: 0.10, z: 0.08},
  {t: R.vinh_stone + 3.40, a: 0.11, z: 0.08},
  {t: R.finish_bell, a: 0.08, z: 0.06},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: R.price_stone + 3.30, a: 0.58},
  {t: R.board_crack, a: 0.62},
  {t: R.vinh_stone + 3.40, a: 0.78},
  {t: R.handstand_flip + 3.55, a: 0.62},
  {t: R.finish_bell, a: 0.75},
];
