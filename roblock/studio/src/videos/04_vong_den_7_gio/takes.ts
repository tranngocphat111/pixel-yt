// Episode 01 v4 DIRECTOR'S CUT — 58 takes / ~68 dynamic cuts across 6 DISTINCT town/house angles!
// ZERO back-to-back repeated backgrounds: mixes 400m down-the-street highway, OTS reverse from porch, worm's-eye shoe macro,
// skyward lamp angle, far-side commercial shops row, and 3 distinct indoor kitchen/living perspectives!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  // ACT 1: HOOK & PRICE (6 completely different angles!)
  {name: 'hook_wide', why: 'LENGTHWISE 400m street view showing endless row of glowing night street lamps!', keys: [
    K(R.hook_wide, ['pos:-10.0,1.4,7.2,1.6'], 'FS', -82, 12, 46, {arc: 12, push: 1.08}),
  ]},
  {name: 'hook_sign', why: 'skyward low-angle crash zoom up onto the bright 19:00 VAO DEN rule sign!', keys: [
    K(R.hook_sign, ['pos:-9.0,2.2,8.17,0.68'], 'CU', 12, -10, 44, {fov1: 29, push: 1.12}),
  ]},
  {name: 'hook_bo', why: 'tight front close-up on Bo gasping in his frog hat', keys: [
    K(R.hook_bo, ['pos:-10.0,0.95,6.7,0.78'], 'MCU', -32, 2, 38, {arc: 18, push: 1.1}),
  ]},
  {name: 'price_1', why: 'dutch-tilted side angle down the dark sidewalk on cowering Ti', keys: [
    K(R.price_1, ['pos:-13.6,0.9,7.2,1.1'], 'MS', 68, 5, 42, {roll: 5, roll1: -2, arc: -18}),
  ]},
  {name: 'price_2', why: 'extreme close-up crash zoom on Ti terrified face clutching cheeks', keys: [
    K(R.price_2, ['pos:-13.6,0.98,7.2,0.68'], 'CU', -22, -2, 42, {fov1: 30, roll: -4}),
  ]},
  {name: 'price_door', why: 'over-the-shoulder angle behind Ti pounding on his locked dark house door', keys: [
    K(R.price_door, ['pos:-13.6,0.95,5.2,1.05'], 'MS', 26, 8, 42, {push: 1.14, arc: -18}),
  ]},

  // ACT 2: 6:55 TOWN RACE (high-angle -> lengthwise road -> low worm's-eye -> far-side shops!)
  {name: 'race_1', why: 'bird-eye high angle down the sunny 400m street as kids burst out', keys: [
    K(R.race_1, ['pos:-14.5,0.9,6.6,1.8'], 'FS', 42, 20, 48, {arc: -16}),
  ]},
  {name: 'race_2', why: 'low ground-level tracking dolly right beside sprinting feet & faces', keys: [
    K(R.race_2, ['pos:-10.5,0.75,6.6,1.45'], 'MS', 32, -2, 40),
    K(R.race_2 + 0.05, ['pos:-5.0,0.75,6.6,1.45'], 'MS', 18, 1, 40, {move: 'dolly', dur: 2.3}),
  ]},
  {name: 'race_3', why: 'reverse front-tracking shot as Ti stumbles behind laughing Bin', keys: [
    K(R.race_3, ['pos:-4.8,0.85,6.2,1.35'], 'MS', 84, 4, 42, {arc: -16, push: 1.08}),
  ]},
  {name: 'truck_1', why: 'hero low-angle lengthwise road shot of the ice-cream truck roaring past!', keys: [
    K(R.truck_1, ['pos:-3.0,1.35,13.6,1.9'], 'FS', 72, 2, 46, {arc: -18}),
  ]},
  {name: 'truck_2', why: 'reverse angle looking across the street at Bin & Na pointing toward the shops', keys: [
    K(R.truck_2, ['pos:-4.1,0.9,6.6,1.05'], 'MCU', -36, 4, 40, {arc: 22, push: 1.08}),
  ]},
  {name: 'bin_1', why: 'front lengthwise road sprint chasing rocket-fast Bin!', keys: [
    K(R.bin_1, ['pos:3.0,0.85,7.0,1.05'], 'MS', 38, 3, 40),
    K(R.bin_1 + 0.05, ['pos:5.5,0.85,7.0,1.05'], 'MS', 24, 3, 40, {move: 'dolly', dur: 1.4}),
  ]},
  {name: 'bin_2', why: 'dramatic low-angle close-up on Bin streaking across crosswalk', keys: [
    K(R.bin_2, ['pos:6.4,0.8,7.0,0.95'], 'MCU', -34, -3, 38, {push: 1.12}),
  ]},
  {name: 'bin_3', why: '2-cut victory: wide high-angle leap -> low hero orbit hands-on-hips!', keys: [
    K(R.bin_3, ['pos:7.8,1.0,7.0,1.1'], 'FS', -40, 14, 42, {arc: 22}),
    K(R.bin_3 + 2.8, ['pos:7.8,0.98,7.0,0.78'], 'MCU', 36, -3, 38, {arc: -24, push: 1.1}),
  ]},
  {name: 'na_1', why: 'FAR-SIDE COMMERCIAL ROW: tracking Na dashing past GROCERY & BAKERY awnings!', keys: [
    K(R.na_1, ['pos:-8.5,0.85,18.2,1.1'], 'MS', 142, 6, 42, {arc: 18}),
  ]},
  {name: 'na_2', why: 'close-up on Na celebrating with bright striped shopfront behind her', keys: [
    K(R.na_2, ['pos:-6.2,0.95,18.2,0.85'], 'MCU', -168, 2, 38, {push: 1.12}),
  ]},
  {name: 'crowd_1', why: 'side-street wide orbit showing Ti literally balancing on ONE FOOT!', keys: [
    K(R.crowd_1, ['pos:7.95,0.92,6.7,1.25'], 'MS', -68, 6, 42, {arc: 26}),
  ]},
  {name: 'crowd_2', why: 'tight low-angle reaction of Bin belly-laughing & Na clapping', keys: [
    K(R.crowd_2, ['pos:7.7,0.95,6.8,0.95'], 'MCU', 36, -1, 38, {arc: -20, push: 1.1}),
  ]},

  // ACT 3: IRON RULE + MEET BO (worm's-eye toe macro -> frog hat close-up -> reverse OTS from porch!)
  {name: 'rule_1', why: 'WORM-EYE MACRO right on the ground watching Bo test his toe at the golden line!', keys: [
    K(R.rule_1, ['pos:-10.0,0.42,7.1,0.72'], 'CU', -58, 10, 40, {push: 1.12}),
  ]},
  {name: 'rule_2', why: 'crash zoom on Bo crossing arms in X warning!', keys: [
    K(R.rule_2, ['pos:-10.0,0.95,7.1,0.75'], 'MCU', -30, -1, 44, {fov1: 30, roll: -3}),
  ]},
  {name: 'bo_1', why: 'hero close-up on Bo adjusting his frog beanie brim!', keys: [
    K(R.bo_1, ['pos:-0.35,0.98,5.6,0.78'], 'MCU', 24, 3, 40, {arc: -18, push: 1.08}),
  ]},
  {name: 'bo_2', why: 'side-angle close-up on Bo shrugging sheepishly down the quiet street', keys: [
    K(R.bo_2, ['pos:-0.35,0.95,5.6,0.75'], 'CU', -62, 2, 38, {arc: 20, push: 1.1}),
  ]},
  {name: 'shoes_1', why: 'low-angle macro showing Bo bent way down pulling up his loose shoe heel!', keys: [
    K(R.shoes_1, ['pos:-1.4,0.58,6.0,0.92'], 'MS', 36, 4, 40, {arc: -18, push: 1.08}),
  ]},
  {name: 'shoes_2', why: 'dutch-tilted side shot as Bo trips full-body forward flailing arms!', keys: [
    K(R.shoes_2, ['pos:-0.2,0.8,6.0,0.95'], 'MS', -64, 5, 42, {roll: 7, arc: 18}),
  ]},
  {name: 'gate_1', why: 'REVERSE OTS FROM PORCH looking outward past Bo peeking around his white fence!', keys: [
    K(R.gate_1, ['pos:-0.35,0.95,4.9,0.95'], 'MS', 148, 4, 44, {arc: -18}),
  ]},
  {name: 'gate_2', why: 'high bird-eye contrast down the street: lonely Bo vs laughing kids far away', keys: [
    K(R.gate_2, ['pos:1.8,1.0,5.6,2.1'], 'FS', 66, 20, 46, {arc: -14, push: 1.06}),
  ]},
  {name: 'tease_1', why: '2-cut mockery: Bin mimicking turtle crawl -> tight side laugh pointing!', keys: [
    K(R.tease_1, ['pos:7.9,0.9,7.0,1.05'], 'MS', -64, 4, 40, {arc: 22}),
    K(R.tease_1 + 2.1, ['pos:7.8,0.96,7.0,0.78'], 'CU', -28, -2, 38, {push: 1.1}),
  ]},
  {name: 'tease_2', why: 'intimate close-up as Bo wipes a glistening teardrop from his cheek', keys: [
    K(R.tease_2, ['pos:-0.35,0.92,5.1,0.72'], 'CU', 22, 4, 38, {fov1: 31, push: 1.1}),
  ]},

  // ACT 4: WARM KITCHEN WITH DAD (3 completely distinct indoor angles!)
  {name: 'kitchen_1', why: 'wide warm kitchen/dining room view showing Bo chin-in-hand & Dad stirring soup!', keys: [
    K(R.kitchen_1, ['pos:0.9,1.05,8.2,1.05'], 'MCU', 22, 6, 52, {arc: -14}),
  ]},
  {name: 'kitchen_2', why: '2-cut tender moment: reverse angle Dad patting Bo frog hat -> Bo looking up smiling!', keys: [
    K(R.kitchen_2, ['pos:0.95,1.12,8.5,0.92'], 'MCU', -26, 4, 48, {arc: 16}),
    K(R.kitchen_2 + 2.0, ['pos:0.0,0.98,8.6,0.72'], 'CU', 32, 2, 40, {push: 1.08}),
  ]},
  {name: 'dad_1', why: '2-cut warm conversation: medium gesture -> tight reassuring Dad close-up', keys: [
    K(R.dad_1, ['pos:1.8,1.25,8.55,0.8'], 'MCU', -22, 3, 42, {arc: 16}),
    K(R.dad_1 + 2.0, ['pos:1.8,1.3,8.55,0.68'], 'CU', -42, 1, 38, {push: 1.08}),
  ]},
  {name: 'dad_2', why: 'over-Bo-shoulder angle watching Dad gesture warmly toward the bright kitchen window', keys: [
    K(R.dad_2, ['pos:1.4,1.18,8.55,0.92'], 'MCU', -16, 5, 46, {arc: -16, push: 1.08}),
  ]},
  {name: 'doubt_1', why: 'sweet tight close-up on Bo nodding twice', keys: [
    K(R.doubt_1, ['pos:-0.05,0.98,8.6,0.7'], 'CU', 24, 3, 38, {push: 1.08}),
  ]},
  {name: 'doubt_2', why: '2-cut doubt: side-profile Bo tapping chin with ? icon -> looking toward dark window', keys: [
    K(R.doubt_2, ['pos:-0.05,0.98,8.6,0.75'], 'CU', 46, 3, 42, {arc: -18}),
    K(R.doubt_2 + 2.5, ['pos:0.4,1.08,8.4,0.88'], 'MCU', 14, 5, 48, {push: 1.08}),
  ]},

  // ACT 5: WINDY NIGHT, BLACKOUT & PANIC (lengthwise 400m street cascade + far-side dark shop!)
  {name: 'dusk_1', why: 'lengthwise night street angle showing Bin beckoning wildly from afar', keys: [
    K(R.dusk_1, ['pos:7.9,0.95,8.9,1.45'], 'FS', -74, 8, 44, {arc: 20}),
  ]},
  {name: 'dusk_2', why: '2-cut dare: tight Bin beckoning -> reverse wide showing Na jumping & Ti shouting', keys: [
    K(R.dusk_2, ['pos:7.8,0.95,8.6,0.82'], 'MCU', -28, 1, 40, {push: 1.1}),
    K(R.dusk_2 + 2.1, ['pos:8.0,0.95,8.9,1.35'], 'FS', 34, 6, 44, {arc: -20}),
  ]},
  {name: 'step_1', why: 'reverse porch angle watching Bo take a deep breath & step bravely past his gate!', keys: [
    K(R.step_1, ['pos:-0.35,0.9,5.5,0.92'], 'MS', 142, 4, 42, {arc: 20, push: 1.08}),
  ]},
  {name: 'step_2', why: 'front crash zoom on Bo freezing with red ! icon as 7 PM bell tolls', keys: [
    K(R.step_2, ['pos:-0.35,0.96,6.2,0.72'], 'CU', -24, -1, 44, {fov1: 30, roll: 5}),
  ]},
  {name: 'pop1_1', why: 'SKYWARD FLASH crash zoom up at the exploding street lamp bulb!', keys: [
    K(R.pop1_1, ['pos:-9.0,3.6,7.4,0.85'], 'CU', -32, -16, 46, {fov1: 28, roll: -7}),
  ]},
  {name: 'pop1_2', why: 'dutch-tilted close-up as Bo ducks shielding his frog hat from the flash!', keys: [
    K(R.pop1_2, ['pos:-0.35,0.92,6.2,0.85'], 'MCU', 30, 3, 40, {roll: 6, roll1: -4, arc: -24}),
  ]},
  {name: 'pop_chain_1', why: 'LENGTHWISE 400m STREET VIEW watching darkness cascade down the lamps toward the kids!', keys: [
    K(R.pop_chain_1, ['pos:7.9,1.2,8.9,1.5'], 'FS', -80, 6, 46, {roll: -6, push: 1.12}),
  ]},
  {name: 'pop_chain_2', why: '2-cut blackout impact: low-angle Bin pointing skyward -> tight horror reaction', keys: [
    K(R.pop_chain_2, ['pos:7.9,1.0,8.9,1.15'], 'MS', 36, -2, 42, {roll: 6, arc: -20}),
    K(R.pop_chain_2 + 2.2, ['pos:8.2,0.95,8.9,0.92'], 'MCU', -26, 3, 40, {roll: -5, push: 1.12}),
  ]},
  {name: 'blackout_1', why: 'high bird-eye dutch tilt over the pitch-black street with 3 tiny trapped kids', keys: [
    K(R.blackout_1, ['pos:7.9,1.0,8.9,1.55'], 'FS', -68, 18, 46, {roll: 5, arc: 20}),
  ]},
  {name: 'blackout_2', why: 'low-angle terrified orbit around Bin spinning blindly & Ti reaching in dark', keys: [
    K(R.blackout_2, ['pos:7.9,0.95,8.9,1.25'], 'MS', -34, 0, 42, {roll: -6, arc: -16}),
  ]},
  {name: 'panic_1', why: 'frantic cross-street tracking chasing Bin sprinting toward the dark shops!', keys: [
    K(R.panic_1, ['pos:4.0,0.9,11.0,1.25'], 'MS', 68, 4, 44, {roll: 6}),
    K(R.panic_1 + 0.05, ['pos:-3.5,0.9,14.5,1.25'], 'MS', 110, 4, 44, {move: 'dolly', dur: 1.8}),
  ]},
  {name: 'panic_2', why: 'FAR-SIDE DARK GROCERY SHOP: Bin pounding frantically on the powerless glass door!', keys: [
    K(R.panic_2, ['pos:-6.2,0.95,18.8,0.95'], 'MCU', -148, 3, 40, {roll: -6, push: 1.12}),
  ]},
  {name: 'panic_3', why: '2-cut terror: Na crouching ears covered -> low ground shot of Ti falling to his knees!', keys: [
    K(R.panic_3, ['pos:8.8,0.82,9.1,0.82'], 'MCU', -26, 6, 40, {roll: 5, push: 1.1}),
    K(R.panic_3 + 2.1, ['pos:7.3,0.68,9.4,0.85'], 'MCU', 42, 4, 40, {roll: -6, push: 1.1}),
  ]},
  {name: 'count_1', why: '2-cut heartbeat countdown: tight Bin hugging himself -> tight Na trembling', keys: [
    K(R.count_1, ['pos:7.8,0.95,8.9,0.72'], 'CU', 22, 2, 42, {fov1: 31, roll: 5}),
    K(R.count_1 + 2.3, ['pos:8.7,0.88,9.05,0.7'], 'CU', -22, 3, 42, {fov1: 31, roll: -5}),
  ]},
  {name: 'count_2', why: 'extreme crash zoom right before second 5', keys: [
    K(R.count_2, ['pos:8.25,0.92,8.95,0.85'], 'MCU', -18, 2, 44, {fov1: 28, roll: 6}),
  ]},

  // ACT 6: GOLDEN DOORWAY TWIST, RESCUE & WARM ENDING (6 sweeping angles!)
  {name: 'twist_1', why: 'ICONIC TWIST REVEAL: golden doorway beam bursts across the pitch-black street!', keys: [
    K(R.twist_1, ['pos:-0.35,1.15,5.6,2.0'], 'FS', 18, 9, 48, {arc: -22, push: 1.08}),
  ]},
  {name: 'twist_2', why: 'side low-angle hero orbit around Bo leaping joyfully in golden light!', keys: [
    K(R.twist_2, ['pos:-0.35,0.95,6.2,0.92'], 'MCU', -56, 0, 40, {arc: 28, push: 1.1}),
  ]},
  {name: 'twist_3', why: 'warm close-up on Dad waving his glowing flashlight from the open porch!', keys: [
    K(R.twist_3, ['pos:-0.35,1.25,3.2,0.92'], 'MCU', 24, 1, 40, {push: 1.12}),
  ]},
  {name: 'rescue_1', why: '2-cut hero call: Bo cupping hands shouting -> reverse shot Bin spotting the light!', keys: [
    K(R.rescue_1, ['pos:-0.35,0.98,6.8,0.82'], 'MCU', 32, 0, 40, {arc: -18, push: 1.1}),
    K(R.rescue_1 + 2.6, ['pos:6.5,0.95,6.4,0.92'], 'MCU', -36, 3, 40, {push: 1.12}),
  ]},
  {name: 'rescue_2', why: 'LENGTHWISE STREET TRACKING as Na, Bin, Ti sprint out of darkness into Bo arms!', keys: [
    K(R.rescue_2, ['pos:3.0,0.95,6.3,1.75'], 'FS', 64, 5, 44),
    K(R.rescue_2 + 0.05, ['pos:0.1,0.95,6.2,1.55'], 'FS', 20, 4, 42, {move: 'dolly', dur: 3.4}),
  ]},
  {name: 'rescue_3', why: 'low-angle relief inside the warm golden doorway beam at second 5!', keys: [
    K(R.rescue_3, ['pos:0.1,0.95,6.0,1.4'], 'MS', -38, 1, 42, {arc: 24, push: 1.1}),
  ]},
  {name: 'end_1', why: '2-cut heartfelt apology: Bin scratching head bowing shyly -> Bo proud smile!', keys: [
    K(R.end_1, ['pos:0.78,0.95,5.65,0.76'], 'MCU', -24, 3, 40, {arc: 16}),
    K(R.end_1 + 2.4, ['pos:-0.35,0.96,5.7,0.76'], 'MCU', 24, 2, 40, {arc: -16, push: 1.08}),
  ]},
  {name: 'end_2', why: 'warm reverse-side angle of all 5 glowing joyfully together', keys: [
    K(R.end_2, ['pos:0.1,1.0,5.5,1.65'], 'FS', 36, 5, 42, {arc: -24}),
  ]},
  {name: 'end_3', why: 'cinematic crane-up orbit finale pulling high over the glowing porch in the dark town', keys: [
    K(R.end_3, ['pos:0.1,1.05,5.5,1.85'], 'FS', -22, 6, 44, {arc: 26, crane: 14, push: 1.05}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: R.pop1_1 + 0.05, dur: 0.16, col: '#ffffff'},
  {t: R.pop_chain_1 + 0.08, dur: 0.18, col: '#e8f0ff'},
  {t: R.twist_1 + 0.04, dur: 0.32, col: '#ffe28a'},
];
