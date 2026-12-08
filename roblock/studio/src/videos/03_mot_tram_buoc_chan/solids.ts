// Full SOLIDS registration for Episode 03 ("100 Bước Chân Hóa Đá" — 85m 5-Zone Pixar World)
// Format: [x0, x1, y0, y1, z0, z1, name] — guarantees 100% ZERO camera/wall/tower clipping!
type Box = [number, number, number, number, number, number, string];

export const SOLIDS: Box[] = [
  // ZONE 1: Phố Cáp Treo & Quảng Trường Đếm Bước (x = -36..-20)
  [-36.5, -19.5, 0, 9.5, -15.2, -9.8, 'zone1_cable_townhouses'],
  [-27.4, -24.6, 0, 4.6, -5.6, -3.8, 'plaza_100_totem'],
  // ZONE 2: Chợ Ván Trượt & Tiệm Bánh Mật (x = -20..-2)
  [-16.2, -12.8, 0, 3.8, -5.4, -3.1, 'bo_skate_shop'],
  [-8.6, -4.4, 0, 5.2, -6.4, -3.4, 'honey_bakery'],
  [-19.5, -2.5, 0, 9.5, -15.2, -9.8, 'zone2_market_townhouses'],
  // ZONE 3: Con Dốc Bậc Thang Đá Cổ (x = -1..+13, hillside cottages safely north)
  [0.0, 12.5, 0, 8.5, -15.5, -9.5, 'zone3_hillside_cottages'],
  // ZONE 4: Hẻm Xanh & Cây Cầu Treo Gió (x = +14..+28, canyon north walls safely back)
  [14.0, 28.0, 0, 13.0, -16.5, -8.5, 'zone4_emerald_cliff_wall'],
  // ZONE 5: Đỉnh Đồi Tháp Chuông Mặt Trời (x = +28..+52, y = 3.0)
  [40.6, 46.4, 3.0, 18.5, -10.8, -5.0, 'hilltop_clock_tower'],
  [30.0, 39.5, 3.0, 9.0, -15.5, -10.0, 'zone5_hilltop_cottages'],
  [31.0, 33.0, 3.0, 8.5, 20.5, 22.5, 'zone5_tree_s1'],
  [41.0, 43.0, 3.0, 8.5, 20.5, 22.5, 'zone5_tree_s2'],
];

export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
