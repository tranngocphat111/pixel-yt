// Every building, kiosk, pedestal & skyline block of Rainbow Shopping Plaza registered in SOLIDS
// Format: [x0, x1, y0, y1, z0, z1, name] — so `--gates` catches 100% of wall/kiosk camera occlusions!
type Box = [number, number, number, number, number, number, string];

export const SOLIDS: Box[] = [
  // 1. Tiệm Bánh Chị Mai (center [-8.2, 2.0], size 5.0 x 5.4 x 6.8)
  [-10.75, -5.65, 0, 5.5, -1.45, 5.45, 'bakery_shop'],
  // 2. Showroom Siêu Xe Đỏ (center [9.2, -1.5], size 4.4 x 5.5 x 7.6)
  [6.95, 11.45, 0, 5.6, -5.35, 2.35, 'supercar_showroom'],
  // 3. Quầy Kem 5% (center [-4.5, -8.5], size 4.4 x 4.2 x 3.2)
  [-6.75, -2.25, 0, 4.3, -10.15, -6.85, 'ice_cream_kiosk'],
  // 4. Central Candy Crown Pedestal pillar (center [0, 0], radius ~0.68)
  [-0.68, 0.68, 0, 2.4, -0.68, 0.68, 'crown_pedestal'],
  // 5. Three Smile Scanner kiosks
  [1.45, 2.65, 0, 2.5, 0.2, 0.95, 'scanner_plaza'],
  [4.2, 4.9, 0, 2.4, 0.6, 1.8, 'scanner_car'],
  [-3.85, -2.75, 0, 2.2, -6.85, -6.25, 'scanner_ice'],
  // 6. Outer Pastel Skyline Ring (r = 30..34m)
  [-31, -21, 0, 15, -30, -22, 'skyline_nw'],
  [-17.5, -6.5, 0, 17, -35, -27, 'skyline_nnw'],
  [-3, 9, 0, 14, -35, -27, 'skyline_nne'],
  [13, 23, 0, 18, -32, -24, 'skyline_ne'],
  [27, 35, 0, 15, -19.5, -8.5, 'skyline_ene'],
  [27, 35, 0, 16, 0.5, 11.5, 'skyline_ese'],
  [18.5, 29.5, 0, 14, 21, 29, 'skyline_se'],
  [0, 12, 0, 16, 28, 36, 'skyline_sse'],
  [-19.5, -8.5, 0, 15, 27, 35, 'skyline_ssw'],
  [-34, -26, 0, 17, 10.5, 21.5, 'skyline_wsw'],
  [-34, -26, 0, 14, -10.5, 0.5, 'skyline_wnw'],
];

export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
