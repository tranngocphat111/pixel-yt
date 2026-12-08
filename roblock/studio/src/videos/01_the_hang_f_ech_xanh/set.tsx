// Official Episode 01 — Bơ Ếch Xanh: "Thẻ Hạng F: Năng Lực Ếch Xanh"
// Custom 3D world props & VFX: PowerMachine, Holographic 3D Rank Cards (S/A/F -> S_GOLD),
// LightOrbPedestal, MonsterGate + GuardBooth, Invisible Glass Monster -> Flour-Covered Reveal,
// Blood Moon, Lightning/Ice/Giant/3m Pink Frog-Tongue VFX, DynamicFaceLights & PopIcons!
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar} from '../../engine/kits/suburb/suburb';
import {IceCreamTruck} from '../../engine/kits/suburb/icecream';
import {Blocky, blockyPoint} from '../../engine/chars/blocky';
import {shotAt} from '../../engine/core/clock';
import {BLOCKY, type Stage} from './stage';
import {SHOT_REAL as R} from './timeline';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '01_the_hang_f_ech_xanh/voice.wav',
  bed: '01_the_hang_f_ech_xanh/bed.wav',
};
export const useSetData = () => useMats();

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** Dynamic studio FaceKey that tracks the 2 characters closest to camera */
const DynamicFaceLights: React.FC<{chars: ReturnType<typeof BLOCKY>; cam: THREE.Vector3; i: number; c: string}> = ({
  chars, cam, i, c,
}) => {
  if (!chars.length) return null;
  const sorted = [...chars].sort((a, b) => {
    const da = Math.hypot(a.p[0] - cam.x, a.p[2] - cam.z);
    const db = Math.hypot(b.p[0] - cam.x, b.p[2] - cam.z);
    return da - db;
  }).slice(0, 2);
  return (
    <>
      {sorted.map((ch, idx) => {
        const d = new THREE.Vector3(cam.x - ch.p[0], 0, cam.z - ch.p[2]);
        if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
        d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), (idx === 0 ? 1 : -1) * 0.72);
        return (
          <pointLight
            key={ch.who + idx}
            position={[ch.p[0] + d.x * 1.35, ch.p[1] + 1.65, ch.p[2] + d.z * 1.35]}
            intensity={idx === 0 ? i : i * 0.65}
            distance={5.2}
            decay={1.6}
            color={c}
          />
        );
      })}
    </>
  );
};

