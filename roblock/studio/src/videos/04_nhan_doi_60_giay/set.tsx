// Official Episode 04 — Bơ Ếch Xanh: "Tặng Đi Nhận Gấp Đôi, Cướp Giật Mất Gấp Đôi!"
// 85-Meter 5-Zone Sunlit Floating Market & 60s Hourglass City (ZERO Ep 1/2/3 reuse, ZERO blank single-color boxes!)
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {shotAt} from '../../engine/core/clock';
import {Blocky} from '../../engine/chars/blocky';
import {BLOCKY, bossFlyState} from './stage';
import {SHOT_REAL as R} from './timeline';
import {createEp4Textures, useSignTex, type Ep4Tex} from './worldTextures';
import {
  RiversideTownhouse, FloatingFruitBoat, StylizedTree, HarborLamp,
  GiantBalanceScale3D, AncientCoinVault3D, Hourglass60Tower3D,
  GoldTreasureChest3D, BalloonCluster3D, HeavyRock3D, MerchantCart3D, FloatingTimerBadge3D,
} from './worldPieces';

export const AUDIO = {voice: '04_nhan_doi_60_giay/voice.wav', bed: '04_nhan_doi_60_giay/bed.wav'};
export const useSetData = () => ({});

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, u: number) => a + (b - a) * clamp01(u);

