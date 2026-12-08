// Reusable Pixar-Detailed 3D Architectural & Story Props for Episode 04 ("Tặng Đi Nhận Gấp Đôi!")
import React from 'react';
import * as THREE from 'three';
import type {Ep4Tex} from './worldTextures';
import {useSignTex} from './worldTextures';

/** Layered Waterfront Townhouse (ceramic roof, recessed windows + shutters + flowerboxes, striped awning, sign) */
export const RiversideTownhouse: React.FC<{
  position: [number, number, number];
  wallCol: string; roofCol: string; shutterCol: string; awningCol: string;
  w?: number; h?: number; signTex?: THREE.CanvasTexture; tex: Ep4Tex;
}> = ({position, wallCol, roofCol, shutterCol, awningCol, w = 5.6, h = 6.8, signTex, tex}) => (
  <group position={position}>
    {/* Stone Plinth Base */}
    <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
      <boxGeometry args={[w + 0.25, 0.9, 4.6]} />
      <meshStandardMaterial color="#cbd5e1" map={tex.vaultStoneTex} roughness={0.85} />
    </mesh>
    {/* Textured Plaster-Brick Facade */}
    <mesh position={[0, h * 0.5 + 0.35, 0]} castShadow receiveShadow>
      <boxGeometry args={[w, h, 4.3]} />
      <meshStandardMaterial color={wallCol} map={tex.wallTex} roughness={0.78} />
    </mesh>
    {/* Decorative Cornice & Floor Belt */}
    <mesh position={[0, h * 0.52, 2.2]} castShadow>
      <boxGeometry args={[w + 0.22, 0.22, 0.24]} />
      <meshStandardMaterial color="#fffbeb" roughness={0.6} />
    </mesh>
    <mesh position={[0, h + 0.38, 0]} castShadow>
      <boxGeometry args={[w + 0.36, 0.28, 4.72]} />
      <meshStandardMaterial color="#fef3c7" roughness={0.62} />
    </mesh>
    {/* Sloped Ceramic Tiled Roof */}
    <mesh position={[0, h + 1.5, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
      <coneGeometry args={[w * 0.72, 2.25, 4]} />
      <meshStandardMaterial color={roofCol} map={tex.roofTex} roughness={0.68} />
    </mesh>
    {/* Upper Recessed Framed Windows with Shutters & Flowerboxes */}
    {[-w * 0.26, w * 0.26].map((wx, wi) => (
      <group key={wi} position={[wx, h * 0.72, 2.16]}>
        <mesh><boxGeometry args={[1.18, 1.38, 0.14]} /><meshStandardMaterial color="#ffffff" roughness={0.5} /></mesh>
        <mesh position={[0, 0, 0.05]}><boxGeometry args={[0.96, 1.16, 0.08]} /><meshStandardMaterial color="#bae6fd" roughness={0.2} metalness={0.15} /></mesh>
        <mesh position={[0, 0, 0.1]}><boxGeometry args={[0.08, 1.16, 0.04]} /><meshStandardMaterial color="#ffffff" /></mesh>
        <mesh position={[0, 0, 0.1]}><boxGeometry args={[0.96, 0.08, 0.04]} /><meshStandardMaterial color="#ffffff" /></mesh>
        {/* Shutters */}
        <mesh position={[-0.78, 0, 0.05]} castShadow><boxGeometry args={[0.32, 1.32, 0.08]} /><meshStandardMaterial color={shutterCol} roughness={0.6} /></mesh>
        <mesh position={[0.78, 0, 0.05]} castShadow><boxGeometry args={[0.32, 1.32, 0.08]} /><meshStandardMaterial color={shutterCol} roughness={0.6} /></mesh>
        {/* Terracotta Flowerbox + Blossoms */}
        <mesh position={[0, -0.76, 0.16]} castShadow><boxGeometry args={[1.22, 0.26, 0.34]} /><meshStandardMaterial color="#c2410c" roughness={0.75} /></mesh>
        {[-0.36, 0, 0.36].map((fx, fi) => (
          <mesh key={fi} position={[fx, -0.56, 0.18]}>
            <sphereGeometry args={[0.14, 8, 6]} />
            <meshStandardMaterial color={fi === 1 ? '#facc15' : '#fb7185'} roughness={0.5} />
          </mesh>
        ))}
      </group>
    ))}
    {/* Ground Wooden Doorway + Striped Market Awning */}
    <mesh position={[0, 1.35, 2.16]} castShadow>
      <boxGeometry args={[1.38, 2.1, 0.16]} />
      <meshStandardMaterial color="#78350f" map={tex.woodTex} roughness={0.7} />
    </mesh>
    <mesh position={[0.45, 1.32, 2.28]}><sphereGeometry args={[0.08, 8, 6]} /><meshStandardMaterial color="#fbbf24" metalness={0.7} roughness={0.25} /></mesh>
    {Array.from({length: 7}).map((_, ai) => (
      <mesh key={ai} position={[-w * 0.42 + ai * (w * 0.14), 2.72, 2.68]} rotation={[0.36, 0, 0]} castShadow>
        <boxGeometry args={[w * 0.142, 0.1, 1.35]} />
        <meshStandardMaterial color={ai % 2 === 0 ? awningCol : '#ffffff'} roughness={0.55} />
      </mesh>
    ))}
    {signTex && (
      <group position={[0, 3.45, 2.3]}>
        <mesh castShadow><boxGeometry args={[3.1, 0.86, 0.14]} /><meshStandardMaterial color="#451a03" /></mesh>
        <mesh position={[0, 0, 0.08]}><planeGeometry args={[2.92, 0.72]} /><meshBasicMaterial map={signTex} side={THREE.DoubleSide} /></mesh>
      </group>
    )}
  </group>
);

/** Colorful Floating Fruit Sampan Boat bobbing gently on turquoise canal water! */
export const FloatingFruitBoat: React.FC<{
  position: [number, number, number]; ry?: number; canopyCol?: string; t: number; phase?: number; tex: Ep4Tex;
}> = ({position, ry = 0, canopyCol = '#f97316', t, phase = 0, tex}) => {
  const bob = Math.sin(t * 2.1 + phase) * 0.07;
  const roll = Math.sin(t * 1.7 + phase) * 0.04;
  return (
    <group position={[position[0], position[1] + bob, position[2]]} rotation={[roll, ry, roll * 0.6]}>
      {/* Wooden Boat Hull */}
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.56, 1.45]} />
        <meshStandardMaterial color="#9a5b2c" map={tex.woodTex} roughness={0.75} />
      </mesh>
      {/* Tapered Bow & Stern */}
      <mesh position={[1.95, 0.34, 0]} rotation={[0, 0, 0.25]} castShadow><boxGeometry args={[0.95, 0.48, 1.15]} /><meshStandardMaterial color="#78350f" map={tex.woodTex} /></mesh>
      <mesh position={[-1.95, 0.34, 0]} rotation={[0, 0, -0.25]} castShadow><boxGeometry args={[0.95, 0.48, 1.15]} /><meshStandardMaterial color="#78350f" map={tex.woodTex} /></mesh>
      {/* Colorful Fruit Crates (Red Apples, Golden Mangoes, Green Melons) */}
      {[[-0.85, '#ef4444'], [0.0, '#facc15'], [0.85, '#22c55e']].map(([fx, col], fi) => (
        <group key={fi} position={[fx as number, 0.68, 0]}>
          <mesh castShadow><boxGeometry args={[0.72, 0.36, 0.96]} /><meshStandardMaterial color="#b45309" map={tex.woodTex} /></mesh>
          {[-0.18, 0.16].map((ax, ai) => [-0.22, 0.22].map((az, azi) => (
            <mesh key={`${ai}_${azi}`} position={[ax, 0.24, az]} castShadow>
              <sphereGeometry args={[0.16, 10, 8]} />
              <meshStandardMaterial color={col as string} roughness={0.35} />
            </mesh>
          )))}
        </group>
      ))}
      {/* Bamboo Canopy Posts + Striped Canopy */}
      {[[-1.1, -0.62], [1.1, -0.62], [-1.1, 0.62], [1.1, 0.62]].map(([px, pz], pi) => (
        <mesh key={pi} position={[px, 1.15, pz]}><cylinderGeometry args={[0.04, 0.04, 1.4, 6]} /><meshStandardMaterial color="#d97706" /></mesh>
      ))}
      <mesh position={[0, 1.85, 0]} castShadow><boxGeometry args={[2.5, 0.12, 1.55]} /><meshStandardMaterial color={canopyCol} roughness={0.6} /></mesh>
    </group>
  );
};

