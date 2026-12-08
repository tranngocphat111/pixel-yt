// Pixar-Grade Modular 3D Architectural Components for Episode 03 ("100 Bước Chân Hóa Đá")
// ZERO blank single-color boxes anywhere in camera view!
import React from 'react';
import * as THREE from 'three';
import type {useStepsTextures} from './worldTextures';

type Tex = ReturnType<typeof useStepsTextures>;

export const FramedWindow: React.FC<{
  position: [number, number, number];
  shutterCol?: string;
  flowerCol?: string;
  warmGlow?: boolean;
  w?: number;
  h?: number;
}> = ({position, shutterCol = '#2563eb', flowerCol = '#ff4d8d', warmGlow = false, w = 1.15, h = 1.25}) => (
  <group position={position}>
    <mesh position={[0, 0, 0.02]}>
      <boxGeometry args={[w, h, 0.06]} />
      <meshStandardMaterial
        color={warmGlow ? '#fef08a' : '#7dd3fc'}
        emissive={warmGlow ? '#fde047' : '#0284c7'}
        emissiveIntensity={warmGlow ? 0.45 : 0.14}
        roughness={0.18}
        metalness={0.2}
      />
    </mesh>
    <mesh position={[0, h / 2 + 0.05, 0.06]}><boxGeometry args={[w + 0.22, 0.11, 0.12]} /><meshStandardMaterial color="#ffffff" roughness={0.45} /></mesh>
    <mesh position={[0, -h / 2 - 0.06, 0.08]}><boxGeometry args={[w + 0.28, 0.13, 0.18]} /><meshStandardMaterial color="#f1f5f9" roughness={0.5} /></mesh>
    <mesh position={[-w / 2 - 0.05, 0, 0.06]}><boxGeometry args={[0.1, h + 0.08, 0.12]} /><meshStandardMaterial color="#ffffff" roughness={0.45} /></mesh>
    <mesh position={[w / 2 + 0.05, 0, 0.06]}><boxGeometry args={[0.1, h + 0.08, 0.12]} /><meshStandardMaterial color="#ffffff" roughness={0.45} /></mesh>
    <mesh position={[0, 0, 0.065]}><boxGeometry args={[0.07, h, 0.07]} /><meshStandardMaterial color="#ffffff" /></mesh>
    <mesh position={[0, 0.05, 0.065]}><boxGeometry args={[w, 0.07, 0.07]} /><meshStandardMaterial color="#ffffff" /></mesh>
    {[-1, 1].map((s) => (
      <group key={s} position={[s * (w / 2 + 0.24), 0, 0.06]}>
        <mesh castShadow><boxGeometry args={[0.28, h + 0.04, 0.07]} /><meshStandardMaterial color={shutterCol} roughness={0.6} /></mesh>
      </group>
    ))}
    <group position={[0, -h / 2 - 0.16, 0.18]}>
      <mesh castShadow><boxGeometry args={[w + 0.14, 0.22, 0.24]} /><meshStandardMaterial color="#c2410c" roughness={0.78} /></mesh>
      {[-0.35, -0.11, 0.12, 0.35].map((fx, fi) => (
        <group key={fi} position={[fx, 0.15, 0]}>
          <mesh><dodecahedronGeometry args={[0.14, 0]} /><meshStandardMaterial color="#22c55e" roughness={0.75} /></mesh>
          <mesh position={[0, 0.09, 0.06]}><sphereGeometry args={[0.075, 8, 6]} /><meshStandardMaterial color={fi % 2 === 0 ? flowerCol : '#fde047'} /></mesh>
        </group>
      ))}
    </group>
  </group>
);

