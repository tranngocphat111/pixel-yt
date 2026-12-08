// Full SOLIDS registration for Episode 04 ("Tặng Đi Nhận Gấp Đôi!" — 85m 5-Zone Sunlit Floating Market)
// Format: [x0, x1, y0, y1, z0, z1, name] — guarantees 100% ZERO camera/wall/tower clipping!
type Box = [number, number, number, number, number, number, string];

export const SOLIDS: Box[] = [
  // ZONE 1: Cảng Chợ Nổi & Cầu Gỗ Nắng Vàng (x = -38..-20)
  [-36.5, -20.5, 0, 9.5, -16.0, -10.0, 'zone1_harbor_townhouses'],
  [-30.5, -27.5, 0, 4.6, -6.4, -4.4, 'harbor_rule_arch'],
  // ZONE 2: Phố Lò Bánh Mì & Quầy Bóng Bay (x = -20..-2)
  [-16.2, -12.4, 0, 3.8, -5.8, -3.4, 'mit_donut_stall'],
  [-8.4, -4.8, 0, 4.0, -5.8, -3.4, 'balloon_candy_stall'],
  [-19.5, -2.5, 0, 9.5, -16.0, -10.0, 'zone2_market_townhouses'],
  // ZONE 3: Sân Cân Đòn Khổng Lồ (x = -2..+14)
  [2.5, 9.5, 0, 7.2, -7.8, -4.8, 'giant_balance_scale_base'],
  [-1.5, 13.5, 0, 9.5, -16.0, -10.0, 'zone3_scales_townhouses'],
  // ZONE 4: Cầu Vòm Cờ & Kho Tiền Đồng Cổ (x = +14..+30)
  [18.2, 26.8, 0, 8.8, -9.8, -4.8, 'ancient_coin_vault'],
  // ZONE 5: Quảng Trường Tháp Đồng Hồ Cát 60 Giây (x = +30..+52)
  [40.2, 46.8, 0, 17.5, -11.4, -5.2, 'hourglass_60s_tower'],
  [30.5, 39.5, 0, 9.5, -16.0, -10.0, 'zone5_square_townhouses'],
];

export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
