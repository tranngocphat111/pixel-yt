import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'blknight'],
  [R.race_1, 'blksoft'],
  [R.rule_1, 'blknight'],
  [R.kitchen_1, 'blkkitchen'],
  [R.dusk_1, 'blknight'],
];

export const INTERIOR = {
  shots: ['kitchen_1', 'kitchen_2', 'dad_1', 'dad_2', 'doubt_1', 'doubt_2'],
  centre: [1.0, 8.6] as [number, number],
  pool: [1.0, 1.0, 8.6] as [number, number, number],
  lamp: [1.0, 2.35, 8.6] as [number, number, number],
  lampPt: [1.0, 2.25, 8.6] as [number, number, number],
  cool: [0.0, 2.2, 6.0] as [number, number, number],
  warm: [1.0, 2.55, 8.6] as [number, number, number],
};

export const MOOD = (f: number) => {
  const t = f / 30;
  if (t >= R.pop_chain_1 && t < R.twist_1) return 0.94;
  if (t >= R.dusk_1 && t < R.pop_chain_1) return 0.45;
  if (t < R.race_1 || (t >= R.rule_1 && t < R.kitchen_1)) return 0.35;
  return 0.0;
};