export const DetailedTownhouse: React.FC<{
  position: [number, number, number];
  wallCol: string;
  roofCol: string;
  shutterCol: string;
  awningCol: string;
  w?: number;
  h?: number;
  d?: number;
  signTex?: THREE.Texture;
  tex: Tex;
}> = ({position, wallCol, roofCol, shutterCol, awningCol, w = 5.6, h = 6.8, d = 4.6, signTex, tex}) => (
  <group position={position}>
    <mesh position={[0, 0.35, 0]} castShadow receiveShadow><boxGeometry args={[w + 0.22, 0.7, d + 0.22]} /><meshStandardMaterial color="#cbd5e1" map={tex.facadeTex} roughness={0.82} /></mesh>
    <mesh position={[0, h / 2 + 0.35, 0]} castShadow receiveShadow><boxGeometry args={[w, h - 0.35, d]} /><meshStandardMaterial color={wallCol} map={tex.facadeTex} roughness={0.62} /></mesh>
    {[-w / 2, w / 2].map((px, pi) => (
      <mesh key={pi} position={[px, h / 2 + 0.2, d / 2 - 0.02]} castShadow><boxGeometry args={[0.36, h, 0.26]} /><meshStandardMaterial color="#fffbeb" roughness={0.55} /></mesh>
    ))}
    <mesh position={[0, 2.75, d / 2 + 0.08]}><boxGeometry args={[w + 0.32, 0.22, 0.26]} /><meshStandardMaterial color="#ffffff" roughness={0.5} /></mesh>
    <mesh position={[0, h + 0.12, 0]} castShadow><boxGeometry args={[w + 0.48, 0.28, d + 0.48]} /><meshStandardMaterial color="#ffffff" roughness={0.5} /></mesh>
    <group position={[0, h + 0.25, 0]}>
      <mesh position={[0, 0.92, 0]} rotation={[0, Math.PI / 4, 0]} scale={[w / (d * 0.92), 1, 1]} castShadow>
        <cylinderGeometry args={[0.55, d * 0.72, 1.85, 4]} />
        <meshStandardMaterial color={roofCol} map={tex.roofTex} roughness={0.72} />
      </mesh>
      <mesh position={[w * 0.3, 1.65, -0.4]} castShadow><boxGeometry args={[0.66, 1.4, 0.66]} /><meshStandardMaterial color="#b45309" map={tex.facadeTex} roughness={0.8} /></mesh>
      <mesh position={[w * 0.3, 2.38, -0.4]}><boxGeometry args={[0.82, 0.14, 0.82]} /><meshStandardMaterial color="#e2e8f0" roughness={0.7} /></mesh>
      <group position={[0, 0.95, d * 0.36]}>
        <mesh castShadow><boxGeometry args={[1.35, 1.15, 1.0]} /><meshStandardMaterial color="#fffbeb" roughness={0.55} /></mesh>
        <mesh position={[0, 0.78, 0]} rotation={[0, Math.PI / 4, 0]}><cylinderGeometry args={[0.05, 1.05, 0.55, 4]} /><meshStandardMaterial color={roofCol} roughness={0.7} /></mesh>
        <mesh position={[0, 0, 0.52]}><boxGeometry args={[0.85, 0.75, 0.06]} /><meshStandardMaterial color="#bae6fd" roughness={0.18} /></mesh>
        <mesh position={[0, 0, 0.56]}><boxGeometry args={[0.06, 0.75, 0.05]} /><meshStandardMaterial color="#ffffff" /></mesh>
        <mesh position={[0, 0, 0.56]}><boxGeometry args={[0.85, 0.06, 0.05]} /><meshStandardMaterial color="#ffffff" /></mesh>
      </group>
    </group>
    <FramedWindow position={[-w * 0.25, 4.35, d / 2]} shutterCol={shutterCol} flowerCol="#ff4d8d" w={1.12} h={1.3} />
    <FramedWindow position={[w * 0.25, 4.35, d / 2]} shutterCol={shutterCol} flowerCol="#fb923c" w={1.12} h={1.3} />
    {h >= 6.8 && (
      <>
        <FramedWindow position={[-w * 0.25, 6.08, d / 2]} shutterCol={shutterCol} flowerCol="#f472b6" w={1.0} h={1.0} />
        <FramedWindow position={[w * 0.25, 6.08, d / 2]} shutterCol={shutterCol} flowerCol="#38bdf8" w={1.0} h={1.0} />
      </>
    )}
    <group position={[-w * 0.24, 1.18, d / 2 + 0.04]}>
      <mesh castShadow><boxGeometry args={[1.18, 2.15, 0.14]} /><meshStandardMaterial color="#7c2d12" map={tex.woodTex} roughness={0.6} /></mesh>
      <mesh position={[0, 0.38, 0.08]}><boxGeometry args={[0.76, 0.85, 0.05]} /><meshStandardMaterial color="#fef08a" emissive="#fde047" emissiveIntensity={0.45} /></mesh>
    </group>
    <FramedWindow position={[w * 0.2, 1.48, d / 2]} shutterCol={shutterCol} flowerCol="#facc15" warmGlow w={1.85} h={1.25} />
    <group position={[0, 2.58, d / 2 + 0.65]}>
      {Array.from({length: 8}).map((_, i) => {
        const sw = (w - 0.5) / 8;
        return (
          <mesh key={i} position={[-(w - 0.5) / 2 + (i + 0.5) * sw, 0, 0]} rotation={[0.32, 0, 0]} castShadow>
            <boxGeometry args={[sw + 0.01, 0.12, 1.35]} />
            <meshStandardMaterial color={i % 2 === 0 ? awningCol : '#ffffff'} roughness={0.55} />
          </mesh>
        );
      })}
    </group>
    {signTex && (
      <group position={[0, 3.06, d / 2 + 0.18]}>
        <mesh castShadow><boxGeometry args={[2.8, 0.72, 0.12]} /><meshStandardMaterial color="#78350f" /></mesh>
        <mesh position={[0, 0, 0.07]}><planeGeometry args={[2.62, 0.58]} /><meshBasicMaterial map={signTex} /></mesh>
      </group>
    )}
  </group>
);