/** ZONE 1: Cảng Chợ Nổi & Cầu Gỗ Nắng Vàng (x = -38..-20) */
const Zone1FloatingHarbor: React.FC<{t: number; sh: string; shT: number; tex: Ep4Tex}> = ({t, sh, shT, tex}) => {
  const archTex = useSignTex('cho_noi_60s', 512, 160, (g, w, h) => {
    g.fillStyle = '#0f172a'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#facc15'; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 50px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#fde047'; g.fillText('CHỢ NỔI 60 GIÂY', w / 2, h / 2 - 18);
    g.font = '900 32px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.fillStyle = '#4ade80'; g.fillText('TẶNG ×2  •  CƯỚP MẤT ×2', w / 2, h / 2 + 34);
  });
  const s1 = useSignTex('trai_cay_song', 320, 96, (g, w, h) => {
    g.fillStyle = '#fef3c7'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ea580c'; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12);
    g.font = '900 34px "Be Vietnam Pro", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#9a3412'; g.fillText('TRÁI CÂY TƯƠI', w / 2, h / 2 + 2);
  });
  const s2 = useSignTex('tiem_tra_sen', 320, 96, (g, w, h) => {
    g.fillStyle = '#ecfdf5'; g.fillRect(0, 0, w, h); g.strokeStyle = '#059669'; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12);
    g.font = '900 34px "Be Vietnam Pro", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#065f46'; g.fillText('TRÀ SEN ĐÁ', w / 2, h / 2 + 2);
  });
  const appleDouble = sh === 'demo_gift' && shT > 4.4;
  const bunCrushed = sh === 'price_steal' && shT > 4.2;

  return (
    <group>
      {/* Sparkling Turquoise River Canal running along South & West! */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-28, -0.35, 11.5]} receiveShadow>
        <planeGeometry args={[48, 22]} />
        <meshStandardMaterial color="#ffffff" map={tex.waterTex} roughness={0.22} metalness={0.12} />
      </mesh>
      {/* Warm Sun-Bleached Wooden Harbor Boardwalk (z = -10..+4.2) */}
      <mesh position={[-29, -0.18, -2.8]} receiveShadow>
        <boxGeometry args={[18.5, 0.36, 14.2]} />
        <meshStandardMaterial color="#ffffff" map={tex.dockPlankTex} roughness={0.78} />
      </mesh>
      {/* Wooden Pier Pilings + Rope Bollards along Waterfront Edge */}
      {[-36, -32, -28, -24, -20.5].map((px, pi) => (
        <group key={pi} position={[px, 0, 4.15]}>
          <mesh position={[0, 0.3, 0]} castShadow><cylinderGeometry args={[0.2, 0.22, 1.3, 8]} /><meshStandardMaterial color="#78350f" map={tex.woodTex} /></mesh>
          <mesh position={[0, 0.96, 0]}><sphereGeometry args={[0.22, 8, 6]} /><meshStandardMaterial color="#facc15" /></mesh>
        </group>
      ))}
      {/* Colorful Bobbing Floating Fruit Boats on the Canal! */}
      <FloatingFruitBoat position={[-33.5, -0.3, 7.2]} ry={0.18} canopyCol="#f97316" t={t} phase={0.2} tex={tex} />
      <FloatingFruitBoat position={[-26.2, -0.3, 8.2]} ry={-0.14} canopyCol="#ec4899" t={t} phase={1.8} tex={tex} />
      <FloatingFruitBoat position={[-19.0, -0.3, 7.6]} ry={0.12} canopyCol="#0ea5e9" t={t} phase={3.1} tex={tex} />

      {/* Harbor Rule Totem Signboard */}
      <group position={[-29.0, 0, -5.4]}>
        <mesh position={[-1.15, 2.1, 0]} castShadow><boxGeometry args={[0.28, 4.2, 0.28]} /><meshStandardMaterial color="#78350f" map={tex.woodTex} /></mesh>
        <mesh position={[1.15, 2.1, 0]} castShadow><boxGeometry args={[0.28, 4.2, 0.28]} /><meshStandardMaterial color="#78350f" map={tex.woodTex} /></mesh>
        <mesh position={[0, 3.35, 0]} castShadow><boxGeometry args={[3.2, 1.35, 0.28]} /><meshStandardMaterial color="#1e293b" /></mesh>
        <mesh position={[0, 3.35, 0.16]}><planeGeometry args={[3.0, 1.18]} /><meshBasicMaterial map={archTex} side={THREE.DoubleSide} /></mesh>
      </group>

      {/* Demo Props in Zone 1: Grandma's Red Apples (1 -> 2×!) & Stolen Giant Bun Boulder */}
      {(sh === 'hook_rule' || sh === 'demo_gift') && (
        <group position={[-28.5, 0.95, 0.55]}>
          <mesh position={[0, 0, 0]} castShadow><sphereGeometry args={[0.22, 12, 10]} /><meshStandardMaterial color="#ef4444" roughness={0.28} /></mesh>
          {appleDouble && (
            <mesh position={[0.42, 0.08, 0.12]} castShadow><sphereGeometry args={[0.24, 12, 10]} /><meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.25} roughness={0.24} /></mesh>
          )}
        </group>
      )}
      {sh === 'price_steal' && (
        <group position={[-24.5, bunCrushed ? 1.55 : 1.05, 0.7]}>
          <mesh castShadow>
            <sphereGeometry args={[bunCrushed ? 0.72 : 0.24, 14, 12]} />
            <meshStandardMaterial color={bunCrushed ? '#94a3b8' : '#fef3c7'} roughness={bunCrushed ? 0.9 : 0.5} />
          </mesh>
        </group>
      )}

      {/* Detailed Riverside Townhouses (z = -12.8) */}
      <RiversideTownhouse position={[-33.5, 0, -12.8]} wallCol="#fed7aa" roofCol="#c2410c" shutterCol="#ea580c" awningCol="#f97316" w={5.6} h={6.8} signTex={s1} tex={tex} />
      <RiversideTownhouse position={[-26.8, 0, -12.8]} wallCol="#a7f3d0" roofCol="#047857" shutterCol="#059669" awningCol="#10b981" w={5.8} h={7.3} signTex={s2} tex={tex} />
      <HarborLamp position={[-32.2, 0, -6.2]} />
      <HarborLamp position={[-23.2, 0, -6.2]} />
    </group>
  );
};

