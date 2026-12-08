// Official Episode 02 — Bơ Ếch Xanh: "Thành Phố Trả Tiền Bằng Nụ Cười"
// ~74 rapid varied camera cuts (1.2s - 3.2s MAX) across 5 brand-new sunlit Rainbow Plaza zones!
// az 0 = camera on +z looking -z | az +90 = camera on +x looking -x | az -90 = camera on -x looking +x
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  // =========================================================================
  // ACT 1: HOOK & RULES (Sunlit Rainbow Plaza + Smile Scanner + Fake Alarm + 24h Freeze)
  // =========================================================================
  {name: 'hook_plaza', why: 'bright wide sunlit establishing sweep inside brand-new Rainbow Shopping Plaza & Candy Crown!', keys: [
    K(R.hook_plaza, ['pos:0.1,1.6,1.1,2.8'], 'FS', -14, 14, 46, {arc: 18, push: 1.08}),
  ]},
  {name: 'hook_scanner', why: '2-cut rule reveal: shopper beaming at Smile Scanner -> bright close-up of glowing green 45% screen!', keys: [
    K(R.hook_scanner, ['pos:1.25,1.2,2.35,1.35'], 'MS', -38, 4, 42, {arc: 16}),
    K(R.hook_scanner + 1.85, ['pos:1.85,1.55,1.1,1.05'], 'MCU', -20, 2, 40, {push: 1.12}),
  ]},
  {name: 'price_fake', why: '2-cut fake smile fail: funny shopper pulling cheeks -> flashing RED 0% CƯỜI GIẢ TẠO alarm!', keys: [
    K(R.price_fake, ['pos:1.3,1.15,2.35,0.95'], 'MCU', -104, 2, 38, {roll: -3, push: 1.08}),
    K(R.price_fake + 1.25, ['pos:1.9,1.6,1.05,1.15'], 'MS', -24, 3, 42, {roll: 5, fov1: 34}),
  ]},
  {name: 'price_rule', why: 'wide joyful shopper laughing big beside the Candy Crown pedestal!', keys: [
    K(R.price_rule, ['pos:0.8,1.25,1.6,1.9'], 'FS', 32, 6, 44, {arc: -20, push: 1.08}),
  ]},
  {name: 'price_freeze', why: '2-cut 24h consequence: shopper instantly freezes deadpan -> wide shot as Bơ waves at wooden statue!', keys: [
    K(R.price_freeze, ['pos:1.2,1.15,2.5,0.88'], 'MCU', 12, 2, 38, {fov1: 30}),
    K(R.price_freeze + 1.9, ['pos:0.55,1.05,2.75,1.65'], 'FS', -34, 6, 44, {arc: 18}),
  ]},

  // =========================================================================
  // ACT 2: BƠ OBSERVER INTRO & EVERYDAY EXAMPLES (Ice Cream 5% + Anh Khoa Supercar 80%)
  // =========================================================================
  {name: 'bo_intro_1', why: '2-cut Bơ observer reveal: cheerful Bơ wiping Bakery glass -> over-shoulder view of TIỆM BÁNH!', keys: [
    K(R.bo_intro_1, ['pos:-4.85,1.0,2.55,1.05'], 'MCU', 22, 3, 40, {arc: 22, push: 1.08}),
    K(R.bo_intro_1 + 1.7, ['pos:-5.1,1.35,2.45,1.75'], 'FS', 86, 6, 46, {arc: -16}),
  ]},
  {name: 'bo_intro_2', why: '2-cut Bơ chuckling at shoppers across the bustling sunlit Rainbow Plaza!', keys: [
    K(R.bo_intro_2, ['pos:-4.85,1.0,2.55,0.95'], 'MCU', 42, 2, 38, {arc: -18, push: 1.08}),
    K(R.bo_intro_2 + 1.85, ['pos:-1.6,1.45,2.3,2.5'], 'FS', 36, 12, 46, {arc: -16}),
  ]},
  {name: 'kid_ice', why: '2-cut Ice Cream 5% kiosk: Bé Mít smiling at KEM 5% scanner -> happy close-up holding pastel cone!', keys: [
    K(R.kid_ice, ['pos:-3.5,1.25,-6.2,1.75'], 'FS', 18, 6, 44, {arc: -20}),
    K(R.kid_ice + 2.4, ['pos:-3.3,1.0,-5.25,0.92'], 'MCU', 22, 2, 38, {arc: -18, push: 1.1}),
  ]},
  {name: 'khoa_car', why: '3-cut Red Convertible Supercar reveal: hero low angle on shiny red car -> Anh Khoa awestruck -> 80% Showroom sign!', keys: [
    K(R.khoa_car, ['pos:5.4,1.05,-1.5,2.0'], 'FS', -126, 8, 46, {arc: 16, push: 1.08}),
    K(R.khoa_car + 2.0, ['pos:3.25,1.1,1.25,1.0'], 'MCU', 42, 2, 40, {arc: -16}),
    K(R.khoa_car + 3.95, ['pos:5.6,1.8,-1.5,2.1'], 'FS', -118, 6, 46, {arc: -14, push: 1.08}),
  ]},
  {name: 'khoa_try', why: '2-cut Anh Khoa forcing smile alone -> Showroom scanner stuck at red 30% CHƯA ĐỦ!', keys: [
    K(R.khoa_try, ['pos:3.25,1.1,1.25,0.92'], 'MCU', 28, 2, 38, {push: 1.1}),
    K(R.khoa_try + 1.45, ['pos:4.3,1.55,1.2,1.1'], 'MCU', -88, 2, 40, {roll: -3}),
  ]},
  {name: 'khoa_clown', why: '2-cut 2 Clowns Tít & Tũn leaping & tickling Anh Khoa wildly with juggling balls!', keys: [
    K(R.khoa_clown, ['pos:2.75,1.15,1.25,1.85'], 'FS', -28, 6, 44, {arc: 20}),
    K(R.khoa_clown + 2.1, ['pos:2.8,1.1,1.25,1.5'], 'MS', 26, 5, 42, {arc: -20, push: 1.08}),
  ]},
  {name: 'khoa_win', why: '2-cut doubled-over belly laugh -> Showroom scanner shooting green to 80% THÀNH CÔNG!', keys: [
    K(R.khoa_win, ['pos:3.2,1.08,1.2,0.95'], 'MCU', 22, 2, 38, {roll: 4, push: 1.12}),
    K(R.khoa_win + 2.3, ['pos:4.45,1.65,1.2,1.12'], 'MCU', -90, 2, 38, {fov1: 30}),
  ]},
  {name: 'khoa_freeze', why: '3-cut Red Convertible comedy: Anh Khoa proud in open cockpit -> instant deadpan freeze -> Bơ & clowns waving!', keys: [
    K(R.khoa_freeze, ['pos:5.4,1.05,-1.5,1.85'], 'FS', -116, 12, 44, {arc: -16}),
    K(R.khoa_freeze + 2.15, ['pos:5.4,1.18,-1.55,0.88'], 'MCU', -92, 3, 38, {fov1: 30}),
    K(R.khoa_freeze + 4.35, ['pos:4.1,1.05,-1.1,1.95'], 'FS', -126, 10, 46, {arc: 16}),
  ]},

  // =========================================================================
  // ACT 3: ÔNG HOÀNG "MẶT BĂNG GIÁ" & THE 100% CANDY CROWN
  // =========================================================================
  {name: 'hoang_1', why: 'dramatic low-angle entrance of billionaire Ông Hoàng in tuxedo & tall top hat striding in!', keys: [
    K(R.hoang_1, ['pos:0.55,1.25,5.6,1.65'], 'FS', -156, -4, 44, {arc: 18, push: 1.1}),
  ]},
  {name: 'hoang_2', why: '2-cut icy billionaire intro: tight frosty scowl close-up -> side walk past awestruck Bơ!', keys: [
    K(R.hoang_2, ['pos:0.55,1.38,4.0,0.92'], 'MCU', 142, -2, 38, {fov1: 30}),
    K(R.hoang_2 + 2.55, ['pos:-1.6,1.15,3.2,2.8'], 'FS', 28, 6, 44, {arc: -18}),
  ]},
  {name: 'crown_1', why: '2-cut hero Candy Crown reveal: sparkling jeweled Crown in glass dome -> bold 100% NỤ CƯỜI plaque!', keys: [
    K(R.crown_1, ['pos:0.0,1.65,0.74,1.35'], 'MS', 22, 8, 42, {arc: -28, push: 1.12}),
    K(R.crown_1 + 1.85, ['pos:0.0,1.35,0.76,1.15'], 'MCU', -12, 2, 38, {push: 1.1}),
  ]},
  {name: 'crown_2', why: '2-cut impossible price reaction: high glittering orbit over Crown -> Ông Hoàng wide-eyed!', keys: [
    K(R.crown_2, ['pos:0.0,1.6,0.74,1.5'], 'MS', -34, 18, 42, {arc: 24}),
    K(R.crown_2 + 1.65, ['pos:0.55,1.35,3.0,0.95'], 'MCU', 82, 0, 38, {push: 1.1}),
  ]},
  {name: 'hoang_want', why: 'decisive low-angle shot of Ông Hoàng pointing straight at the Candy Crown!', keys: [
    K(R.hoang_want, ['pos:0.55,1.25,2.95,1.2'], 'MS', 62, -4, 42, {push: 1.1}),
  ]},
  {name: 'try1_pull', why: '2-cut Attempt 1: Ông Hoàng standing at scanner -> hilarious unobstructed close-up pulling his cheeks up with both hands!', keys: [
    K(R.try1_pull, ['pos:1.7,1.35,1.8,1.55'], 'FS', -48, 5, 44, {arc: 16}),
    K(R.try1_pull + 2.2, ['pos:1.55,1.36,2.55,0.88'], 'MCU', -116, 2, 38, {push: 1.12}),
  ]},
  {name: 'try1_fail', why: '2-cut TÍT TÍT alarm: unobstructed flashing RED 0% CƯỜI GIẢ TẠO screen -> fuming Ông Hoàng!', keys: [
    K(R.try1_fail, ['pos:2.05,1.78,1.02,0.92'], 'MCU', 18, 2, 36, {roll: -4, fov1: 30}),
    K(R.try1_fail + 2.3, ['pos:1.55,1.36,2.55,0.92'], 'MCU', -116, 0, 38, {roll: 4}),
  ]},
  {name: 'try2_clown', why: '2-cut Attempt 2: 2 Clowns leaping & juggling wildly in front of stone-cold Ông Hoàng!', keys: [
    K(R.try2_clown, ['pos:1.2,1.2,3.15,2.2'], 'FS', 34, 8, 46, {arc: -24}),
    K(R.try2_clown + 2.15, ['pos:1.2,1.15,3.6,1.65'], 'MS', -36, 6, 42, {arc: 20}),
  ]},
  {name: 'try2_bo', why: '2-cut hilarious contrast: Bơ doubled over laughing by bakery glass -> icy crossed-arms Ông Hoàng + 0% THẤT BẠI!', keys: [
    K(R.try2_bo, ['pos:-4.65,1.02,2.55,0.95'], 'MCU', 44, 2, 38, {arc: 16, push: 1.08, smooth: 0}),
    K(R.try2_bo + 2.55, ['pos:1.6,1.42,1.65,1.45'], 'MS', -24, 3, 42, {push: 1.1}),
  ]},
  {name: 'try3_mai', why: '2-cut Attempt 3: Chị Mai doing the hilarious Chicken Dance with the 2 clowns across Rainbow Plaza!', keys: [
    K(R.try3_mai, ['pos:1.05,1.15,3.7,1.55'], 'MS', 24, 4, 42, {arc: -24}),
    K(R.try3_mai + 2.8, ['pos:1.1,1.2,3.2,2.4'], 'FS', -34, 10, 46, {arc: 22}),
  ]},
  {name: 'try3_fail', why: '2-cut brutal buzzer: unobstructed scanner flashing RED 0% THẤT BẠI -> defeated grumpy Ông Hoàng!', keys: [
    K(R.try3_fail, ['pos:2.05,1.78,1.02,0.92'], 'MCU', 18, 2, 36, {roll: 4, push: 1.1}),
    K(R.try3_fail + 1.8, ['pos:1.3,1.32,2.35,0.92'], 'MCU', -116, 0, 38, {push: 1.08}),
  ]},

  // =========================================================================
  // ACT 4: GIVE UP -> BANANA PEEL -> EPIC SLIDE -> 3-TIER STRAWBERRY CAKE + DUCK!
  // =========================================================================
  {name: 'giveup_1', why: '2-cut deflated walk-off: Ông Hoàng slumping away toward bakery -> Bơ shaking head sympathetically!', keys: [
    K(R.giveup_1, ['pos:-0.3,1.15,2.25,1.8'], 'FS', 14, 6, 44, {arc: -18}),
    K(R.giveup_1 + 2.2, ['pos:-4.75,1.0,2.65,0.92'], 'MCU', 26, 2, 38, {arc: -14}),
  ]},
  {name: 'banana_1', why: '2-cut suspense setup: wide walk toward walkway -> TIGHT GROUND MACRO on the glowing yellow Banana Peel & shiny shoe!', keys: [
    K(R.banana_1, ['pos:-2.2,0.9,2.1,1.65'], 'FS', -28, 6, 44, {arc: 16}),
    K(R.banana_1 + 2.55, ['pos:-2.55,0.22,2.05,0.72'], 'CU', 28, 12, 38, {fov1: 28, push: 1.18}),
  ]},
  {name: 'slip_1', why: 'VÈO! Dynamic Dutch-tilted tracking shot as Ông Hoàng slips wildly feet-up off the banana peel!', keys: [
    K(R.slip_1, ['pos:-2.9,1.1,1.9,1.75'], 'FS', 18, 4, 46, {roll: -9, arc: -20, push: 1.12}),
  ]},
  {name: 'slip_2', why: '2-cut comedy collision: skating uncontrollably -> crash-view straight toward Chị Mai’s 3-tier Strawberry Cake cart!', keys: [
    K(R.slip_2, ['pos:-3.65,1.05,1.6,1.65'], 'MS', 148, 2, 44, {roll: 8, push: 1.1}),
    K(R.slip_2 + 1.55, ['pos:-4.15,1.05,1.2,1.55'], 'MS', 48, 6, 44, {roll: -6, push: 1.15}),
  ]},
  {name: 'cake_1', why: '2-cut BẸP! Crash zoom on 3-tier Strawberry Cake splatted on Ông Hoàng’s head -> top hat tumbling onto tiles!', keys: [
    K(R.cake_1, ['pos:-3.95,1.42,1.55,1.15'], 'MCU', 36, 2, 42, {fov1: 30, roll: -5}),
    K(R.cake_1 + 2.55, ['pos:-3.3,0.95,1.05,1.9'], 'FS', 28, 12, 44, {arc: -18}),
  ]},
  {name: 'duck_1', why: '2-cut CHÍP! Yellow Rubber Duck falling onto his nose -> tight hilarious close-up of cake-covered billionaire + duck on nose!', keys: [
    K(R.duck_1, ['pos:-3.85,1.65,1.65,1.25'], 'MS', 26, 4, 42, {push: 1.12}),
    K(R.duck_1 + 2.0, ['pos:-3.95,1.44,1.55,0.85'], 'CU', 42, 0, 36, {fov1: 28}),
  ]},
  {name: 'silence_1', why: '2-cut tense comedic hush: wide frozen terrified crowd (Bơ, Chị Mai, Clowns with ! icons) -> dead-still Mr. Hoàng!', keys: [
    K(R.silence_1, ['pos:-2.9,1.15,1.8,2.3'], 'FS', 32, 10, 46, {arc: -14}),
    K(R.silence_1 + 1.95, ['pos:-3.95,1.38,1.55,1.0'], 'MCU', 54, -2, 38, {push: 1.08}),
  ]},

  // =========================================================================
  // ACT 5: THE GLASS REFLECTION -> 100% BELLY LAUGH -> CONFETTI -> STATUE FINALE!
  // =========================================================================
  {name: 'mirror_1', why: '2-cut dramatic turn: Ông Hoàng slowly turning toward the glossy Bakery glass -> over-shoulder toward reflection!', keys: [
    K(R.mirror_1, ['pos:-4.25,1.35,1.85,1.15'], 'MS', 18, 2, 40, {arc: 22}),
    K(R.mirror_1 + 2.0, ['pos:-4.85,1.55,1.85,1.55'], 'MS', 84, 3, 42, {push: 1.1}),
  ]},
  {name: 'mirror_2', why: 'HERO 1-IMAGE TWIST: unobstructed close-up inside the sparkling Bakery glass window showing cake+duck billionaire reflection!', keys: [
    K(R.mirror_2, ['pos:-5.55,1.78,1.85,1.12'], 'MCU', 78, 2, 38, {fov1: 32, push: 1.1}),
  ]},
  {name: 'laugh_1', why: 'tight suspense close-up as Ông Hoàng’s shoulders start shaking and a giant grin breaks out!', keys: [
    K(R.laugh_1, ['pos:-3.95,1.35,1.85,0.88'], 'MCU', 32, 2, 38, {fov1: 32}),
  ]},
  {name: 'laugh_2', why: '2-cut glorious belly laugh: Ông Hoàng clutching his stomach roaring with joy -> wide cheering crowd erupting!', keys: [
    K(R.laugh_2, ['pos:-3.95,1.28,1.85,1.15'], 'MS', 58, -4, 42, {arc: -24, push: 1.1}),
    K(R.laugh_2 + 2.25, ['pos:-2.8,1.2,1.85,2.75'], 'FS', 18, 8, 46, {arc: 22}),
  ]},
  {name: 'scan_100', why: '3-cut TING TING TING climax: Rainbow Plaza Scanner rocketing to 100% THÀNH CÔNG! -> joyful crowd jumping -> 100% close-up!', keys: [
    K(R.scan_100, ['pos:2.0,1.72,1.02,1.12'], 'MCU', -22, 2, 40, {fov1: 30}),
    K(R.scan_100 + 2.35, ['pos:0.35,1.25,2.55,2.25'], 'FS', 34, 8, 46, {arc: -26}),
    K(R.scan_100 + 4.65, ['pos:2.0,1.75,1.02,1.02'], 'MCU', -18, 0, 36, {push: 1.14}),
  ]},
  {name: 'confetti_1', why: '2-cut Confetti Explosion: glass dome lifting open & Candy Crown flying onto his cake head -> radiant celebration!', keys: [
    K(R.confetti_1, ['pos:0.15,1.75,0.8,2.1'], 'FS', -26, 8, 46, {arc: 24}),
    K(R.confetti_1 + 2.05, ['pos:0.35,1.45,2.55,1.25'], 'MS', 18, -4, 42, {arc: -20, push: 1.1}),
  ]},
  {name: 'end_freeze', why: '2-cut punchline freeze: 1 second later Ông Hoàng locks deadpan -> comical tight close-up of Cake + Duck + Candy Crown!', keys: [
    K(R.end_freeze, ['pos:0.35,1.42,2.55,1.18'], 'MS', -16, 2, 40, {fov1: 32}),
    K(R.end_freeze + 1.85, ['pos:0.35,1.58,2.55,0.88'], 'CU', 12, 0, 36, {push: 1.1}),
  ]},
  {name: 'end_happy', why: '2-cut heartwarming plaza finale: Bơ pointing proudly at the happiest stone-faced statue -> wide cheering rainbow crowd!', keys: [
    K(R.end_happy, ['pos:-0.45,1.2,2.85,1.85'], 'FS', 28, 6, 44, {arc: -22}),
    K(R.end_happy + 2.2, ['pos:0.2,1.35,2.45,2.35'], 'FS', -20, 14, 46, {arc: 20}),
  ]},
  {name: 'outro_1', why: 'warm friendly close-up of Bơ holding his yellow cloth smiling to the viewer!', keys: [
    K(R.outro_1, ['pos:-1.85,1.02,3.55,0.92'], 'MCU', 14, 2, 38, {arc: 16, push: 1.08}),
  ]},
  {name: 'outro_2', why: '2-cut final wink: bright yellow Banana Peel gleaming on the sunlit plaza -> crane-up over happy Rainbow Plaza!', keys: [
    K(R.outro_2, ['pos:-2.55,0.22,2.05,0.78'], 'CU', -32, 16, 38, {push: 1.14}),
    K(R.outro_2 + 1.85, ['pos:-0.3,1.45,2.55,2.55'], 'FS', 14, 16, 48, {push: 0.94}),
  ]},
];

export const KICKS: Kick[] = [
  {t: R.cake_1, a: 0.08, z: 0.06},       // BẸP! Cake impact camera shake!
  {t: R.confetti_1, a: 0.06, z: 0.05},   // Confetti cannon BOOM shake!
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: R.cake_1, a: 0.65},                // Strawberry cake splat impact flash!
  {t: R.scan_100, a: 0.55},              // Rainbow 100% TING! flash!
  {t: R.confetti_1, a: 0.72},            // Confetti cannon burst flash!
];