export const StreetLamp: React.FC<{position: [number, number, number]}> = ({position}) => (
  <group position={position}>
    <mesh position={[0, 0.35, 0]} castShadow><cylinderGeometry args={[0.16, 0.24, 0.7, 8]} /><meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.4} /></mesh>
    <mesh position={[0, 2.1, 0]} castShadow><cylinderGeometry args={[0.07, 0.11, 3.4, 8]} /><meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.4} /></mesh>
    <mesh position={[0, 3.85, 0]}><cylinderGeometry args={[0.28, 0.12, 0.16, 8]} /><meshStandardMaterial color="#1e293b" /></mesh>
    <mesh position={[0, 4.18, 0]}><sphereGeometry args={[0.26, 12, 10]} /><meshStandardMaterial color="#fffbeb" emissive="#fde68a" emissiveIntensity={1.1} roughness={0.15} /></mesh>
    <mesh position={[0, 4.48, 0]}><coneGeometry args={[0.24, 0.24, 8]} /><meshStandardMaterial color="#1e293b" /></mesh>
  </group>
);

export const LushTree: React.FC<{position: [number, number, number]; scale?: number; tex: Tex}> = ({
  position, scale = 1, tex,
}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.35, 0]} castShadow><cylinderGeometry args={[0.32, 0.52, 0.7, 8]} /><meshStandardMaterial color="#78350f" map={tex.woodTex} roughness={0.88} /></mesh>
    <mesh position={[0, 1.45, 0]} castShadow><cylinderGeometry args={[0.24, 0.34, 2.2, 8]} /><meshStandardMaterial color="#854d0e" map={tex.woodTex} roughness={0.86} /></mesh>
    <mesh position={[0.42, 2.15, 0.15]} rotation={[0, 0, -0.65]} castShadow><cylinderGeometry args={[0.1, 0.16, 1.0, 6]} /><meshStandardMaterial color="#854d0e" roughness={0.85} /></mesh>
    <mesh position={[0, 3.35, 0]} castShadow><dodecahedronGeometry args={[1.38, 1]} /><meshStandardMaterial color="#22c55e" roughness={0.74} /></mesh>
    <mesh position={[-0.88, 2.95, 0.45]} castShadow><dodecahedronGeometry args={[0.96, 1]} /><meshStandardMaterial color="#4ade80" roughness={0.72} /></mesh>
    <mesh position={[0.92, 3.0, -0.35]} castShadow><dodecahedronGeometry args={[1.02, 1]} /><meshStandardMaterial color="#16a34a" roughness={0.78} /></mesh>
    <mesh position={[0.22, 4.15, 0.25]} castShadow><dodecahedronGeometry args={[0.88, 1]} /><meshStandardMaterial color="#86efac" roughness={0.68} /></mesh>
    <mesh position={[-0.25, 2.85, -0.78]} castShadow><dodecahedronGeometry args={[0.84, 1]} /><meshStandardMaterial color="#15803d" roughness={0.78} /></mesh>
  </group>
);

