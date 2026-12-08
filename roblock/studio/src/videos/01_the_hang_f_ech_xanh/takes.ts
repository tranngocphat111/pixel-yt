// Official Episode 01 — Bơ Ếch Xanh: "Thẻ Hạng F: Năng Lực Ếch Xanh"
// ~76 rapid cinematic cuts (1.2s - 3.3s MAX per camera angle!) across 5 distinct 3D zones!
// ZERO back-to-back repeated camera angles, ZERO wall/lamp clipping!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  // =========================================================================
  // ACT 1: HOOK & PRICE (Power Machine -> Card F -> Eerie Monster Gate)
  // =========================================================================
  {name: 'hook_wide', why: 'hero wide low-angle revealing giant glowing Power Machine & cheering kids!', keys: [
    K(R.hook_wide, ['pos:-2.4,1.6,12.2,2.1'], 'FS', -154, 6, 46, {arc: 16, push: 1.08}),
  ]},
  {name: 'hook_machine', why: 'dramatic upward crash zoom onto the glowing SIÊU NĂNG LỰC machine screen & Bo pulling lever!', keys: [
    K(R.hook_machine, ['pos:-2.8,1.95,13.0,1.45'], 'MS', 164, -6, 46, {fov1: 32, push: 1.12}),
  ]},
  {name: 'price_card', why: 'tight Dutch-tilted close-up showing horrified Bo & floating gray F card side-by-side!', keys: [
    K(R.price_card, ['pos:-2.45,1.2,11.4,0.95'], 'MCU', -164, 2, 42, {fov1: 32, roll: -4}),
  ]},
  {name: 'price_gate', why: '2-cut spooky flash-forward: wide open-road view of glowing purple Monster Gate -> tight scared Bo!', keys: [
    K(R.price_gate, ['pos:-24.8,1.8,12.5,2.2'], 'FS', 92, 10, 46, {arc: -12}),
    K(R.price_gate + 1.65, ['pos:-23.2,0.98,12.5,0.82'], 'MCU', 72, 2, 40, {roll: 5, push: 1.12}),
  ]},

  // =========================================================================
  // ACT 2: POWER SHOWCASE (Bin Lightning, Na Ice, Giant Ti, Light Orb Rule)
  // =========================================================================
  {name: 'friends_1', why: '2-cut energetic sunny showcase: wide orbit of 3 glowing S/A cards -> punch-in!', keys: [
    K(R.friends_1, ['pos:-1.4,1.15,11.5,1.65'], 'FS', -144, 6, 44, {arc: 22}),
    K(R.friends_1 + 1.7, ['pos:-1.4,1.1,11.4,1.05'], 'MS', 152, 2, 40, {push: 1.1}),
  ]},
  {name: 'bin_card', why: 'hero low-angle close-up on Bin flexing his blazing Red S Lightning card', keys: [
    K(R.bin_card, ['pos:-1.2,1.1,11.4,0.92'], 'MCU', -164, -4, 40, {arc: 20, push: 1.1}),
  ]},
  {name: 'bin_dash', why: 'low lengthwise highway tracking chasing lightning-streaking Bin!', keys: [
    K(R.bin_dash, ['pos:-2.0,0.85,13.8,1.25'], 'MS', 140, 2, 42),
    K(R.bin_dash + 0.05, ['pos:3.5,0.85,13.8,1.25'], 'MS', 156, 2, 42, {move: 'dolly', dur: 1.15}),
  ]},
  {name: 'bin_bakery', why: 'far-side BAKERY storefront angle as Bin celebrates with hot bread!', keys: [
    K(R.bin_bakery, ['pos:5.6,1.0,18.8,1.05'], 'MS', -148, 3, 40, {arc: -22, push: 1.1}),
  ]},
  {name: 'na_card', why: 'bright side angle across GROCERY row showing Na & her glowing Cyan A Ice card', keys: [
    K(R.na_card, ['pos:-5.2,1.08,18.2,0.98'], 'MCU', 148, 3, 40, {arc: 18, push: 1.08}),
  ]},
  {name: 'na_ice', why: 'low hero shot as shimmering blue Ice Crystal spikes burst out!', keys: [
    K(R.na_ice, ['pos:-5.2,1.1,18.0,1.45'], 'MS', -154, 2, 44, {arc: -20, push: 1.1}),
  ]},
  {name: 'ti_card', why: 'low upward heroic shot of Ti flexing with Gold A Giant card', keys: [
    K(R.ti_card, ['pos:5.5,1.05,13.4,1.15'], 'MS', -142, -5, 42, {arc: 18, push: 1.08}),
  ]},
  {name: 'ti_lift', why: '2-cut spectacle: worm-eye wide Giant Ti lifting Ice Cream Truck overhead -> laughing close-up!', keys: [
    K(R.ti_lift, ['pos:5.5,2.0,13.4,2.3'], 'FS', -156, -6, 48, {arc: 22}),
    K(R.ti_lift + 1.8, ['pos:5.5,2.2,13.4,1.5'], 'MS', 148, -4, 44, {push: 1.12}),
  ]},
  {name: 'orb_1', why: '2-cut sacred rule: high sweeping plaza orbit around golden Light Orb -> radiant close-up!', keys: [
    K(R.orb_1, ['pos:2.4,1.55,12.6,1.8'], 'FS', 142, 16, 46, {arc: -24}),
    K(R.orb_1 + 2.3, ['pos:2.4,1.85,12.6,1.0'], 'MCU', -152, -4, 40, {push: 1.14}),
  ]},
  {name: 'orb_2', why: 'chilling night crash zoom on scared Bo & dark empty pedestal warning', keys: [
    K(R.orb_2, ['pos:1.4,1.15,11.8,1.05'], 'MS', -144, 2, 44, {fov1: 31, roll: -5}),
  ]},

  // =========================================================================
  // ACT 3: MEET BƠ, GRAY RANK F, FROG JUMP & 3M TONGUE, TEASING
  // =========================================================================
  {name: 'bo_1', why: 'hero front close-up on Bo adjusting his iconic avocado frog beanie!', keys: [
    K(R.bo_1, ['pos:-2.8,0.98,11.2,0.78'], 'MCU', -164, 2, 38, {arc: 20, push: 1.08}),
  ]},
  {name: 'bo_card', why: 'side close-up showing Bo dejectedly staring at his gray F card', keys: [
    K(R.bo_card, ['pos:-2.7,1.05,11.2,0.95'], 'MCU', 146, 4, 40, {arc: -18, push: 1.1}),
  ]},
  {name: 'bo_jump', why: '2-cut comic frog leap: low ground angle watching Bo spring sky-high -> laughing friends reaction!', keys: [
    K(R.bo_jump, ['pos:-2.4,1.15,11.4,1.45'], 'FS', -152, -4, 44, {arc: 20}),
    K(R.bo_jump + 2.3, ['pos:-1.6,1.1,11.6,1.4'], 'MS', 148, 4, 42, {arc: -18}),
  ]},
  {name: 'bo_tongue', why: '2-cut sticky pink 3m tongue demo: wide side shot showing full 3m beam -> awkward close-up!', keys: [
    K(R.bo_tongue, ['pos:-1.4,1.0,11.4,1.7'], 'FS', -172, 4, 46, {arc: 14}),
    K(R.bo_tongue + 2.0, ['pos:-2.6,0.98,11.4,0.85'], 'MCU', 158, 2, 38, {push: 1.1}),
  ]},
  {name: 'tease_1', why: 'over-Bo-shoulder angle watching Bin wave his glowing S card & point mocking Bo!', keys: [
    K(R.tease_1, ['pos:-1.8,1.0,11.4,1.45'], 'MS', -138, 3, 42, {arc: 20, push: 1.08}),
  ]},
  {name: 'tease_2', why: 'punchy low-angle close-up on Bin laughing & shouting "Bơ Bắt Ruồi!"', keys: [
    K(R.tease_2, ['pos:-1.1,1.0,11.3,0.82'], 'MCU', 148, -2, 40, {fov1: 31, roll: 4}),
  ]},
  {name: 'walk_1', why: 'sympathetic close tracking beside downcast Bo walking away from laughing crowd', keys: [
    K(R.walk_1, ['pos:-4.8,0.95,10.6,1.15'], 'MS', -154, 4, 42, {arc: 18}),
  ]},
  {name: 'walk_2', why: 'long lonely bird-eye shot down the 400m street as tiny Bo trudges to the edge guard booth', keys: [
    K(R.walk_2, ['pos:-20.5,1.0,10.6,1.9'], 'FS', 142, 16, 46, {arc: -16}),
  ]},

  // =========================================================================
  // ACT 4: WARM GUARD BOOTH EVENING WITH GRANDPA
  // =========================================================================
  {name: 'gramp_1', why: 'cozy lantern-lit wide shot of Grandpa bringing hot rice to Bo at the wooden guard booth', keys: [
    K(R.gramp_1, ['pos:-22.4,1.05,9.2,1.35'], 'MS', -18, 6, 42, {arc: -12}),
  ]},
  {name: 'gramp_2', why: 'tender reverse close-up of Grandpa reaching over to pat Bo frog hat', keys: [
    K(R.gramp_2, ['pos:-22.5,1.08,9.2,0.98'], 'MCU', -28, 3, 40, {arc: 18, push: 1.08}),
  ]},
  {name: 'gramp_3', why: 'warm close-up on wise Grandpa speaking the planted line under lantern light', keys: [
    K(R.gramp_3, ['pos:-21.8,1.18,9.2,0.82'], 'MCU', 32, 2, 38, {arc: -18, push: 1.1}),
  ]},
  {name: 'gramp_4', why: '2-cut over-Grandpa-shoulder to Bo listening -> warm two-shot under glowing lantern', keys: [
    K(R.gramp_4, ['pos:-23.0,1.02,9.2,0.78'], 'CU', -24, 2, 38, {push: 1.08}),
    K(R.gramp_4 + 2.2, ['pos:-22.4,1.1,9.2,1.25'], 'MS', 18, 5, 42, {arc: 16}),
  ]},
  {name: 'doubt_1', why: 'tight sweet close-up on Bo nodding twice for Grandpa', keys: [
    K(R.doubt_1, ['pos:-23.0,1.0,9.2,0.72'], 'CU', 22, 2, 38, {push: 1.08}),
  ]},
  {name: 'doubt_2', why: '2-cut doubt: side close-up Bo staring at gray F card with ? icon -> ominous glance toward purple gate!', keys: [
    K(R.doubt_2, ['pos:-23.0,1.0,9.2,0.82'], 'MCU', -42, 2, 40, {arc: 18}),
    K(R.doubt_2 + 2.4, ['pos:-24.5,1.5,11.0,1.8'], 'FS', 82, 6, 44, {push: 1.08}),
  ]},

  // =========================================================================
  // ACT 5: BLOOD MOON, EXPLODING MONSTER GATE, BLACKOUT & S/A POWERS FAIL!
  // =========================================================================
  {name: 'moon_1', why: 'epic skyward low-angle tilting up past scared Bo to the giant crimson Blood Moon!', keys: [
    K(R.moon_1, ['pos:-22.4,2.8,11.0,1.4'], 'MS', -164, -8, 48, {roll: -6, push: 1.12}),
  ]},
  {name: 'moon_siren', why: 'dutch-tilted tight close-up on Bo clapping hands over ears as siren wails', keys: [
    K(R.moon_siren, ['pos:-22.4,0.98,10.2,0.78'], 'MCU', 24, 2, 42, {fov1: 31, roll: 6}),
  ]},
  {name: 'gate_boom', why: '2-cut explosion: wide blast of shattering Monster Gate -> low-angle Bo ducking flying shards!', keys: [
    K(R.gate_boom, ['pos:-25.4,2.1,12.5,2.2'], 'FS', 88, 5, 48, {roll: -7, push: 1.14}),
    K(R.gate_boom + 1.65, ['pos:-22.4,0.88,10.2,0.95'], 'MCU', 42, 4, 42, {roll: 6, arc: 14}),
  ]},
  {name: 'mon_1', why: 'creepy low-angle Dutch tilt watching the Translucent Glass Monster glide cleanly onto the street!', keys: [
    K(R.mon_1, ['pos:-21.5,1.2,12.5,1.25'], 'MS', 96, 4, 42, {roll: -6, arc: -16}),
  ]},
  {name: 'mon_2', why: '2-cut invisible terror: tight spooky glowing violet eyes close-up -> lengthwise street pursuit!', keys: [
    K(R.mon_2, ['pos:-16.5,1.15,12.5,0.95'], 'MCU', 132, 3, 40, {fov1: 30, roll: 5}),
    K(R.mon_2 + 2.7, ['pos:-13.5,1.0,12.2,1.9'], 'FS', 106, 8, 46, {arc: 14}),
  ]},
  {name: 'steal_1', why: 'dramatic push-in as invisible claws snatch the glowing Light Orb off the pedestal!', keys: [
    K(R.steal_1, ['pos:2.2,1.5,12.6,1.45'], 'MS', -154, 4, 44, {fov1: 31, roll: -5}),
  ]},
  {name: 'steal_dark', why: 'high bird-eye Dutch tilt over the suddenly pitch-black square with terrified tiny kids', keys: [
    K(R.steal_dark, ['pos:1.8,1.1,11.6,2.1'], 'FS', 144, 20, 48, {roll: 7, arc: -20}),
  ]},
  {name: 'bin_fail_1', why: 'intense low-angle tracking chasing Lightning Bin charging into the dark!', keys: [
    K(R.bin_fail_1, ['pos:1.8,0.9,13.6,1.35'], 'MS', -152, 2, 42, {roll: -5, arc: 18}),
  ]},
  {name: 'bin_fail_2', why: '2-cut slapstick crash: side shot Bin slamming into lamp post -> close-up dizzy on the ground!', keys: [
    K(R.bin_fail_2, ['pos:7.8,1.0,15.6,1.35'], 'MS', -144, 4, 42, {roll: 7, push: 1.12}),
    K(R.bin_fail_2 + 1.9, ['pos:8.1,0.55,15.8,0.88'], 'MCU', 148, 8, 40, {roll: -4, arc: -18}),
  ]},
  {name: 'na_fail_1', why: 'front-low angle as Na blasts shimmering ice spikes across the dark street!', keys: [
    K(R.na_fail_1, ['pos:4.4,0.95,15.4,1.35'], 'MS', -162, -2, 42, {arc: 18, push: 1.1}),
  ]},
  {name: 'na_fail_2', why: '2-cut whiff: wide upward tilt watching monster leap onto BAKERY roof -> stunned Na!', keys: [
    K(R.na_fail_2, ['pos:5.2,2.6,20.0,1.9'], 'FS', -156, -10, 46, {roll: -5, push: 1.1}),
    K(R.na_fail_2 + 1.8, ['pos:4.2,1.0,14.8,0.9'], 'MCU', 146, 2, 40, {arc: -18}),
  ]},
  {name: 'ti_fail_1', why: 'worm-eye low angle of Giant Ti slamming the empty asphalt while monster mocks above!', keys: [
    K(R.ti_fail_1, ['pos:5.4,1.45,16.5,1.9'], 'FS', -144, -6, 46, {roll: 6, arc: 18}),
  ]},
  {name: 'mon_roof', why: '2-cut towering threat: high roof close-up of monster holding Orb sky-high -> scary low angle from street!', keys: [
    K(R.mon_roof, ['pos:5.7,5.0,22.3,1.25'], 'MCU', -158, -4, 42, {fov1: 30, roll: -6}),
    K(R.mon_roof + 2.5, ['pos:5.4,4.2,21.4,2.1'], 'FS', -170, -8, 48, {roll: 5, push: 1.12}),
  ]},
  {name: 'panic_all', why: 'dutch-tilted group orbit around Bin, Na & Ti screaming helplessly looking up', keys: [
    K(R.panic_all, ['pos:4.6,1.0,16.5,1.55'], 'MS', -146, 4, 44, {roll: -6, arc: 24}),
  ]},

  // =========================================================================
  // ACT 6: HERO CLIMAX — FROG JUMP, 3M PINK TONGUE SNAP, FLOUR REVEAL, GOLD S!
  // =========================================================================
  {name: 'recall_1', why: 'dramatic tight push-in onto Bo eyes snapping wide with realization!', keys: [
    K(R.recall_1, ['pos:2.4,1.0,17.2,0.72'], 'CU', -160, 2, 42, {fov1: 29, push: 1.1}),
  ]},
  {name: 'aim_1', why: '2-cut hero focus: intense low-angle crouch -> reverse upward glance at golden Orb halo!', keys: [
    K(R.aim_1, ['pos:2.4,0.82,17.2,0.88'], 'MCU', 148, -2, 40, {arc: -18, push: 1.1}),
    K(R.aim_1 + 2.5, ['pos:5.2,4.8,21.6,1.4'], 'MS', -152, -12, 44, {fov1: 31}),
  ]},
  {name: 'jump_hero', why: '2-cut epic frog leap: dynamic tracking upward as Bo soars onto the bakery overhang!', keys: [
    K(R.jump_hero, ['pos:2.8,2.2,18.4,1.65'], 'FS', -144, -6, 46, {roll: -6, arc: 22}),
    K(R.jump_hero + 1.8, ['pos:3.25,3.2,19.5,1.15'], 'MS', 142, 4, 42, {push: 1.1}),
  ]},
  {name: 'snap_1', why: 'lightning-fast punch-in on Bo unleashing the pink sticky 3m tongue: CHOP!', keys: [
    K(R.snap_1, ['pos:3.6,3.4,20.0,1.05'], 'MCU', -154, 0, 44, {fov1: 30, roll: 7}),
  ]},
  {name: 'snap_2', why: 'epic wide rooftop angle showing the full 3m glowing pink tongue latching onto the golden Orb!', keys: [
    K(R.snap_2, ['pos:4.5,4.4,20.9,2.1'], 'FS', -138, 4, 48, {roll: -5, arc: 20}),
  ]},
  {name: 'snap_3', why: 'dynamic reverse angle as Bo yanks the glowing Orb right out of the monster claws!', keys: [
    K(R.snap_3, ['pos:4.0,3.8,20.4,1.55'], 'MS', 144, 2, 44, {roll: 5, push: 1.12}),
  ]},
  {name: 'flour_1', why: 'tight Dutch-tilted shot of monster stumbling right beside the white flour bucket!', keys: [
    K(R.flour_1, ['pos:5.4,4.7,22.2,1.15'], 'MS', -162, 2, 42, {roll: -7, push: 1.12}),
  ]},
  {name: 'flour_2', why: '2-cut flour blast: close-up bucket tipping -> explosive snowy white cloud covering monster!', keys: [
    K(R.flour_2, ['pos:5.3,4.6,22.2,1.25'], 'MS', 148, 3, 42, {arc: -20}),
    K(R.flour_2 + 2.1, ['pos:5.5,4.7,22.1,1.05'], 'MCU', -154, -2, 40, {fov1: 31, roll: 5}),
  ]},
  {name: 'reveal_1', why: '2-cut THE 1-IMAGE TWIST: crisp close-up of tiny white flour-covered grumpy monster -> laughing Bo!', keys: [
    K(R.reveal_1, ['pos:5.5,4.7,22.1,0.92'], 'MCU', -164, 2, 40, {fov1: 30, push: 1.1}),
    K(R.reveal_1 + 2.1, ['pos:2.8,3.3,19.5,0.95'], 'MCU', 142, -2, 38, {arc: 18}),
  ]},
  {name: 'reveal_2', why: '2-cut tumble: tracking tiny floured monster tumbling down -> landing plop on street!', keys: [
    K(R.reveal_2, ['pos:5.2,2.2,20.6,1.6'], 'FS', -144, 6, 46, {roll: 6, arc: -18}),
    K(R.reveal_2 + 2.1, ['pos:5.0,0.65,19.2,1.05'], 'MS', 152, 8, 42, {push: 1.1}),
  ]},

  // =========================================================================
  // FINALE: LIGHT RETURNS, FRIENDS CHEER, GRAY F -> GOLD S, ICONIC CLOSING!
  // =========================================================================
  {name: 'light_back', why: 'glorious golden crane shot as Light Orb blazes back over the whole illuminated square!', keys: [
    K(R.light_back, ['pos:2.4,1.6,11.6,2.2'], 'FS', -152, 12, 48, {arc: 24, push: 1.06}),
  ]},
  {name: 'cheer_1', why: '3-cut warm celebration: friends rushing around Bo -> shy Bin scratching head & thumbs-up -> wide laugh!', keys: [
    K(R.cheer_1, ['pos:2.4,1.05,10.8,1.55'], 'MS', 146, 4, 42, {arc: -20}),
    K(R.cheer_1 + 2.2, ['pos:1.3,1.0,10.9,0.85'], 'MCU', -162, 2, 38, {push: 1.08}),
    K(R.cheer_1 + 4.4, ['pos:2.6,1.1,11.0,1.7'], 'FS', -142, 6, 44, {arc: 18}),
  ]},
  {name: 'card_evolve_1', why: 'dramatic tight crash zoom onto Bo & the shaking gray F card side-by-side!', keys: [
    K(R.card_evolve_1, ['pos:2.1,1.25,10.6,0.95'], 'MCU', -172, 1, 42, {fov1: 30, roll: -3}),
  ]},
  {name: 'card_evolve_2', why: 'heroic golden orbit around beaming Bo & the blazing GOLD S ECH THAN card side-by-side!', keys: [
    K(R.card_evolve_2, ['pos:2.1,1.3,10.6,1.1'], 'MCU', 164, -3, 42, {arc: -20, push: 1.08}),
  ]},
  {name: 'end_1', why: '2-cut triumphant frog hero: beaming close-up on Bo -> reverse group cheer with Grandpa!', keys: [
    K(R.end_1, ['pos:2.4,1.05,10.6,0.82'], 'MCU', -158, 2, 38, {arc: 18, push: 1.08}),
    K(R.end_1 + 1.9, ['pos:2.2,1.15,11.0,1.65'], 'FS', 144, 6, 44, {arc: -18}),
  ]},
  {name: 'end_2', why: '2-cut epic finale crane-up over the blazing gold plaza & cheering Bơ Ếch Xanh!', keys: [
    K(R.end_2, ['pos:2.4,1.2,10.8,1.5'], 'MS', -148, 4, 42, {arc: 20}),
    K(R.end_2 + 2.0, ['pos:2.4,1.5,11.2,2.4'], 'FS', -164, 18, 48, {push: 0.92}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: R.gate_boom, a: 0.85, c: '#c870ff'},      // Purple monster gate explosion flash!
  {t: R.steal_dark, a: 0.65, c: '#ffe88a'},     // Orb stolen flash -> pitch dark!
  {t: R.snap_1, a: 0.45, c: '#ff70b8'},         // Pink frog tongue CHOP! flash!
  {t: R.flour_2 + 0.8, a: 0.75, c: '#ffffff'},  // Snowy white flour explosion flash!
  {t: R.light_back, a: 0.9, c: '#fff0a8'},      // Radiant golden light return!
  {t: R.card_evolve_2, a: 0.95, c: '#ffe442'},  // Blazing Gold Rank S evolution flash!
];