/** Lush Multi-Cluster Stylized Tropical Tree */
export const StylizedTree: React.FC<{position: [number, number, number]; scale?: number; tex: Ep4Tex}> = ({position, scale = 1, tex}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 1.35, 0]} castShadow><cylinderGeometry args={[0.24, 0.36, 2.7, 8]} /><meshStandardMaterial color="#78350f" map={tex.woodTex} roughness={0.85} /></mesh>
    <mesh position={[0, 3.0, 0]} castShadow><sphereGeometry args={[1.25, 12, 10]} /><meshStandardMaterial color="#22c55e" roughness={0.72} /></mesh>
    <mesh position={[-0.75, 2.55, 0.4]} castShadow><sphereGeometry args={[0.85, 10, 8]} /><meshStandardMaterial color="#16a34a" roughness={0.74} /></mesh>
    <mesh position={[0.78, 2.65, -0.25]} castShadow><sphereGeometry args={[0.88, 10, 8]} /><meshStandardMaterial color="#4ade80" roughness={0.7} /></mesh>
    <mesh position={[0.12, 3.72, 0.15]} castShadow><sphereGeometry args={[0.72, 10, 8]} /><meshStandardMaterial color="#86efac" roughness={0.68} /></mesh>
  </group>
);

/** Decorative Harbor Street Lamp */
export const HarborLamp: React.FC<{position: [number, number, number]}> = ({position}) => (
  <group position={position}>
    <mesh position={[0, 0.3, 0]} castShadow><cylinderGeometry args={[0.18, 0.24, 0.6, 8]} /><meshStandardMaterial color="#334155" metalness={0.5} /></mesh>
    <mesh position={[0, 2.2, 0]} castShadow><cylinderGeometry args={[0.07, 0.1, 3.4, 8]} /><meshStandardMaterial color="#1e293b" metalness={0.6} /></mesh>
    <mesh position={[0, 4.05, 0]}><sphereGeometry args={[0.28, 12, 10]} /><meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={1.1} /></mesh>
    <mesh position={[0, 4.35, 0]}><coneGeometry args={[0.36, 0.26, 8]} /><meshStandardMaterial color="#1e293b" /></mesh>
  </group>
);