export const Skateboard3D: React.FC<{
  position: [number, number, number];
  ry?: number;
  deckCol?: string;
  broken?: boolean;
  motorized?: boolean;
}> = ({position, ry = 0, deckCol = '#f97316', broken = false, motorized = false}) => (
  <group position={position} rotation={[0, ry, 0]}>
    {!broken ? (
      <>
        <mesh position={[0, 0.14, 0]} castShadow><boxGeometry args={[1.05, 0.06, 0.36]} /><meshStandardMaterial color={deckCol} roughness={0.4} /></mesh>
        <mesh position={[0, 0.175, 0]}><boxGeometry args={[0.96, 0.02, 0.32]} /><meshStandardMaterial color="#1e293b" roughness={0.9} /></mesh>
        {[-0.34, 0.34].map((wx, wi) =>
          [-0.18, 0.18].map((wz, zi) => (
            <mesh key={`${wi}_${zi}`} position={[wx, 0.07, wz]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.07, 0.07, 0.06, 12]} />
              <meshStandardMaterial color={motorized ? '#ef4444' : '#38bdf8'} roughness={0.35} />
            </mesh>
          )),
        )}
        {motorized && (
          <mesh position={[-0.48, 0.18, 0]}><boxGeometry args={[0.18, 0.14, 0.26]} /><meshStandardMaterial color="#facc15" emissive="#f59e0b" emissiveIntensity={0.6} /></mesh>
        )}
      </>
    ) : (
      <>
        <mesh position={[-0.32, 0.14, -0.1]} rotation={[0.1, 0.3, 0.25]} castShadow><boxGeometry args={[0.52, 0.06, 0.36]} /><meshStandardMaterial color={deckCol} /></mesh>
        <mesh position={[0.35, 0.12, 0.18]} rotation={[-0.15, -0.45, -0.22]} castShadow><boxGeometry args={[0.5, 0.06, 0.36]} /><meshStandardMaterial color={deckCol} /></mesh>
      </>
    )}
  </group>
);

export const BirthdayCakeBox: React.FC<{position: [number, number, number]; scale?: number; open?: boolean}> = ({
  position, scale = 1, open = false,
}) => (
  <group position={position} scale={scale}>
    {!open ? (
      <>
        <mesh position={[0, 0.24, 0]} castShadow><boxGeometry args={[0.52, 0.48, 0.52]} /><meshStandardMaterial color="#fff1f2" roughness={0.45} /></mesh>
        {/* Pink decorative satin ribbon cross + handle loop */}
        <mesh position={[0, 0.24, 0]}><boxGeometry args={[0.54, 0.49, 0.09]} /><meshStandardMaterial color="#ec4899" roughness={0.35} /></mesh>
        <mesh position={[0, 0.24, 0]}><boxGeometry args={[0.09, 0.49, 0.54]} /><meshStandardMaterial color="#ec4899" roughness={0.35} /></mesh>
        <mesh position={[0, 0.52, 0]}><torusGeometry args={[0.12, 0.025, 8, 16, Math.PI]} /><meshStandardMaterial color="#db2777" /></mesh>
      </>
    ) : (
      <>
        {/* 3-Tier Festive Birthday Cake revealed at finish! */}
        <mesh position={[0, 0.14, 0]} castShadow><cylinderGeometry args={[0.36, 0.38, 0.26, 18]} /><meshStandardMaterial color="#fde68a" roughness={0.5} /></mesh>
        <mesh position={[0, 0.36, 0]} castShadow><cylinderGeometry args={[0.26, 0.28, 0.22, 18]} /><meshStandardMaterial color="#fbcfe8" roughness={0.45} /></mesh>
        <mesh position={[0, 0.55, 0]} castShadow><cylinderGeometry args={[0.16, 0.18, 0.18, 16]} /><meshStandardMaterial color="#ffffff" roughness={0.4} /></mesh>
        <mesh position={[0, 0.72, 0]}><cylinderGeometry args={[0.025, 0.025, 0.18, 8]} /><meshStandardMaterial color="#ef4444" /></mesh>
        <mesh position={[0, 0.85, 0]}><sphereGeometry args={[0.05, 8, 8]} /><meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={1.6} /></mesh>
      </>
    )}
  </group>
);