/** 3D Bouncing Comic Icon (! or ?) */
const PopIcon: React.FC<{kind: '!' | '?'; p: [number, number, number]; cam: THREE.Vector3; t: number; yAdd?: number}> = ({
  kind, p, cam, t, yAdd = 1.88,
}) => {
  const tex = useMemo(() => {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256;
    const g = cv.getContext('2d')!;
    g.clearRect(0, 0, 256, 256);
    g.font = '900 190px "Be Vietnam Pro", Arial Black, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineJoin = 'round'; g.strokeStyle = '#141010'; g.lineWidth = 26;
    g.strokeText(kind, 128, 134);
    g.fillStyle = kind === '!' ? '#ff3838' : '#ffd936';
    g.fillText(kind, 128, 134);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, [kind]);
  const ry = Math.atan2(cam.x - p[0], cam.z - p[2]);
  const bob = Math.sin(t * 12) * 0.06;
  const sc = 0.44 + Math.sin(t * 14) * 0.04;
  return (
    <mesh position={[p[0], p[1] + yAdd + bob, p[2]]} rotation={[0, ry, 0]} scale={[sc, sc, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
};

/** 3D Floating Holographic Rank Card (S red, A cyan, A gold, F gray, S_GOLD blazing frog!) */
type CardKind = 'S_RED' | 'A_ICE' | 'A_GIANT' | 'F_GRAY' | 'S_GOLD';
const PowerCard3D: React.FC<{
  kind: CardKind; p: [number, number, number]; cam: THREE.Vector3; t: number; scale?: number; shake?: number;
}> = ({kind, p, cam, t, scale = 1, shake = 0}) => {
  const {tex, glow} = useMemo(() => {
    const cfg: Record<CardKind, {bg: string; border: string; rank: string; sub: string; glow: string; fg: string}> = {
      S_RED:   {bg: '#3a0b12', border: '#ff4238', rank: 'S', sub: 'TIA CHỚP',   glow: '#ff4b3a', fg: '#ffe354'},
      A_ICE:   {bg: '#092a3d', border: '#4be8ff', rank: 'A', sub: 'ĐÓNG BĂNG',  glow: '#4de8ff', fg: '#e6fdff'},
      A_GIANT: {bg: '#3b2407', border: '#ffb627', rank: 'A', sub: 'KHỔNG LỒ',   glow: '#ffb627', fg: '#fff1b8'},
      F_GRAY:  {bg: '#2b2f36', border: '#8a929e', rank: 'F', sub: 'ẾCH XANH',   glow: '#9aa4b2', fg: '#cfd6df'},
      S_GOLD:  {bg: '#382704', border: '#ffe442', rank: 'S', sub: 'ẾCH THẦN!',  glow: '#ffe442', fg: '#fff8c4'},
    };
    const c = cfg[kind];
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 360;
    const g = cv.getContext('2d')!;
    g.fillStyle = c.bg; g.fillRect(0, 0, 256, 360);
    g.strokeStyle = c.border; g.lineWidth = 20; g.strokeRect(12, 12, 232, 336);
    g.fillStyle = c.border; g.fillRect(24, 24, 208, 48);
    g.fillStyle = '#111'; g.font = '900 28px "Be Vietnam Pro", Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('HẠNG', 128, 49);
    g.fillStyle = c.fg; g.font = '900 165px "Be Vietnam Pro", Arial Black, sans-serif';
    g.fillText(c.rank, 128, 178);
    g.fillStyle = c.border; g.font = '900 32px "Be Vietnam Pro", Arial, sans-serif';
    g.fillText(c.sub, 128, 300);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    return {tex: tx, glow: c.glow};
  }, [kind]);

  const ry = Math.atan2(cam.x - p[0], cam.z - p[2]) + Math.sin(t * 3.5) * 0.14;
  const sx = shake > 0 ? Math.sin(t * 58) * 0.05 * shake : 0;
  const bob = Math.sin(t * 4.2) * 0.05;
  const em = kind === 'F_GRAY' ? 0.35 : kind === 'S_GOLD' ? 1.35 : 0.85;
  return (
    <group position={[p[0] + sx, p[1] + bob, p[2]]} rotation={[0, ry, shake > 0 ? Math.sin(t * 46) * 0.12 * shake : 0]} scale={[scale, scale, scale]}>
      <mesh castShadow>
        <boxGeometry args={[0.42, 0.58, 0.04]} />
        <meshStandardMaterial map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={em} roughness={0.25} metalness={0.35} />
      </mesh>
      <pointLight position={[0, 0, 0.35]} intensity={kind === 'F_GRAY' ? 0.8 : kind === 'S_GOLD' ? 5.2 : 2.6} distance={3.8} decay={1.6} color={glow} />
    </group>
  );
};

/** Giant Glowing Blocky Power-Draw Machine at Town Square (x = -2.8, z = 13.8) */
const PowerMachine: React.FC<{t: number; dark: boolean}> = ({t, dark}) => {
  const screenTex = useMemo(() => {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256;
    const g = cv.getContext('2d')!;
    g.fillStyle = '#0c1c3d'; g.fillRect(0, 0, 512, 256);
    g.strokeStyle = '#3ef2ff'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 236);
    g.fillStyle = '#ffe033'; g.font = '900 54px "Be Vietnam Pro", Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('BỐC THĂM', 256, 86);
    g.fillStyle = '#7bff52'; g.font = '900 56px "Be Vietnam Pro", Arial, sans-serif';
    g.fillText('SIÊU NĂNG LỰC', 256, 168);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, []);
  const pulse = 0.8 + Math.sin(t * 4) * 0.2;
  return (
    <group position={[-2.8, 0, 13.8]}>
      {/* Base pedestal */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.5, 1.9]} />
        <meshStandardMaterial color="#27365c" roughness={0.45} metalness={0.3} />
      </mesh>
      {/* Main colorful blocky tower body */}
      <mesh position={[0, 1.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 2.7, 1.5]} />
        <meshStandardMaterial color="#2c59c7" roughness={0.35} metalness={0.25} />
      </mesh>
      {/* Bright glowing front screen facing -z (rotated PI so text reads crisp from front!) */}
      <mesh position={[0, 2.25, -0.77]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.75, 0.88]} />
        <meshStandardMaterial map={screenTex} emissiveMap={screenTex} emissive="#ffffff" emissiveIntensity={dark ? 0.15 : 0.95} side={THREE.DoubleSide} />
      </mesh>
      {/* Card dispenser slot */}
      <mesh position={[0, 1.15, -0.77]}>
        <boxGeometry args={[1.0, 0.42, 0.14]} />
        <meshStandardMaterial color="#121829" roughness={0.5} />
      </mesh>
      {/* Glowing cyan energy slit inside dispenser */}
      <mesh position={[0, 1.15, -0.82]}>
        <boxGeometry args={[0.72, 0.08, 0.04]} />
        <meshBasicMaterial color={dark ? '#1a2a3a' : '#4ff2ff'} />
      </mesh>
      {/* Giant red pull lever on right side */}
      <mesh position={[1.18, 1.55, 0]} rotation={[0, 0, -0.35]}>
        <cylinderGeometry args={[0.06, 0.06, 0.95, 10]} />
        <meshStandardMaterial color="#c9d2e0" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[1.38, 1.98, 0]}>
        <sphereGeometry args={[0.17, 14, 14]} />
        <meshStandardMaterial color="#e62b2b" emissive="#8c1010" emissiveIntensity={dark ? 0.1 : 0.5} roughness={0.25} />
      </mesh>
      {/* Giant glowing crystal dome on top */}
      <mesh position={[0, 3.55, 0]} rotation={[0, t * 0.8, 0]}>
        <octahedronGeometry args={[0.58, 0]} />
        <meshStandardMaterial color="#42e8ff" emissive="#25d2ff" emissiveIntensity={dark ? 0.08 : 1.1 * pulse} roughness={0.15} metalness={0.2} />
      </mesh>
      {!dark && <pointLight position={[0, 2.8, -1.6]} intensity={4.8 * pulse} distance={8.5} decay={1.5} color="#7feaff" />}
    </group>
  );
};

/** Radiant Light Orb Pedestal at Square Center (x = +2.4, z = 12.6) */
const LightOrbPedestal: React.FC<{hasOrb: boolean; t: number}> = ({hasOrb, t}) => {
  const bob = Math.sin(t * 3.5) * 0.08;
  return (
    <group position={[2.4, 0, 12.6]}>
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.36, 1.6]} />
        <meshStandardMaterial color="#e2dcc8" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.55, 1.05, 8]} />
        <meshStandardMaterial color="#f5eedc" roughness={0.35} />
      </mesh>
      {/* Gold collar */}
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.52, 0.44, 0.16, 8]} />
        <meshStandardMaterial color="#f2b824" metalness={0.55} roughness={0.25} />
      </mesh>
      {hasOrb && (
        <group position={[0, 1.98 + bob, 0]}>
          <mesh>
            <sphereGeometry args={[0.38, 20, 20]} />
            <meshBasicMaterial color="#fff6b8" />
          </mesh>
          <mesh scale={[1.38, 1.38, 1.38]}>
            <sphereGeometry args={[0.38, 16, 16]} />
            <meshBasicMaterial color="#ffd03b" transparent opacity={0.34} depthWrite={false} />
          </mesh>
          <pointLight intensity={11.5} distance={18} decay={1.4} color="#ffd55a" />
        </group>
      )}
    </group>
  );
};