/** ZONE 3 HERO LANDMARK: Giant Animated Brass Balance Scales ("SÂN CÂN ĐÒN") */
export const GiantBalanceScale3D: React.FC<{position: [number, number, number]; tilt: number; tex: Ep4Tex}> = ({position, tilt, tex}) => {
  const signTex = useSignTex('san_can_don', 512, 128, (g, w, h) => {
    g.fillStyle = '#fffbeb'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#d97706'; g.lineWidth = 12; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 54px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#92400e'; g.fillText('SÂN CÂN ĐÒN ×2', w / 2, h / 2 + 3);
  });
  const armL = 2.6;
  const dy = Math.sin(tilt) * armL;
  return (
    <group position={position}>
      {/* Carved Stone Pedestal */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow><boxGeometry args={[3.4, 1.0, 2.4]} /><meshStandardMaterial color="#d6c5a3" map={tex.vaultStoneTex} roughness={0.8} /></mesh>
      <mesh position={[0, 0.55, 1.24]}><planeGeometry args={[2.8, 0.7]} /><meshBasicMaterial map={signTex} side={THREE.DoubleSide} /></mesh>
      {/* Towering Brass Central Pillar */}
      <mesh position={[0, 3.3, 0]} castShadow><cylinderGeometry args={[0.24, 0.36, 4.8, 12]} /><meshStandardMaterial color="#eab308" metalness={0.68} roughness={0.28} /></mesh>
      <mesh position={[0, 5.85, 0]} castShadow><sphereGeometry args={[0.42, 12, 10]} /><meshStandardMaterial color="#facc15" metalness={0.72} roughness={0.22} /></mesh>
      {/* Tilting Brass Balance Crossbeam */}
      <group position={[0, 5.4, 0]} rotation={[0, 0, tilt]}>
        <mesh castShadow><boxGeometry args={[5.6, 0.24, 0.24]} /><meshStandardMaterial color="#f59e0b" metalness={0.7} roughness={0.26} /></mesh>
      </group>
      {/* Left Brass Pan (1 Gold Coin Pile) */}
      <group position={[-armL * Math.cos(tilt), 5.4 - dy, 0]}>
        <mesh position={[0, -1.0, 0]}><cylinderGeometry args={[0.04, 0.04, 2.0, 6]} /><meshStandardMaterial color="#b45309" metalness={0.7} /></mesh>
        <mesh position={[0, -2.0, 0]} castShadow><cylinderGeometry args={[0.92, 0.62, 0.26, 14]} /><meshStandardMaterial color="#facc15" metalness={0.65} roughness={0.3} /></mesh>
        <mesh position={[0, -1.78, 0]} castShadow><cylinderGeometry args={[0.48, 0.52, 0.22, 10]} /><meshStandardMaterial color="#fde047" metalness={0.8} roughness={0.2} /></mesh>
      </group>
      {/* Right Brass Pan (2× Double Gold Coin Pile!) */}
      <group position={[armL * Math.cos(tilt), 5.4 + dy, 0]}>
        <mesh position={[0, -1.0, 0]}><cylinderGeometry args={[0.04, 0.04, 2.0, 6]} /><meshStandardMaterial color="#b45309" metalness={0.7} /></mesh>
        <mesh position={[0, -2.0, 0]} castShadow><cylinderGeometry args={[0.92, 0.62, 0.26, 14]} /><meshStandardMaterial color="#facc15" metalness={0.65} roughness={0.3} /></mesh>
        <mesh position={[-0.25, -1.74, 0]} castShadow><cylinderGeometry args={[0.36, 0.4, 0.34, 10]} /><meshStandardMaterial color="#fde047" metalness={0.8} roughness={0.2} /></mesh>
        <mesh position={[0.25, -1.74, 0]} castShadow><cylinderGeometry args={[0.36, 0.4, 0.34, 10]} /><meshStandardMaterial color="#fde047" metalness={0.8} roughness={0.2} /></mesh>
      </group>
    </group>
  );
};

/** ZONE 4 HERO LANDMARK: Ornate Ancient Coin Vault ("KHO TIỀN ĐỒNG") */
export const AncientCoinVault3D: React.FC<{position: [number, number, number]; tex: Ep4Tex}> = ({position, tex}) => {
  const vaultSign = useSignTex('kho_tien_dong', 512, 140, (g, w, h) => {
    g.fillStyle = '#3b0764'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#facc15'; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 54px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#fef08a'; g.fillText('KHO TIỀN ĐỒNG', w / 2, h / 2 + 4);
  });
  return (
    <group position={position}>
      {/* Grand Cut-Stone Vault Building */}
      <mesh position={[0, 3.4, 0]} castShadow receiveShadow><boxGeometry args={[8.2, 6.8, 4.6]} /><meshStandardMaterial color="#e7dcc6" map={tex.vaultStoneTex} roughness={0.76} /></mesh>
      {/* Classical Gilded Columns */}
      {[-3.4, -1.8, 1.8, 3.4].map((cx, ci) => (
        <group key={ci} position={[cx, 0, 2.4]}>
          <mesh position={[0, 0.35, 0]} castShadow><boxGeometry args={[0.78, 0.7, 0.78]} /><meshStandardMaterial color="#ca8a04" metalness={0.55} /></mesh>
          <mesh position={[0, 3.1, 0]} castShadow><cylinderGeometry args={[0.28, 0.32, 5.1, 10]} /><meshStandardMaterial color="#fef3c7" roughness={0.6} /></mesh>
          <mesh position={[0, 5.8, 0]} castShadow><boxGeometry args={[0.8, 0.45, 0.8]} /><meshStandardMaterial color="#ca8a04" metalness={0.55} /></mesh>
        </group>
      ))}
      {/* Triangular Temple Pediment Roof */}
      <mesh position={[0, 7.6, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[6.1, 2.2, 4]} /><meshStandardMaterial color="#581c87" map={tex.roofTex} roughness={0.62} /></mesh>
      {/* Giant Circular Brass Vault Door with Spokes */}
      <mesh position={[0, 2.25, 2.38]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[1.45, 1.45, 0.24, 20]} />
        <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.3} />
      </mesh>
      <mesh position={[0, 2.25, 2.52]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.18, 1.18, 0.14, 18]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.78} roughness={0.22} />
      </mesh>
      {[0, Math.PI / 3, (2 * Math.PI) / 3].map((ang, ai) => (
        <mesh key={ai} position={[0, 2.25, 2.62]} rotation={[0, 0, ang]}>
          <boxGeometry args={[1.55, 0.14, 0.1]} />
          <meshStandardMaterial color="#fef08a" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
      {/* Signboard */}
      <mesh position={[0, 5.55, 2.56]} castShadow><boxGeometry args={[4.4, 1.15, 0.18]} /><meshStandardMaterial color="#facc15" /></mesh>
      <mesh position={[0, 5.55, 2.66]}><planeGeometry args={[4.2, 1.0]} /><meshBasicMaterial map={vaultSign} side={THREE.DoubleSide} /></mesh>
    </group>
  );
};

/** ZONE 5 HERO LANDMARK: Towering Animated 60-Second Hourglass Tower ("THÁP ĐỒNG HỒ CÁT 60 GIÂY") */
export const Hourglass60Tower3D: React.FC<{
  position: [number, number, number]; secondsLeft: number; bellSwing: number; tex: Ep4Tex;
}> = ({position, secondsLeft, bellSwing, tex}) => {
  const secInt = Math.max(0, Math.min(60, Math.round(secondsLeft)));
  const urgent = secInt <= 10;
  const frac = secInt / 60;
  const digTex = useSignTex(`hg_dig_${secInt}_${urgent ? 'r' : 'g'}`, 320, 140, (g, w, h) => {
    g.fillStyle = urgent ? '#450a0a' : '#0f172a'; g.fillRect(0, 0, w, h);
    g.strokeStyle = urgent ? '#ef4444' : '#facc15'; g.lineWidth = 12; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 84px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = urgent ? '#ff4d4d' : '#fde047';
    g.fillText(`${String(secInt).padStart(2, '0')}s`, w / 2, h / 2 + 4);
  });
  return (
    <group position={position}>
      {/* Stone & Gold Tower Base */}
      <mesh position={[0, 2.2, 0]} castShadow receiveShadow><boxGeometry args={[5.4, 4.4, 5.4]} /><meshStandardMaterial color="#e7dcc6" map={tex.vaultStoneTex} roughness={0.78} /></mesh>
      {/* Mid Tower Frame with 4 Gold Pillars holding the GIANT 3D Hourglass */}
      {[[-2.1, -2.1], [2.1, -2.1], [-2.1, 2.1], [2.1, 2.1]].map(([px, pz], pi) => (
        <mesh key={pi} position={[px, 7.2, pz]} castShadow><boxGeometry args={[0.56, 5.8, 0.56]} /><meshStandardMaterial color="#d97706" metalness={0.62} roughness={0.3} /></mesh>
      ))}
      {/* Giant Hourglass Top & Bottom Gold Caps */}
      <mesh position={[0, 9.9, 0]} castShadow><cylinderGeometry args={[2.1, 2.1, 0.36, 16]} /><meshStandardMaterial color="#eab308" metalness={0.7} roughness={0.24} /></mesh>
      <mesh position={[0, 4.5, 0]} castShadow><cylinderGeometry args={[2.1, 2.1, 0.36, 16]} /><meshStandardMaterial color="#eab308" metalness={0.7} roughness={0.24} /></mesh>
      {/* Translucent Glass Hourglass Bulbs */}
      <mesh position={[0, 8.5, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[1.65, 2.5, 16]} /><meshStandardMaterial color="#e0f2fe" transparent opacity={0.36} roughness={0.12} /></mesh>
      <mesh position={[0, 5.9, 0]}><coneGeometry args={[1.65, 2.5, 16]} /><meshStandardMaterial color="#e0f2fe" transparent opacity={0.36} roughness={0.12} /></mesh>
      {/* Animated Upper & Lower Golden Sand Cones + Falling Sand Stream! */}
      {frac > 0.02 && (
        <mesh position={[0, 7.25 + frac * 1.15, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[1.4 * Math.sqrt(frac), 2.1 * frac, 14]} />
          <meshStandardMaterial color={urgent ? '#fb923c' : '#facc15'} emissive={urgent ? '#ea580c' : '#d97706'} emissiveIntensity={0.35} roughness={0.5} />
        </mesh>
      )}
      <mesh position={[0, 4.75 + (1 - frac) * 1.0, 0]}>
        <coneGeometry args={[1.45 * Math.max(0.2, Math.sqrt(1 - frac)), Math.max(0.25, 2.1 * (1 - frac)), 14]} />
        <meshStandardMaterial color="#facc15" emissive="#ca8a04" emissiveIntensity={0.25} roughness={0.55} />
      </mesh>
      {secInt > 0 && secInt < 60 && (
        <mesh position={[0, 6.2, 0]}><cylinderGeometry args={[0.07, 0.07, 2.6, 6]} /><meshStandardMaterial color="#fde047" emissive="#facc15" emissiveIntensity={0.9} /></mesh>
      )}
      {/* Live Digital Countdown Signboard on Front Face */}
      <mesh position={[0, 3.1, 2.82]} castShadow><boxGeometry args={[3.4, 1.5, 0.18]} /><meshStandardMaterial color="#1e293b" /></mesh>
      <mesh position={[0, 3.1, 2.93]}><planeGeometry args={[3.15, 1.32]} /><meshBasicMaterial map={digTex} side={THREE.DoubleSide} /></mesh>
      {/* Belfry + 4 Supporting Pillars + Swinging Brass Bell + Spire Roof */}
      <mesh position={[0, 10.35, 0]} castShadow><boxGeometry args={[5.8, 0.52, 5.8]} /><meshStandardMaterial color="#fef3c7" /></mesh>
      {[[-1.95, -1.95], [1.95, -1.95], [-1.95, 1.95], [1.95, 1.95]].map(([px, pz], pi) => (
        <mesh key={pi} position={[px, 11.65, pz]} castShadow><boxGeometry args={[0.42, 2.3, 0.42]} /><meshStandardMaterial color="#fef3c7" roughness={0.55} /></mesh>
      ))}
      <group position={[0, 12.1, 0]} rotation={[0, 0, bellSwing]}>
        <mesh position={[0, -0.55, 0]} castShadow><coneGeometry args={[0.72, 1.1, 14]} /><meshStandardMaterial color="#facc15" metalness={0.78} roughness={0.22} /></mesh>
      </group>
      <mesh position={[0, 14.3, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[3.9, 3.4, 4]} /><meshStandardMaterial color="#0284c7" map={tex.roofTex} roughness={0.58} /></mesh>
      <mesh position={[0, 16.3, 0]}><sphereGeometry args={[0.32, 10, 8]} /><meshStandardMaterial color="#facc15" metalness={0.8} roughness={0.2} /></mesh>
    </group>
  );
};

/** Detailed Gold Treasure Chest overflowing with glittering coins */
export const GoldTreasureChest3D: React.FC<{
  position: [number, number, number]; scale?: number; open?: boolean; ry?: number;
}> = ({position, scale = 1, open = true, ry = 0}) => (
  <group position={position} rotation={[0, ry, 0]} scale={scale}>
    <mesh position={[0, 0.24, 0]} castShadow><boxGeometry args={[0.78, 0.44, 0.52]} /><meshStandardMaterial color="#78350f" roughness={0.62} /></mesh>
    {/* Gold Iron Bands */}
    {[-0.28, 0.28].map((bx, bi) => (
      <mesh key={bi} position={[bx, 0.24, 0]}><boxGeometry args={[0.09, 0.47, 0.55]} /><meshStandardMaterial color="#facc15" metalness={0.75} roughness={0.24} /></mesh>
    ))}
    {/* Lid */}
    <mesh position={[0, open ? 0.56 : 0.48, open ? -0.18 : 0]} rotation={[open ? -0.95 : 0, 0, 0]} castShadow>
      <boxGeometry args={[0.8, 0.16, 0.54]} />
      <meshStandardMaterial color="#92400e" roughness={0.58} />
    </mesh>
    {/* Glittering Gold Coins Mound */}
    {open && (
      <group position={[0, 0.48, 0]}>
        {[-0.2, 0, 0.2].map((cx, ci) => (
          <mesh key={ci} position={[cx, 0.06 + (ci === 1 ? 0.05 : 0), 0]} castShadow>
            <sphereGeometry args={[0.16, 10, 8]} />
            <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.45} metalness={0.8} roughness={0.18} />
          </mesh>
        ))}
      </group>
    )}
  </group>
);

/** Joyful 20-Balloon OR 40-GIANT-Balloon Helium Cluster! */
export const BalloonCluster3D: React.FC<{
  anchor: [number, number, number]; doubled: boolean; inflateK?: number; t: number;
}> = ({anchor, doubled, inflateK = 0, t}) => {
  const cols = ['#facc15', '#fbbf24', '#f97316', '#ec4899', '#38bdf8', '#22c55e', '#fde047', '#a855f7'];
  const count = doubled ? 36 : 16;
  const rScale = 1.0 + inflateK * 0.65;
  const spread = 1.0 + inflateK * 0.55;
  return (
    <group position={anchor}>
      {Array.from({length: count}).map((_, i) => {
        const ring = i < 8 ? 0 : (i < 20 ? 1 : 2);
        const idxInRing = ring === 0 ? i : (ring === 1 ? i - 8 : i - 20);
        const totalInRing = ring === 0 ? 8 : (ring === 1 ? 12 : 16);
        const ang = (idxInRing / totalInRing) * Math.PI * 2 + ring * 0.45;
        const rad = (ring === 0 ? 0.36 : (ring === 1 ? 0.82 : 1.38)) * spread;
        const hBase = doubled
          ? (ring === 0 ? 2.55 : (ring === 1 ? 2.15 : 1.75)) + (i % 3) * 0.22
          : (ring === 0 ? 1.55 : 1.25) + (i % 3) * 0.16;
        const bx = Math.cos(ang) * rad + Math.sin(t * 2.4 + i) * 0.06;
        const bz = Math.sin(ang) * rad + Math.cos(t * 2.1 + i) * 0.06;
        const by = hBase * (1 + inflateK * 0.22) + Math.sin(t * 2.8 + i * 0.7) * 0.07;
        const col = cols[i % cols.length];
        const bRad = (0.26 + (i % 3) * 0.03) * rScale;
        // String from anchor (0,0,0) to balloon bottom
        const len = Math.hypot(bx, by, bz);
        return (
          <group key={i}>
            <mesh position={[bx * 0.5, by * 0.5, bz * 0.5]} rotation={[Math.atan2(bz, by), 0, -Math.atan2(bx, by)]}>
              <cylinderGeometry args={[0.012, 0.012, len, 4]} />
              <meshStandardMaterial color="#f8fafc" />
            </mesh>
            <mesh position={[bx, by, bz]} scale={[1, 1.18, 1]} castShadow>
              <sphereGeometry args={[bRad, 12, 10]} />
              <meshStandardMaterial color={col} roughness={0.22} metalness={0.12} emissive={col} emissiveIntensity={0.12} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/** Heavy 50kg Granite Boulder ("Tảng Đá 50 Ký") */
export const HeavyRock3D: React.FC<{position: [number, number, number]; scale?: number}> = ({position, scale = 1}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.42, 0]} castShadow receiveShadow><dodecahedronGeometry args={[0.52, 0]} /><meshStandardMaterial color="#64748b" roughness={0.92} /></mesh>
    <mesh position={[0.22, 0.25, 0.16]} castShadow><dodecahedronGeometry args={[0.32, 0]} /><meshStandardMaterial color="#475569" roughness={0.94} /></mesh>
  </group>
);

/** Bá Hộ Râu's Ornate Pull-Cart with Spoked Wheels */
export const MerchantCart3D: React.FC<{position: [number, number, number]; wheelRot: number; tex: Ep4Tex}> = ({position, wheelRot, tex}) => (
  <group position={position}>
    <mesh position={[0, 0.42, 0]} castShadow receiveShadow><boxGeometry args={[2.5, 0.22, 1.65]} /><meshStandardMaterial color="#991b1b" map={tex.woodTex} roughness={0.62} /></mesh>
    <mesh position={[0, 0.72, -0.76]} castShadow><boxGeometry args={[2.5, 0.52, 0.14]} /><meshStandardMaterial color="#7f1d1d" map={tex.woodTex} /></mesh>
    <mesh position={[0, 0.72, 0.76]} castShadow><boxGeometry args={[2.5, 0.52, 0.14]} /><meshStandardMaterial color="#7f1d1d" map={tex.woodTex} /></mesh>
    <mesh position={[-1.18, 0.72, 0]} castShadow><boxGeometry args={[0.14, 0.52, 1.56]} /><meshStandardMaterial color="#facc15" metalness={0.5} /></mesh>
    {[[-0.85, -0.88], [0.85, -0.88], [-0.85, 0.88], [0.85, 0.88]].map(([wx, wz], wi) => (
      <group key={wi} position={[wx, 0.36, wz]} rotation={[Math.PI / 2, 0, -wheelRot]}>
        <mesh castShadow><cylinderGeometry args={[0.36, 0.36, 0.14, 14]} /><meshStandardMaterial color="#451a03" roughness={0.75} /></mesh>
        <mesh><cylinderGeometry args={[0.16, 0.16, 0.16, 10]} /><meshStandardMaterial color="#facc15" metalness={0.7} /></mesh>
      </group>
    ))}
  </group>
);

/** Floating 3D Status / Countdown Badge above Character or Item (`60s`, `59s!`, `×2!`) */
export const FloatingTimerBadge3D: React.FC<{
  position: [number, number, number]; text: string; color: 'green' | 'red' | 'gold';
}> = ({position, text, color}) => {
  const tex = useSignTex(`fbadge_${text}_${color}`, 320, 112, (g, w, h) => {
    const bg = color === 'red' ? '#7f1d1d' : (color === 'gold' ? '#451a03' : '#064e3b');
    const br = color === 'red' ? '#ff4d4d' : (color === 'gold' ? '#facc15' : '#4ade80');
    const fg = color === 'red' ? '#fef08a' : (color === 'gold' ? '#fde047' : '#bbf7d0');
    g.fillStyle = bg;
    g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 24); g.fill();
    g.strokeStyle = br; g.lineWidth = 10; g.stroke();
    g.font = '900 58px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = fg; g.fillText(text, w / 2, h / 2 + 3);
  });
  return (
    <mesh position={position}>
      <planeGeometry args={[1.45, 0.52]} />
      <meshBasicMaterial map={tex} transparent side={THREE.DoubleSide} />
    </mesh>
  );
};