export const HillsideCottage: React.FC<{
  position: [number, number, number];
  roofCol: string;
  shutterCol: string;
  ry?: number;
  tex: Tex;
}> = ({position, roofCol, shutterCol, ry = 0, tex}) => (
  <group position={position} rotation={[0, ry, 0]}>
    <mesh position={[0, 1.5, 0]} castShadow receiveShadow><boxGeometry args={[4.2, 3.0, 3.4]} /><meshStandardMaterial color="#fffbeb" map={tex.facadeTex} roughness={0.68} /></mesh>
    <mesh position={[0, 3.9, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.18, 1, 0.96]} castShadow>
      <cylinderGeometry args={[0.2, 2.8, 2.1, 4]} />
      <meshStandardMaterial color={roofCol} map={tex.roofTex} roughness={0.72} />
    </mesh>
    <mesh position={[1.15, 4.3, -0.4]} castShadow><boxGeometry args={[0.58, 1.4, 0.58]} /><meshStandardMaterial color="#94a3b8" map={tex.facadeTex} roughness={0.85} /></mesh>
    <mesh position={[0, 1.0, 1.72]}><boxGeometry args={[0.95, 1.9, 0.1]} /><meshStandardMaterial color="#92400e" map={tex.woodTex} /></mesh>
    <FramedWindow position={[-1.25, 1.6, 1.7]} shutterCol={shutterCol} flowerCol="#f43f5e" warmGlow w={0.85} h={0.95} />
    <FramedWindow position={[1.25, 1.6, 1.7]} shutterCol={shutterCol} flowerCol="#facc15" warmGlow w={0.85} h={0.95} />
  </group>
);