/** Mobile Light Orb (held by monster, flying back on tongue, or held by Bo) */
const FloatingOrb: React.FC<{p: [number, number, number]; intensity?: number}> = ({p, intensity = 8.5}) => (
  <group position={p}>
    <mesh>
      <sphereGeometry args={[0.32, 18, 18]} />
      <meshBasicMaterial color="#fff8c4" />
    </mesh>
    <mesh scale={[1.45, 1.45, 1.45]}>
      <sphereGeometry args={[0.32, 16, 16]} />
      <meshBasicMaterial color="#ffca2c" transparent opacity={0.38} depthWrite={false} />
    </mesh>
    <pointLight intensity={intensity} distance={14} decay={1.5} color="#ffd452" />
  </group>
);

/** Cracked Glowing Purple Monster Gate & Warm Guard Booth at Town Edge (x = -26, z = 12.5) */
const EdgeMonsterGate: React.FC<{shattered: boolean; t: number; boomT: number}> = ({shattered, t, boomT}) => {
  const pulse = 0.75 + Math.sin(t * 5) * 0.25;
  const ex = shattered ? clamp01(boomT / 1.2) : 0;
  return (
    <group position={[-26.0, 0, 12.5]}>
      {/* Left & right obsidian blocky pillars */}
      <mesh position={[0, 2.2, -2.1]} castShadow>
        <boxGeometry args={[0.9, 4.4, 0.9]} />
        <meshStandardMaterial color="#1d1628" roughness={0.65} />
      </mesh>
      <mesh position={[0, 2.2, 2.1]} castShadow>
        <boxGeometry args={[0.9, 4.4, 0.9]} />
        <meshStandardMaterial color="#1d1628" roughness={0.65} />
      </mesh>
      {/* Top arch beam */}
      <mesh position={[0, 4.55, 0]} castShadow>
        <boxGeometry args={[1.05, 0.85, 5.2]} />
        <meshStandardMaterial color="#241a33" roughness={0.6} />
      </mesh>
      {/* Purple portal energy curtain or exploded debris! */}
      {!shattered ? (
        <mesh position={[0, 2.15, 0]}>
          <boxGeometry args={[0.18, 4.1, 3.4]} />
          <meshStandardMaterial color="#6e1ec9" emissive="#9d3bff" emissiveIntensity={1.1 * pulse} transparent opacity={0.78} />
        </mesh>
      ) : (
        <>
          {[-1.2, -0.4, 0.5, 1.3, 0.1].map((dz, i) => (
            <mesh
              key={i}
              position={[0.6 + ex * (2.5 + i * 0.9), Math.max(0.25, 2.4 + (i % 2 ? 0.8 : -0.4) - ex * ex * 2.5), dz + (i - 2) * ex * 0.6]}
              rotation={[ex * (i + 1) * 2.1, ex * 3.0, ex * 1.7]}
            >
              <boxGeometry args={[0.45, 0.45, 0.45]} />
              <meshStandardMaterial color="#2a1d3d" emissive="#8f32ff" emissiveIntensity={0.65} />
            </mesh>
          ))}
        </>
      )}
      <pointLight position={[1.2, 2.5, 0]} intensity={shattered ? 9.5 : 5.5 * pulse} distance={13} decay={1.5} color="#a94dff" />

      {/* Warm Wooden Guard Booth nearby at local (+3.6, 0, -3.5) -> world (-22.4, 0, 9.0) */}
      <group position={[3.6, 0, -3.5]}>
        <mesh position={[0, 1.25, -0.8]} castShadow>
          <boxGeometry args={[2.4, 2.5, 0.16]} />
          <meshStandardMaterial color="#8c5a32" roughness={0.75} />
        </mesh>
        <mesh position={[-1.12, 1.25, 0]} castShadow>
          <boxGeometry args={[0.16, 2.5, 1.6]} />
          <meshStandardMaterial color="#7d4e29" roughness={0.75} />
        </mesh>
        <mesh position={[1.12, 1.25, 0]} castShadow>
          <boxGeometry args={[0.16, 2.5, 1.6]} />
          <meshStandardMaterial color="#7d4e29" roughness={0.75} />
        </mesh>
        {/* Slanted roof */}
        <mesh position={[0, 2.6, 0]} rotation={[0.12, 0, 0]} castShadow>
          <boxGeometry args={[2.8, 0.2, 2.1]} />
          <meshStandardMaterial color="#4a3122" roughness={0.8} />
        </mesh>
        {/* Cozy lantern hanging inside guard booth */}
        <mesh position={[0, 2.25, 0.35]}>
          <boxGeometry args={[0.24, 0.32, 0.24]} />
          <meshBasicMaterial color="#ffe085" />
        </mesh>
        <pointLight position={[0, 2.0, 0.45]} intensity={6.5} distance={9.5} decay={1.5} color="#ffcf70" />
        {/* Wooden bench + hot rice bowl */}
        <mesh position={[0, 0.45, -0.25]} castShadow>
          <boxGeometry args={[1.9, 0.14, 0.65]} />
          <meshStandardMaterial color="#a66e3d" roughness={0.7} />
        </mesh>
        <mesh position={[0.45, 0.6, -0.25]}>
          <cylinderGeometry args={[0.16, 0.1, 0.14, 12]} />
          <meshStandardMaterial color="#f5f1e6" roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
};

/** Translucent Invisible Glass Monster -> Snowy White Flour-Covered Tiny Grumpy Monster! */
const GlassMonster: React.FC<{
  p: [number, number, number]; ry: number; t: number; floured: boolean; scale?: number; roll?: number;
}> = ({p, ry, t, floured, scale = 1, roll = 0}) => {
  const bob = Math.sin(t * 7) * 0.08;
  const col = floured ? '#f7f4ec' : '#c6eeff';
  const op = floured ? 1.0 : 0.24;
  return (
    <group position={[p[0], p[1] + bob, p[2]]} rotation={[roll, ry, roll * 0.7]} scale={[scale, scale, scale]}>
      {/* Chunky jagged glass/flour torso */}
      <mesh position={[0, 0.72, 0]} castShadow={floured}>
        <boxGeometry args={[0.72, 0.76, 0.56]} />
        <meshStandardMaterial color={col} transparent={!floured} opacity={op} roughness={floured ? 0.9 : 0.08} metalness={floured ? 0 : 0.3} />
      </mesh>
      {/* Head with spiky horns */}
      <mesh position={[0, 1.32, 0]} castShadow={floured}>
        <boxGeometry args={[0.64, 0.54, 0.54]} />
        <meshStandardMaterial color={col} transparent={!floured} opacity={op} roughness={floured ? 0.9 : 0.08} />
      </mesh>
      <mesh position={[-0.22, 1.68, 0]} rotation={[0, 0, 0.25]}>
        <coneGeometry args={[0.1, 0.28, 6]} />
        <meshStandardMaterial color={floured ? '#eae4d5' : '#9be4ff'} transparent={!floured} opacity={floured ? 1 : 0.45} />
      </mesh>
      <mesh position={[0.22, 1.68, 0]} rotation={[0, 0, -0.25]}>
        <coneGeometry args={[0.1, 0.28, 6]} />
        <meshStandardMaterial color={floured ? '#eae4d5' : '#9be4ff'} transparent={!floured} opacity={floured ? 1 : 0.45} />
      </mesh>
      {/* Glowing violet eyes (ALWAYS bright & spooky!) */}
      <mesh position={[-0.14, 1.35, 0.28]}>
        <boxGeometry args={[0.12, 0.1, 0.04]} />
        <meshBasicMaterial color={floured ? '#ff3a5e' : '#c94aff'} />
      </mesh>
      <mesh position={[0.14, 1.35, 0.28]}>
        <boxGeometry args={[0.12, 0.1, 0.04]} />
        <meshBasicMaterial color={floured ? '#ff3a5e' : '#c94aff'} />
      </mesh>
      {/* Claws */}
      <mesh position={[-0.5, 0.76, 0.22]} rotation={[0.5, 0, 0.2]}>
        <boxGeometry args={[0.22, 0.52, 0.22]} />
        <meshStandardMaterial color={col} transparent={!floured} opacity={op} roughness={floured ? 0.9 : 0.1} />
      </mesh>
      <mesh position={[0.5, 0.76, 0.22]} rotation={[0.5, 0, -0.2]}>
        <boxGeometry args={[0.22, 0.52, 0.22]} />
        <meshStandardMaterial color={col} transparent={!floured} opacity={op} roughness={floured ? 0.9 : 0.1} />
      </mesh>
      {/* Stubby legs */}
      <mesh position={[-0.18, 0.22, 0]}>
        <boxGeometry args={[0.22, 0.44, 0.26]} />
        <meshStandardMaterial color={col} transparent={!floured} opacity={op} roughness={floured ? 0.9 : 0.1} />
      </mesh>
      <mesh position={[0.18, 0.22, 0]}>
        <boxGeometry args={[0.22, 0.44, 0.26]} />
        <meshStandardMaterial color={col} transparent={!floured} opacity={op} roughness={floured ? 0.9 : 0.1} />
      </mesh>
      <pointLight position={[0, 1.3, 0.45]} intensity={floured ? 2.5 : 3.2} distance={4.5} decay={1.6} color={floured ? '#ffffff' : '#b84aff'} />
    </group>
  );
};

/** Stretchy 3m Glowing Pink Sticky Frog-Tongue Beam between start and end world points! */
const FrogTongueBeam: React.FC<{from: [number, number, number]; to: [number, number, number]; k: number}> = ({from, to, k}) => {
  if (k <= 0.02) return null;
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const tip = a.clone().lerp(b, clamp01(k));
  const dir = tip.clone().sub(a);
  const len = dir.length();
  if (len < 0.05) return null;
  const mid = a.clone().add(tip).multiplyScalar(0.5);
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  return (
    <group>
      <mesh position={[mid.x, mid.y, mid.z]} quaternion={quat}>
        <cylinderGeometry args={[0.045, 0.055, len, 10]} />
        <meshStandardMaterial color="#ff5fa2" emissive="#ff2a85" emissiveIntensity={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[tip.x, tip.y, tip.z]}>
        <sphereGeometry args={[0.13, 12, 12]} />
        <meshStandardMaterial color="#ff7ab5" emissive="#ff2a85" emissiveIntensity={1.0} roughness={0.2} />
      </mesh>
      <pointLight position={[tip.x, tip.y, tip.z]} intensity={3.2} distance={4.5} decay={1.6} color="#ff5ca8" />
    </group>
  );
};

/** Ice Crystals & Giant Ice-Cream Mountain VFX for Na */
const IceFieldVFX: React.FC<{origin: [number, number, number]; count?: number}> = ({origin, count = 7}) => (
  <group position={origin}>
    {Array.from({length: count}).map((_, i) => {
      const ang = (i / count) * Math.PI * 2;
      const rad = i === 0 ? 0 : 0.75 + (i % 3) * 0.45;
      const h = i === 0 ? 1.55 : 0.7 + (i % 3) * 0.35;
      return (
        <mesh key={i} position={[Math.cos(ang) * rad, h / 2, Math.sin(ang) * rad]} rotation={[(i % 2 ? 0.15 : -0.12), ang, 0.1]}>
          <coneGeometry args={[0.28, h, 5]} />
          <meshStandardMaterial color="#7ef0ff" emissive="#22c8ff" emissiveIntensity={0.45} roughness={0.12} metalness={0.2} />
        </mesh>
      );
    })}
    <pointLight position={[0, 1.2, 0]} intensity={4.0} distance={6.5} decay={1.6} color="#5ceeff" />
  </group>
);

/** Red-Gold Lightning Bolt Trail for Bin */
const LightningTrail: React.FC<{p: [number, number, number]; t: number}> = ({p, t}) => (
  <group position={p}>
    {[-0.6, -1.3, -2.0].map((dx, i) => (
      <mesh key={i} position={[dx, 0.8 + Math.sin(t * 40 + i * 2) * 0.25, (i % 2 ? 0.18 : -0.18)]} rotation={[0, 0, Math.PI / 2 + (i % 2 ? 0.3 : -0.3)]}>
        <boxGeometry args={[0.09, 0.85, 0.09]} />
        <meshBasicMaterial color={i % 2 ? '#ffe53b' : '#ff4030'} />
      </mesh>
    ))}
    <pointLight position={[0, 1.0, 0]} intensity={5.0} distance={6.0} decay={1.6} color="#ff8c2b" />
  </group>
);

/** White Flour Bucket + Explosive Snowy Flour Cloud on Bakery Ledge! */
const FlourBucketVFX: React.FC<{tipped: boolean; t: number; tipAmt: number}> = ({tipped, t, tipAmt}) => (
  <group position={[5.05, 4.35, 22.3]}>
    <mesh position={[0, 0.22 - tipAmt * 0.35, -tipAmt * 0.4]} rotation={[tipAmt * 2.2, 0, tipAmt * 0.5]}>
      <cylinderGeometry args={[0.24, 0.19, 0.42, 12]} />
      <meshStandardMaterial color="#d8dde6" roughness={0.4} metalness={0.35} />
    </mesh>
    {tipped && (
      <group position={[0.4, -0.35, -0.3]}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const ang = i * 1.05 + t * 2;
          const r = 0.25 + tipAmt * (0.65 + (i % 3) * 0.22);
          return (
            <mesh key={i} position={[Math.cos(ang) * r, Math.sin(i * 1.7) * 0.35, Math.sin(ang) * r]}>
              <sphereGeometry args={[0.28 + tipAmt * 0.22, 10, 10]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={Math.max(0.15, 0.85 - tipAmt * 0.4)} depthWrite={false} />
            </mesh>
          );
        })}
      </group>
    )}
  </group>
);

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const sh = shotAt(f).name;
  const t = f / 30;
  const chars = BLOCKY(f);

  const isDay =
    sh.startsWith('hook_') || sh === 'price_card' || sh === 'friends_1' ||
    sh.startsWith('bin_') && !sh.startsWith('bin_fail_') ||
    sh.startsWith('na_') && !sh.startsWith('na_fail_') ||
    sh.startsWith('ti_') && !sh.startsWith('ti_fail_') ||
    sh === 'orb_1' || sh.startsWith('bo_') || sh.startsWith('tease_') || sh.startsWith('walk_');

  const isBlackout =
    sh === 'steal_dark' || sh.startsWith('bin_fail_') || sh.startsWith('na_fail_') ||
    sh === 'ti_fail_1' || sh === 'mon_roof' || sh === 'panic_all' ||
    sh === 'recall_1' || sh === 'aim_1' || sh === 'jump_hero' ||
    sh.startsWith('snap_') || sh.startsWith('flour_') || sh.startsWith('reveal_');

  const isLightReturned = sh === 'light_back' || sh === 'cheer_1' || sh.startsWith('card_evolve_') || sh.startsWith('end_');
  const isMoonNight = t >= R.moon_1 && !isLightReturned;
  const lampsOff = isDay || isBlackout;

  const boChar = chars.find((c) => c.who === 'bo');
  const benChar = chars.find((c) => c.who === 'ben');
  const naChar = chars.find((c) => c.who === 'lily');
  const tiChar = chars.find((c) => c.who === 'milo');

  // Pedestal orb state
  const pedestalHasOrb = t < R.steal_1 || isLightReturned;
  const gateShattered = t >= R.gate_boom;
  const boomT = Math.max(0, t - R.gate_boom);

  // Monster position & state across Act 5 & Act 6!
  let monPos: [number, number, number] | null = null;
  let monRy = Math.PI / 2;
  let monFloured = false;
  let monScale = 1.0;
  let monRoll = 0;

  if (sh === 'mon_1' || sh === 'mon_2') {
    const k = clamp01((t - R.mon_1) / 5.5);
    monPos = [-24.5 + k * 15.0, 0.1, 12.5 + Math.sin(t * 4) * 0.5];
    monRy = Math.PI / 2;
  } else if (sh === 'steal_1' || sh === 'steal_dark') {
    const k = clamp01((t - R.steal_1) / 2.2);
    monPos = [-2.0 + k * 4.4, 0.2, 12.6];
    monRy = Math.PI / 2;
  } else if (sh === 'bin_fail_1' || sh === 'bin_fail_2') {
    monPos = [3.6, 0.25, 13.8];
    monRy = -Math.PI / 2;
  } else if (sh === 'na_fail_1' || sh === 'na_fail_2') {
    const k = clamp01((t - R.na_fail_2) / 1.2);
    monPos = [4.6 + k * 1.1, 0.3 + k * 3.9, 17.5 + k * 4.8];
    monRy = Math.PI;
  } else if (sh === 'ti_fail_1' || sh === 'mon_roof' || sh === 'panic_all' || sh === 'recall_1' || sh === 'aim_1' || sh === 'jump_hero' || sh.startsWith('snap_')) {
    monPos = [5.7, 4.15, 22.3];
    monRy = Math.PI;
  } else if (sh === 'flour_1' || sh === 'flour_2') {
    monPos = [5.6, 4.15, 22.2];
    monRy = Math.PI;
    monFloured = sh === 'flour_2' && t > R.flour_2 + 1.1;
  } else if (sh === 'reveal_1') {
    monPos = [5.5, 4.15, 22.1];
    monRy = Math.PI;
    monFloured = true;
    monScale = 0.68; // Hilarious tiny grumpy monster!
  } else if (sh === 'reveal_2') {
    const k = clamp01((t - R.reveal_2) / 1.5);
    monPos = [5.2, Math.max(0.15, 4.15 - k * k * 4.0), 21.8 - k * 2.6];
    monRy = Math.PI;
    monFloured = true;
    monScale = 0.65;
    monRoll = k * 5.2;
  }

  // Mobile Light Orb position when stolen / snatched back
  let flyOrb: [number, number, number] | null = null;
  if (monPos && t >= R.steal_1 + 0.8 && t < R.snap_3) {
    flyOrb = [monPos[0], monPos[1] + 1.85, monPos[2] - 0.3];
  } else if (sh === 'snap_3' && boChar) {
    const k = clamp01((t - R.snap_3) / 1.4);
    const bp = blockyPoint(boChar, 'handR');
    flyOrb = [
      5.7 * (1 - k) + bp[0] * k,
      5.8 * (1 - k) + (bp[1] + 0.25) * k,
      22.0 * (1 - k) + bp[2] * k,
    ];
  } else if ((sh.startsWith('flour_') || sh.startsWith('reveal_')) && boChar) {
    const bp = blockyPoint(boChar, 'handR');
    flyOrb = [bp[0], bp[1] + 0.25, bp[2]];
  }

  // Stretchy 3m Pink Frog Tongue Beam!
  let tongueFrom: [number, number, number] | null = null;
  let tongueTo: [number, number, number] | null = null;
  let tongueK = 0;
  if (sh === 'bo_tongue' && boChar) {
    const bp = blockyPoint(boChar, 'handR');
    tongueFrom = bp;
    tongueTo = [bp[0] + 2.8, bp[1] + 0.25, bp[2] - 0.4];
    const lt = t - R.bo_tongue;
    tongueK = lt < 1.5 ? clamp01(lt / 0.4) : clamp01(1 - (lt - 1.5) / 0.6);
  } else if (sh.startsWith('snap_') && boChar) {
    const bp = blockyPoint(boChar, 'handR');
    tongueFrom = bp;
    tongueTo = flyOrb ?? [5.7, 5.8, 22.0];
    if (sh === 'snap_1') tongueK = clamp01((t - R.snap_1) / 0.35);
    else if (sh === 'snap_2') tongueK = 1.0;
    else tongueK = clamp01(1 - (t - R.snap_3) / 1.3);
  }

  // Floating Ice Cream Truck: lifted overhead by Giant Tí during ti_lift!
  const showTruck = sh === 'ti_card' || sh === 'ti_lift';
  const truckLiftY = sh === 'ti_lift' ? 2.15 + Math.sin(t * 4) * 0.12 : 0;

  return (
    <>
      <Suburb night={!isDay} lampsOff={lampsOff} shops />
      <PowerMachine t={t} dark={isBlackout} />
      <LightOrbPedestal hasOrb={pedestalHasOrb} t={t} />
      <EdgeMonsterGate shattered={gateShattered} t={t} boomT={boomT} />

      {/* Blood Moon in sky during crisis! */}
      {isMoonNight && (
        <group position={[-12, 16, 42]}>
          <mesh>
            <sphereGeometry args={[3.4, 24, 24]} />
            <meshBasicMaterial color="#e82a2a" />
          </mesh>
          <mesh scale={[1.3, 1.3, 1.3]}>
            <sphereGeometry args={[3.4, 20, 20]} />
            <meshBasicMaterial color="#ff3b2e" transparent opacity={0.28} depthWrite={false} />
          </mesh>
        </group>
      )}

      {/* Bakery roof flour bucket & explosion */}
      <FlourBucketVFX
        tipped={sh === 'flour_2' || sh === 'reveal_1'}
        t={t}
        tipAmt={sh === 'flour_2' ? clamp01((t - R.flour_2) / 1.2) : sh === 'reveal_1' ? 1 : 0}
      />

      {/* Translucent Glass Monster -> Flour-covered reveal! */}
      {monPos && <GlassMonster p={monPos} ry={monRy} t={t} floured={monFloured} scale={monScale} roll={monRoll} />}

      {/* Mobile glowing Light Orb */}
      {flyOrb && <FloatingOrb p={flyOrb} intensity={isBlackout ? 10.5 : 8.0} />}

      {/* Stretchy 3m Pink Frog Tongue! */}
      {tongueFrom && tongueTo && <FrogTongueBeam from={tongueFrom} to={tongueTo} k={tongueK} />}

      {/* Ice Cream Truck (lifted by Giant Tí!) */}
      {showTruck && (
        <IceCreamTruck
          t={{
            p: [5.5, truckLiftY, 13.4],
            ry: Math.PI / 2,
            lights: 0,
            wheelRot: 0,
            doors: 0,
            inner: 0,
          }}
        />
      )}

      {/* Power VFX: Bin's Lightning & Na's Ice Spikes */}
      {(sh === 'bin_dash' || sh === 'bin_bakery' || sh === 'bin_fail_1') && benChar && (
        <LightningTrail p={benChar.p} t={t} />
      )}
      {sh === 'na_ice' && <IceFieldVFX origin={[-5.2, 0, 17.6]} count={8} />}
      {(sh === 'na_fail_1' || sh === 'na_fail_2') && <IceFieldVFX origin={[4.8, 0, 16.4]} count={9} />}

      {/* Holographic 3D Rank Cards floating cleanly beside/above characters — NEVER blocking faces! */}
      {sh === 'price_card' && <PowerCard3D kind="F_GRAY" p={[-2.05, 1.45, 11.4]} cam={cam} t={t} scale={1.25} />}
      {(sh === 'friends_1' || sh === 'bin_card' || sh === 'tease_1' || sh === 'tease_2') && benChar && (
        <PowerCard3D kind="S_RED" p={[benChar.p[0] + 0.65, benChar.p[1] + 1.48, benChar.p[2] - 0.15]} cam={cam} t={t} />
      )}
      {(sh === 'friends_1' || sh === 'na_card') && naChar && (
        <PowerCard3D kind="A_ICE" p={[naChar.p[0] - 0.65, naChar.p[1] + 1.48, naChar.p[2] - 0.15]} cam={cam} t={t} />
      )}
      {(sh === 'friends_1' || sh === 'ti_card') && tiChar && (
        <PowerCard3D kind="A_GIANT" p={[tiChar.p[0] + 0.65, tiChar.p[1] + 1.48, tiChar.p[2] - 0.15]} cam={cam} t={t} />
      )}
      {(sh === 'bo_card' || sh === 'walk_1' || sh === 'doubt_2' || sh === 'card_evolve_1') && boChar && (
        <PowerCard3D
          kind="F_GRAY"
          p={[boChar.p[0] - 0.68, boChar.p[1] + 1.38, boChar.p[2] - 0.12]}
          cam={cam}
          t={t}
          scale={sh === 'card_evolve_1' ? 1.18 : 1.02}
          shake={sh === 'card_evolve_1' ? 1.4 : 0}
        />
      )}
      {sh === 'card_evolve_2' && boChar && (
        <PowerCard3D
          kind="S_GOLD"
          p={[boChar.p[0] - 0.72, boChar.p[1] + 1.48, boChar.p[2] - 0.12]}
          cam={cam}
          t={t}
          scale={1.24}
        />
      )}
      {(sh === 'end_1' || sh === 'end_2') && boChar && (
        <PowerCard3D
          kind="S_GOLD"
          p={[boChar.p[0], boChar.p[1] + 2.28, boChar.p[2]]}
          cam={cam}
          t={t}
          scale={1.18}
        />
      )}

      {/* Celebratory golden light bath when Light Orb returns! */}
      {isLightReturned && (
        <>
          <pointLight position={[2.4, 4.0, 12.6]} intensity={14} distance={26} decay={1.3} color="#ffdc7a" />
          <pointLight position={[2.4, 2.8, 10.2]} intensity={8} distance={16} decay={1.5} color="#fff0c0" />
        </>
      )}

      {/* Parked background cars far away for town depth */}
      <RCar p={[24, 0, 15.6]} ry={0} col="#d23b32" />
      <RCar p={[-14, 0, 15.6]} ry={0} col="#2f6fc0" />

      {/* 3D Comic Pop Icons (! / ?) */}
      {(sh === 'bo_card' || sh === 'gate_boom' || sh === 'steal_dark' || sh === 'snap_1') && boChar && (
        <PopIcon kind="!" p={boChar.p} cam={cam} t={t} />
      )}
      {(sh === 'doubt_2' || sh === 'bo_1') && boChar && <PopIcon kind="?" p={boChar.p} cam={cam} t={t} />}
      {(sh === 'bin_fail_2' || sh === 'panic_all') && benChar && <PopIcon kind="!" p={benChar.p} cam={cam} t={t} />}

      <DynamicFaceLights
        chars={chars}
        cam={cam}
        i={isBlackout ? 1.75 : isLightReturned ? 2.7 : 2.1}
        c={isBlackout ? '#bcd0ff' : '#fff0d8'}
      />
    </>
  );
};

export const SetAfter: React.FC<P> = ({f}) => {
  const sh = shotAt(f).name;
  const giantTi = sh === 'ti_lift' || sh === 'ti_fail_1';
  return (
    <>
      {BLOCKY(f).map((c) => {
        if (c.who === 'milo' && giantTi) {
          return (
            <group key={c.who} position={c.p} scale={[1.85, 1.85, 1.85]}>
              <Blocky c={{...c, p: [0, 0, 0]}} />
            </group>
          );
        }
        return <Blocky key={c.who} c={c} />;
      })}
    </>
  );
};
