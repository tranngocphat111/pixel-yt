import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'blksoft'],            // Bright lively daytime power-draw ceremony!
  [R.price_gate, 'blknight'],// Eerie dark flash-forward to the Monster Gate
  [R.friends_1, 'blksoft'],  // Sunny showcase of Bin/Na/Ti/Bo powers
  [R.orb_2, 'blknight'],     // Brief dark warning if Light Orb is lost
  [R.bo_1, 'blksoft'],       // Sunny plaza Bơ rank F draw & teasing
  [R.gramp_1, 'blknight'],   // Warm lantern evening at the edge guard post with Grandpa
  [R.light_back, 'blknight'],// Radiant golden-lit night finale after Orb returns!
];

export const MOOD = (f: number) => {
  const t = f / 30;
  if (t >= R.steal_dark && t < R.light_back) return 0.94; // Pitch-dark blackout crisis!
  if (t >= R.moon_1 && t < R.steal_dark) return 0.62;     // Blood moon tension
  if (t >= R.price_gate && t < R.friends_1) return 0.55;
  if (t >= R.orb_2 && t < R.bo_1) return 0.65;
  if (t >= R.gramp_1 && t < R.moon_1) return 0.25;
  return 0.0;
};