/** HERO LANDMARK: Towering Animated 3D Clock Tower ("THÁP CHUÔNG") with ticking hands 11:58 -> 11:59 -> 12:00! */
export const ClockTower3D: React.FC<{
  position: [number, number, number];
  minuteVal: number; // e.g. 58.0 -> 60.0
  bellSwing: number;
  tex: Tex;
}> = ({position, minuteVal, bellSwing, tex}) => {
  const minAngle = -((minuteVal % 60) / 60) * Math.PI * 2;
  const hourAngle = -((11 + minuteVal / 60) / 12) * Math.PI * 2;
  return (
    <group position={position}>
      {/* Wide Stone Base & Masonry Tower Shaft */}
      <mesh position={[0, 1.1, 0]} castShadow receiveShadow><boxGeometry args={[5.2, 2.2, 5.2]} /><meshStandardMaterial color="#cbd5e1" map={tex.stairStoneTex} roughness={0.82} /></mesh>
      <mesh position={[0, 5.2, 0]} castShadow receiveShadow><boxGeometry args={[4.4, 6.4, 4.4]} /><meshStandardMaterial color="#fef3c7" map={tex.facadeTex} roughness={0.62} /></mesh>
      {/* Stone Corner Quoins */}
      {[[-2.15, 2.15], [2.15, 2.15], [-2.15, -2.15], [2.15, -2.15]].map(([qx, qz], qi) => (
        <mesh key={qi} position={[qx, 5.2, qz]}><boxGeometry args={[0.42, 6.4, 0.42]} /><meshStandardMaterial color="#e2e8f0" roughness={0.7} /></mesh>
      ))}
      {/* Molded Golden Balcony Cornice */}
      <mesh position={[0, 8.45, 0]} castShadow><boxGeometry args={[4.9, 0.38, 4.9]} /><meshStandardMaterial color="#eab308" metalness={0.5} roughness={0.3} /></mesh>
      {/* Open Belfry Arches with Swinging Golden Bell! */}
      {[[-1.85, 1.85], [1.85, 1.85], [-1.85, -1.85], [1.85, -1.85]].map(([bx, bz], bi) => (
        <mesh key={bi} position={[bx, 9.8, bz]} castShadow><boxGeometry args={[0.55, 2.4, 0.55]} /><meshStandardMaterial color="#fffbeb" map={tex.facadeTex} /></mesh>
      ))}
      <group position={[0, 10.6, 0]} rotation={[0, 0, Math.sin(bellSwing) * 0.45]}>
        <mesh position={[0, -0.65, 0]} castShadow><coneGeometry args={[0.72, 1.15, 14]} /><meshStandardMaterial color="#facc15" metalness={0.78} roughness={0.22} /></mesh>
        <mesh position={[0, -1.2, 0]}><sphereGeometry args={[0.2, 10, 8]} /><meshStandardMaterial color="#b45309" metalness={0.8} /></mesh>
      </group>
      {/* Steep Tiled Spire Roof + Golden Finial */}
      <mesh position={[0, 12.6, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[3.4, 3.6, 4]} />
        <meshStandardMaterial color="#1e3a8a" map={tex.roofTex} roughness={0.68} />
      </mesh>
      <mesh position={[0, 14.7, 0]}><cylinderGeometry args={[0.06, 0.08, 1.0, 8]} /><meshStandardMaterial color="#ffd43b" metalness={0.85} /></mesh>
      <mesh position={[0, 15.25, 0]}><sphereGeometry args={[0.22, 10, 8]} /><meshStandardMaterial color="#ffd43b" metalness={0.85} /></mesh>

      {/* GIANT ILLUMINATED CLOCK FACE ON FRONT (+z) & WEST (-x) FACES! */}
      {([
        [0, 6.2, 2.24, 0],
        [-2.24, 6.2, 0, -Math.PI / 2],
      ] as [number, number, number, number][]).map(([cx, cy, cz, ry], fi) => (
        <group key={fi} position={[cx, cy, cz]} rotation={[0, ry, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.68, 1.68, 0.14, 28]} /><meshStandardMaterial color="#eab308" metalness={0.65} /></mesh>
          <mesh position={[0, 0, 0.08]}><circleGeometry args={[1.48, 28]} /><meshStandardMaterial color="#fffbeb" emissive="#fef9c3" emissiveIntensity={0.35} /></mesh>
          {/* 12 Hour Tick Marks */}
          {Array.from({length: 12}).map((_, ti) => {
            const a = (ti / 12) * Math.PI * 2;
            return (
              <mesh key={ti} position={[Math.sin(a) * 1.22, Math.cos(a) * 1.22, 0.1]} rotation={[0, 0, -a]}>
                <boxGeometry args={[ti % 3 === 0 ? 0.12 : 0.06, ti % 3 === 0 ? 0.28 : 0.16, 0.03]} />
                <meshStandardMaterial color={ti === 0 ? '#dc2626' : '#1e293b'} />
              </mesh>
            );
          })}
          {/* Animated Hour Hand */}
          <group position={[0, 0, 0.12]} rotation={[0, 0, hourAngle]}>
            <mesh position={[0, 0.42, 0]}><boxGeometry args={[0.13, 0.88, 0.04]} /><meshStandardMaterial color="#181820" /></mesh>
          </group>
          {/* Animated Minute Hand (ticks visibly 11:58 -> 11:59 -> 12:00!) */}
          <group position={[0, 0, 0.15]} rotation={[0, 0, minAngle]}>
            <mesh position={[0, 0.62, 0]}><boxGeometry args={[0.09, 1.26, 0.04]} /><meshStandardMaterial color="#dc2626" /></mesh>
          </group>
          <mesh position={[0, 0, 0.18]}><sphereGeometry args={[0.12, 10, 8]} /><meshStandardMaterial color="#eab308" metalness={0.8} /></mesh>
        </group>
      ))}
    </group>
  );
};