/** ZONE 2: Phố Lò Bánh Mì & Quầy Bóng Bay Heli (x = -20..-2) */
const Zone2DonutBalloonStreet: React.FC<{t: number; sh: string; shT: number; tex: Ep4Tex}> = ({t, sh, shT, tex}) => {
  const mitSign = useSignTex('banh_ran_mit', 512, 150, (g, w, h) => {
    g.fillStyle = '#fef9c3'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ea580c'; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 54px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#c2410c'; g.fillText('BÁNH RÁN MÍT', w / 2, h / 2 + 4);
  });
  const balSign = useSignTex('bong_bay_heli', 512, 150, (g, w, h) => {
    g.fillStyle = '#fdf2f8'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#db2777'; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 52px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#be185d'; g.fillText('BÓNG BAY HELI', w / 2, h / 2 + 4);
  });
  const showRock = sh === 'rock_trick' && shT > 1.4 || sh === 'chest_steal';
  const showStallBalloons = ['bo_intro', 'mit_bakery', 'boss_arrive', 'rock_trick', 'chest_steal', 'alarm_chase', 'mit_calm'].includes(sh);

  return (
    <group>
      {/* Festive Terracotta-Cream Market Promenade */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-11.0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[18.5, 36]} />
        <meshStandardMaterial color="#ffffff" map={tex.marketTileTex} roughness={0.76} />
      </mesh>
      {/* Mít's Honey Donut Stall at [-14.2, 0, -4.5] */}
      <group position={[-14.2, 0, -4.5]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow><boxGeometry args={[3.4, 1.12, 2.0]} /><meshStandardMaterial color="#d97706" map={tex.woodTex} roughness={0.72} /></mesh>
        <mesh position={[0, 1.18, 0.12]} castShadow><boxGeometry args={[3.6, 0.14, 2.25]} /><meshStandardMaterial color="#fef3c7" /></mesh>
        {/* Warm Honey Donuts Display Trays */}
        {[-0.95, -0.3, 0.35, 0.98].map((dx, di) => (
          <mesh key={di} position={[dx, 1.34, 0.45]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.2, 0.09, 8, 14]} />
            <meshStandardMaterial color={di % 2 === 0 ? '#f59e0b' : '#fb923c'} roughness={0.4} />
          </mesh>
        ))}
        {[[-1.6, -0.92], [1.6, -0.92], [-1.6, 0.92], [1.6, 0.92]].map(([px, pz], pi) => (
          <mesh key={pi} position={[px, 1.35, pz]} castShadow><boxGeometry args={[0.16, 2.7, 0.16]} /><meshStandardMaterial color="#78350f" map={tex.woodTex} /></mesh>
        ))}
        {Array.from({length: 6}).map((_, i) => (
          <mesh key={i} position={[-1.4 + i * 0.56, 2.7, 0.15]} rotation={[0.26, 0, 0]} castShadow>
            <boxGeometry args={[0.56, 0.12, 2.65]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#f97316' : '#fef08a'} />
          </mesh>
        ))}
        <mesh position={[0, 3.25, 1.04]} castShadow><boxGeometry args={[3.15, 0.92, 0.14]} /><meshStandardMaterial color="#9a3412" /></mesh>
        <mesh position={[0, 3.25, 1.12]}><planeGeometry args={[2.95, 0.78]} /><meshBasicMaterial map={mitSign} side={THREE.DoubleSide} /></mesh>
      </group>

      {/* Heavy 50kg Granite Boulder slammed by Bá Hộ Râu! */}
      {showRock && <HeavyRock3D position={[-13.0, 0, -1.6]} scale={1.15} />}

      {/* Balloon & Cotton Candy Stall at [-6.6, 0, -4.5] */}
      <group position={[-6.6, 0, -4.5]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow><boxGeometry args={[3.2, 1.12, 1.9]} /><meshStandardMaterial color="#ec4899" map={tex.wallTex} roughness={0.68} /></mesh>
        {[[-1.48, -0.88], [1.48, -0.88], [-1.48, 0.88], [1.48, 0.88]].map(([px, pz], pi) => (
          <mesh key={pi} position={[px, 1.35, pz]} castShadow><boxGeometry args={[0.16, 2.7, 0.16]} /><meshStandardMaterial color="#9d174d" /></mesh>
        ))}
        {Array.from({length: 6}).map((_, i) => (
          <mesh key={i} position={[-1.3 + i * 0.52, 2.7, 0.15]} rotation={[0.26, 0, 0]} castShadow>
            <boxGeometry args={[0.52, 0.12, 2.55]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#ec4899' : '#ffffff'} />
          </mesh>
        ))}
        <mesh position={[0, 3.25, 1.04]} castShadow><boxGeometry args={[3.05, 0.92, 0.14]} /><meshStandardMaterial color="#831843" /></mesh>
        <mesh position={[0, 3.25, 1.12]}><planeGeometry args={[2.86, 0.78]} /><meshBasicMaterial map={balSign} side={THREE.DoubleSide} /></mesh>
      </group>
      {showStallBalloons && <BalloonCluster3D anchor={[-6.4, 1.2, -3.2]} doubled={false} inflateK={0} t={t} />}

      {/* Background Riverside Townhouses */}
      <RiversideTownhouse position={[-16.2, 0, -12.8]} wallCol="#fef08a" roofCol="#ca8a04" shutterCol="#eab308" awningCol="#f59e0b" w={5.8} h={7.1} tex={tex} />
      <RiversideTownhouse position={[-9.6, 0, -12.8]} wallCol="#fbcfe8" roofCol="#be185d" shutterCol="#db2777" awningCol="#ec4899" w={5.8} h={6.8} tex={tex} />
      <RiversideTownhouse position={[-3.2, 0, -12.8]} wallCol="#bfdbfe" roofCol="#1d4ed8" shutterCol="#2563eb" awningCol="#3b82f6" w={5.6} h={7.4} tex={tex} />
      <HarborLamp position={[-10.4, 0, -5.8]} />
      <StylizedTree position={[-18.8, 0, -6.4]} scale={0.95} tex={tex} />
    </group>
  );
};

/** ZONE 3 & 4: Sân Cân Đòn Khổng Lồ (x = -2..+14) & Cầu Vòm Cờ / Kho Tiền Đồng Cổ (x = +14..+30) */
const Zone34ScalesAndVault: React.FC<{t: number; tex: Ep4Tex}> = ({t, tex}) => {
  const flagCols = ['#ef4444', '#facc15', '#38bdf8', '#22c55e', '#ec4899'];
  return (
    <group>
      {/* Golden Sandstone Flagstone Plaza across Zones 3, 4 & 5 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[24.0, 0.015, 0]} receiveShadow>
        <planeGeometry args={[56, 36]} />
        <meshStandardMaterial color="#ffffff" map={tex.plazaStoneTex} roughness={0.76} />
      </mesh>
      {/* Lush Sunlit Meadow Border along South Edge */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[24.0, 0.0, 12.0]} receiveShadow>
        <planeGeometry args={[62, 16]} />
        <meshStandardMaterial color="#ffffff" map={tex.grassTex} roughness={0.82} />
      </mesh>

      {/* ZONE 3 HERO: Giant Animated Brass Balance Scale at [6.0, 0, -6.2] */}
      <GiantBalanceScale3D position={[6.0, 0, -6.2]} tilt={Math.sin(t * 1.8) * 0.22} tex={tex} />

      {/* Decorative Merchant Crates & Colorful Flag Banners across Zone 3->4 */}
      {[12.5, 16.5, 28.5].map((fx, fi) => (
        <group key={fi} position={[fx, 0, -4.6]}>
          <mesh position={[0, 2.4, 0]} castShadow><cylinderGeometry args={[0.1, 0.12, 4.8, 8]} /><meshStandardMaterial color="#78350f" /></mesh>
          <mesh position={[0.6, 4.3, 0]} castShadow><boxGeometry args={[1.1, 0.65, 0.06]} /><meshStandardMaterial color={flagCols[fi % flagCols.length]} /></mesh>
        </group>
      ))}

      {/* ZONE 4 HERO: Ancient Coin Vault at [22.5, 0, -7.2] */}
      <AncientCoinVault3D position={[22.5, 0, -7.2]} tex={tex} />

      {/* Background Townhouses & Trees */}
      <RiversideTownhouse position={[3.2, 0, -13.0]} wallCol="#ddd6fe" roofCol="#6d28d9" shutterCol="#7c3aed" awningCol="#8b5cf6" w={5.8} h={7.2} tex={tex} />
      <RiversideTownhouse position={[10.0, 0, -13.0]} wallCol="#fde68a" roofCol="#b45309" shutterCol="#d97706" awningCol="#f59e0b" w={5.8} h={6.8} tex={tex} />
      <StylizedTree position={[13.8, 0, -7.8]} scale={1.1} tex={tex} />
      <StylizedTree position={[29.2, 0, -7.8]} scale={1.15} tex={tex} />
      <HarborLamp position={[1.2, 0, -5.8]} />
      <HarborLamp position={[15.2, 0, -5.8]} />
    </group>
  );
};

/** ZONE 5: Quảng Trường Tháp Đồng Hồ Cát 60 Giây (x = +30..+52) */
const Zone5HourglassSquare: React.FC<{t: number; secondsLeft: number; bellSwing: number; celebrate: boolean; tex: Ep4Tex}> = ({
  t, secondsLeft, bellSwing, celebrate, tex,
}) => {
  const confCols = ['#facc15', '#ec4899', '#38bdf8', '#22c55e', '#f97316'];
  return (
    <group>
      {/* ZONE 5 HERO LANDMARK: Towering Animated 60s Hourglass Tower at [43.5, 0, -8.2] */}
      <Hourglass60Tower3D position={[43.5, 0, -8.2]} secondsLeft={secondsLeft} bellSwing={bellSwing} tex={tex} />

      {/* Background Cheerful Square Townhouses & Trees */}
      <RiversideTownhouse position={[35.0, 0, -13.0]} wallCol="#bae6fd" roofCol="#0369a1" shutterCol="#0284c7" awningCol="#0ea5e9" w={6.2} h={7.4} tex={tex} />
      <StylizedTree position={[31.8, 0, -7.5]} scale={1.05} tex={tex} />
      <StylizedTree position={[48.5, 0, -6.5]} scale={1.15} tex={tex} />
      <HarborLamp position={[36.8, 0, -5.6]} />

      {/* Festive Confetti burst during finale! */}
      {celebrate && Array.from({length: 24}).map((_, i) => {
        const cx = 30.0 + ((i * 3.7) % 13.0);
        const cy = 6.5 - ((t * 1.4 + i * 0.45) % 6.0);
        const cz = -2.2 + ((i * 2.3) % 4.4);
        return (
          <mesh key={i} position={[cx, cy, cz]} rotation={[t * 3 + i, t * 2, i]}>
            <boxGeometry args={[0.16, 0.16, 0.03]} />
            <meshStandardMaterial color={confCols[i % confCols.length]} />
          </mesh>
        );
      })}
    </group>
  );
};

export const SetBefore: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const sh = shotAt(f).name;
  const shT = Math.max(0, t - (R[sh] ?? 0));
  const tex = useMemo(() => createEp4Textures(), []);
  const people = BLOCKY(f);

  // Live 60s Hourglass Countdown Logic!
  let secondsLeft = 60;
  if (sh === 'alarm_chase') secondsLeft = lerp(59, 44, shT / 6.2);
  else if (sh === 'mit_calm') secondsLeft = lerp(44, 38, shT / 3.0);
  else if (sh === 'balloon_shortcut') secondsLeft = lerp(38, 24, shT / 5.0);
  else if (sh === 'mit_bait') secondsLeft = lerp(24, 16, shT / 4.0);
  else if (sh === 'boss_grab') secondsLeft = lerp(16, 6, shT / 5.6);
  else if (sh === 'countdown_zero') secondsLeft = lerp(6, 0, shT / 4.2);
  else if (['punish_start', 'chest_return', 'balloon_double', 'boss_fly', 'mit_share', 'outro_rule'].includes(sh)) secondsLeft = 0;

  const bellSwing = (sh === 'countdown_zero' && shT > 3.2 || sh === 'punish_start' || sh === 'bo_intro')
    ? Math.sin(t * 14) * 0.48 : Math.sin(t * 1.6) * 0.04;

  // Dynamic Cart, Treasure Chest(s) & Balloon Cluster Positions synced to actors!
  const mit = people.find((p) => p.who === 'lily');
  const boss = people.find((p) => p.who === 'dad');
  const fly = bossFlyState(sh, shT, t);

  const showCart = ['chest_steal', 'alarm_chase', 'mit_calm', 'balloon_shortcut', 'mit_bait', 'boss_grab', 'countdown_zero', 'punish_start', 'chest_return'].includes(sh);
  const cartX = sh === 'chest_steal' ? lerp(-10.5, 5.5, shT / 5.4)
    : (sh === 'alarm_chase' ? lerp(5.5, 19.2, shT / 6.2)
    : (sh === 'mit_calm' ? 19.2
    : (sh === 'balloon_shortcut' ? lerp(19.2, 23.2, shT / 5.0)
    : (sh === 'mit_bait' ? 23.5 : 35.4))));

  // Balloon cluster follows Mít during shortcut/bait, then Bá Hộ Râu's waist, then DOUBLES & LIFTS HIM TO THE SKY!
  const mitHasBalloons = sh === 'balloon_shortcut' || sh === 'mit_bait' || (sh === 'boss_grab' && shT <= 2.2);
  const bossHasBalloons = (sh === 'boss_grab' && shT > 2.2) || ['countdown_zero', 'punish_start', 'chest_return', 'balloon_double', 'boss_fly', 'mit_share', 'outro_rule'].includes(sh);
  const doubledBalloons = ['balloon_double', 'boss_fly', 'mit_share', 'outro_rule'].includes(sh);
  const inflateK = sh === 'balloon_double' ? clamp01(shT / 2.2) : (doubledBalloons ? 1.0 : 0.0);

  // Treasure Chest(s): stolen on cart -> splits into 2× flying golden chests returning to Mít!
  const chestsFlyingBack = sh === 'chest_return';
  const chestsAtMit = ['balloon_double', 'boss_fly', 'mit_share', 'outro_rule'].includes(sh);
  const chestOnCart = ['chest_steal', 'alarm_chase', 'mit_calm', 'balloon_shortcut', 'mit_bait', 'boss_grab', 'countdown_zero', 'punish_start'].includes(sh);
  const flyU = clamp01(shT / 3.0);

  // Floating 3D Timer / Multiplier Badges (100% visible under our v8 camera!)
  let badge: {pos: [number, number, number]; text: string; color: 'green' | 'red' | 'gold'} | null = null;
  if (sh === 'demo_gift') badge = {pos: [-28.8, 2.35, 0.3], text: shT > 4.4 ? '×2!' : `${Math.max(1, Math.round(lerp(60, 1, shT / 4.4)))}s`, color: shT > 4.4 ? 'gold' : 'green'};
  else if (sh === 'price_steal') badge = {pos: [-24.5, 2.45, 0.7], text: shT > 4.2 ? '00s!' : `${Math.max(1, Math.round(lerp(10, 1, shT / 4.2)))}s!`, color: 'red'};
  else if (sh === 'mit_bakery') badge = {pos: [-14.2, 2.35, -1.55], text: shT > 4.0 ? '×2!' : '60s', color: shT > 4.0 ? 'gold' : 'green'};
  else if ((sh === 'chest_steal' || sh === 'alarm_chase' || sh === 'mit_bait' || sh === 'boss_grab') && boss) {
    badge = {pos: [boss.p[0], boss.p[1] + 2.45, boss.p[2]], text: `${Math.max(1, Math.round(secondsLeft))}s!`, color: 'red'};
  } else if (sh === 'countdown_zero' && boss) {
    badge = {pos: [boss.p[0], boss.p[1] + 2.45, boss.p[2]], text: `${Math.max(0, Math.round(secondsLeft))}s!`, color: 'red'};
  } else if (sh === 'chest_return' && mit) {
    badge = {pos: [mit.p[0], mit.p[1] + 2.45, mit.p[2]], text: '×2!', color: 'gold'};
  } else if ((sh === 'balloon_double' || sh === 'boss_fly') && boss) {
    badge = {pos: [boss.p[0], boss.p[1] + 2.55, boss.p[2]], text: '40×!', color: 'red'};
  }

  return (
    <group>
      {/* Distant Scenic Sunlit River Hills & Soft Clouds */}
      {[-30, -5, 22, 48].map((hx, hi) => (
        <mesh key={hi} position={[hx, 3.8, -32]} scale={[1.8, 0.8, 0.9]}>
          <sphereGeometry args={[12, 16, 12]} />
          <meshStandardMaterial color={hi % 2 === 0 ? '#4ade80' : '#22c55e'} roughness={0.9} />
        </mesh>
      ))}
      {[-24, 4, 30, 44].map((cx, ci) => (
        <group key={ci} position={[cx + Math.sin(t * 0.15 + ci) * 1.5, 16.5 + (ci % 2) * 2.2, -20]}>
          <mesh><sphereGeometry args={[2.2, 10, 8]} /><meshStandardMaterial color="#ffffff" roughness={0.95} /></mesh>
          <mesh position={[1.8, -0.3, 0]}><sphereGeometry args={[1.6, 10, 8]} /><meshStandardMaterial color="#ffffff" roughness={0.95} /></mesh>
          <mesh position={[-1.7, -0.35, 0]}><sphereGeometry args={[1.5, 10, 8]} /><meshStandardMaterial color="#ffffff" roughness={0.95} /></mesh>
        </group>
      ))}

      <Zone1FloatingHarbor t={t} sh={sh} shT={shT} tex={tex} />
      <Zone2DonutBalloonStreet t={t} sh={sh} shT={shT} tex={tex} />
      <Zone34ScalesAndVault t={t} tex={tex} />
      <Zone5HourglassSquare t={t} secondsLeft={secondsLeft} bellSwing={bellSwing} celebrate={sh === 'mit_share' || sh === 'outro_rule'} tex={tex} />

      {/* Dynamic Pull-Cart */}
      {showCart && <MerchantCart3D position={[cartX, 0, 0.3]} wheelRot={cartX * 2.2} tex={tex} />}

      {/* Dynamic Gold Treasure Chest(s) */}
      {chestOnCart && <GoldTreasureChest3D position={[cartX - 0.55, 0.55, 0.3]} scale={0.95} open />}
      {chestsFlyingBack && (
        <>
          <GoldTreasureChest3D position={[lerp(35.0, 31.2, flyU), Math.sin(flyU * Math.PI) * 3.4 + 0.8, 0.4]} scale={1.05} ry={t * 4} open />
          <GoldTreasureChest3D position={[lerp(35.0, 32.1, flyU), Math.sin(flyU * Math.PI) * 4.2 + 0.8, 1.0]} scale={1.05} ry={-t * 4} open />
        </>
      )}
      {chestsAtMit && (
        <>
          <GoldTreasureChest3D position={[30.5, 0, 0.3]} scale={1.05} ry={0.35} open />
          <GoldTreasureChest3D position={[31.4, 0, -0.35]} scale={1.05} ry={-0.25} open />
        </>
      )}

      {/* Dynamic 20 -> 40 GIANT Helium Balloon Cluster! */}
      {mitHasBalloons && mit && <BalloonCluster3D anchor={[mit.p[0] + 0.3, mit.p[1] + 1.35, mit.p[2]]} doubled={false} inflateK={0} t={t} />}
      {bossHasBalloons && boss && <BalloonCluster3D anchor={[boss.p[0], boss.p[1] + 1.15, boss.p[2]]} doubled={doubledBalloons} inflateK={inflateK} t={t} />}

      {/* Floating 3D Countdown / Multiplier Badge */}
      {badge && <FloatingTimerBadge3D position={badge.pos} text={badge.text} color={badge.color} />}

      {/* All Animated 3D Blocky Characters */}
      {people.map((c) => <Blocky key={c.who} c={c} />)}
    </group>
  );
};

export const SetAfter: React.FC<{f: number}> = () => null;
