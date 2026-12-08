// Official Episode 03 — Bơ Ếch Xanh: "Mỗi Ngày Chỉ Được Đi Đúng 100 Bước Chân!"
// 85-Meter 5-Zone Pixar-Detailed World (ZERO blank single-color boxes anywhere in camera view!)
// Zone 1 (x=-28): Phố Cáp Treo & Quảng Trường 100 Bước | Zone 2 (x=-11): Chợ Ván Trượt & Tiệm Bánh Mật
// Zone 3 (x=+6): Con Dốc Bậc Thang Đá Cổ (y=0->3m) | Zone 4 (x=+21): Cây Cầu Treo Gió (y=3m)
// Zone 5 (x=+39): Đỉnh Đồi Tháp Chuông Mặt Trời (y=3m)
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Blocky} from '../../engine/chars/blocky';
import {shotAt} from '../../engine/core/clock';
import {BLOCKY, groundY, type Stage} from './stage';
import {SHOT_REAL as R} from './timeline';
import {useStepsTextures} from './worldTextures';
import {
  BirthdayCakeBox,
  ClockTower3D,
  DetailedTownhouse,
  HillsideCottage,
  LushTree,
  Skateboard3D,
  StreetLamp,
} from './worldPieces';

type Tex = ReturnType<typeof useStepsTextures>;

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '03_mot_tram_buoc_chan/voice.wav',
  bed: '03_mot_tram_buoc_chan/bed.wav',
};
export const useSetData = () => useMats();

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, u: number) => a + (b - a) * clamp01(u);

function useSignTex(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  return useMemo(() => {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const g = cv.getContext('2d')!; draw(g, w, h);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    return tex;
  }, [key]);
}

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
        d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), (idx === 0 ? 1 : -1) * 0.65);
        return (
          <pointLight
            key={ch.who + idx}
            position={[ch.p[0] + d.x * 1.4, ch.p[1] + 1.65, ch.p[2] + d.z * 1.4]}
            intensity={idx === 0 ? i : i * 0.65}
            distance={5.8}
            decay={1.6}
            color={c}
          />
        );
      })}
    </>
  );
};

/** Floating 3D Digital Step Counter Badge (e.g. "88/100", "99/100", "100/100"!) facing camera */
const StepBadge: React.FC<{
  text: string;
  bg: string;
  p: [number, number, number];
  cam: THREE.Vector3;
  t: number;
  pulse?: boolean;
}> = ({text, bg, p, cam, t, pulse = false}) => {
  const tex = useSignTex(`step_badge_${text}_${bg}`, 320, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#0f172a';
    g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 26); g.fill();
    g.strokeStyle = bg; g.lineWidth = 10;
    g.beginPath(); g.roundRect(10, 10, w - 20, h - 20, 22); g.stroke();
    g.font = '900 66px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = bg; g.fillText(text, w / 2, h / 2 + 4);
  });
  const ang = Math.atan2(cam.x - p[0], cam.z - p[2]);
  const sc = pulse ? 1 + Math.sin(t * 14) * 0.09 : 1;
  return (
    <mesh position={[p[0], p[1] + Math.sin(t * 7) * 0.04, p[2]]} rotation={[0, ang, 0]} scale={[sc, sc, 1]}>
      <planeGeometry args={[1.15, 0.46]} />
      <meshBasicMaterial map={tex} transparent side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
};

const PopIcon: React.FC<{kind: '!' | '?'; p: [number, number, number]; cam: THREE.Vector3; t: number; yAdd?: number}> = ({
  kind, p, cam, t, yAdd = 1.95,
}) => {
  const tex = useSignTex('pop_s3_' + kind, 256, 256, (g) => {
    g.clearRect(0, 0, 256, 256);
    g.font = '900 185px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineJoin = 'round'; g.lineWidth = 24;
    g.strokeStyle = '#181820'; g.strokeText(kind, 128, 134);
    g.fillStyle = kind === '!' ? '#ff3b3b' : '#ffe033'; g.fillText(kind, 128, 134);
  });
  const ang = Math.atan2(cam.x - p[0], cam.z - p[2]);
  return (
    <mesh position={[p[0], p[1] + yAdd + Math.sin(t * 11) * 0.06, p[2]]} rotation={[0, ang, 0]}>
      <planeGeometry args={[0.52, 0.52]} />
      <meshBasicMaterial map={tex} transparent side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
};

/** ZONE 1: Phố Cáp Treo & Quảng Trường Đếm Bước (x = -36..-20) */
const Zone1CableTown: React.FC<{t: number; tex: Tex}> = ({t, tex}) => {
  const totemTex = useSignTex('totem_100', 512, 220, (g, w, h) => {
    g.fillStyle = '#0f172a'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#38bdf8'; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 92px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#fde047'; g.fillText('100 BƯỚC', w / 2, h * 0.42);
    g.font = '800 44px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.fillStyle = '#f87171'; g.fillText('HẾT LÀ HÓA ĐÁ!', w / 2, h * 0.78);
  });
  const s1Tex = useSignTex('z1_s1', 384, 110, (g, w, h) => {
    g.fillStyle = '#fff7ed'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ea580c'; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12);
    g.font = '900 46px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#c2410c'; g.fillText('GIÀY SỐ', w / 2, h / 2 + 2);
  });
  const s2Tex = useSignTex('z1_s2', 384, 110, (g, w, h) => {
    g.fillStyle = '#ecfdf5'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#059669'; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12);
    g.font = '900 46px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#047857'; g.fillText('CÁP TREO', w / 2, h / 2 + 2);
  });
  const s3Tex = useSignTex('z1_s3', 384, 110, (g, w, h) => {
    g.fillStyle = '#f5f3ff'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#7c3aed'; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12);
    g.font = '900 44px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#6d28d9'; g.fillText('XE ĐẨY PHỐ', w / 2, h / 2 + 2);
  });

  // Animated 3D Cable Car Gondola gliding across the sunny town sky!
  const cabX = -34 + ((t * 3.4) % 24);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-28, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 36]} />
        <meshStandardMaterial color="#ffffff" map={tex.plazaTex} roughness={0.78} />
      </mesh>
      {/* Illuminated Digital Plaza Totem "100 BƯỚC - HẾT LÀ HÓA ĐÁ!" at [-26, 0, -4.6] */}
      <group position={[-26.0, 0, -4.6]}>
        <mesh position={[0, 0.45, 0]} castShadow><boxGeometry args={[2.6, 0.9, 1.3]} /><meshStandardMaterial color="#cbd5e1" map={tex.stairStoneTex} /></mesh>
        <mesh position={[-1.0, 2.2, 0]} castShadow><boxGeometry args={[0.26, 3.2, 0.26]} /><meshStandardMaterial color="#334155" metalness={0.5} /></mesh>
        <mesh position={[1.0, 2.2, 0]} castShadow><boxGeometry args={[0.26, 3.2, 0.26]} /><meshStandardMaterial color="#334155" metalness={0.5} /></mesh>
        <mesh position={[0, 3.35, 0]} castShadow><boxGeometry args={[2.9, 1.35, 0.34]} /><meshStandardMaterial color="#1e293b" /></mesh>
        <mesh position={[0, 3.35, 0.19]}><planeGeometry args={[2.72, 1.18]} /><meshBasicMaterial map={totemTex} side={THREE.DoubleSide} /></mesh>
      </group>

      {/* Overhead Steel Cable Car Line + Gliding Red-Yellow 3D Gondola Cabin! */}
      <mesh position={[-22, 6.4, -5.8]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.04, 0.04, 28, 6]} /><meshStandardMaterial color="#334155" metalness={0.7} /></mesh>
      <mesh position={[-33.5, 3.2, -5.8]} castShadow><boxGeometry args={[0.42, 6.6, 0.42]} /><meshStandardMaterial color="#475569" metalness={0.6} /></mesh>
      <mesh position={[-18.8, 3.2, -5.8]} castShadow><boxGeometry args={[0.42, 6.6, 0.42]} /><meshStandardMaterial color="#475569" metalness={0.6} /></mesh>
      <group position={[cabX, 5.25, -5.8]} rotation={[0, 0, Math.sin(t * 2.4) * 0.04]}>
        <mesh position={[0, 0.95, 0]}><cylinderGeometry args={[0.05, 0.05, 0.6, 6]} /><meshStandardMaterial color="#1e293b" /></mesh>
        <mesh position={[0, 0.2, 0]} castShadow><boxGeometry args={[1.65, 1.35, 1.25]} /><meshStandardMaterial color="#ef4444" roughness={0.38} /></mesh>
        <mesh position={[0, 0.9, 0]}><boxGeometry args={[1.76, 0.16, 1.35]} /><meshStandardMaterial color="#facc15" /></mesh>
        <mesh position={[0, 0.36, 0.64]}><boxGeometry args={[1.25, 0.62, 0.05]} /><meshStandardMaterial color="#bae6fd" roughness={0.15} /></mesh>
      </group>

      {/* 3 Detailed Mediterranean Townhouses in Zone 1 (z = -12.4) */}
      <DetailedTownhouse position={[-33.2, 0, -12.4]} wallCol="#fed7aa" roofCol="#c2410c" shutterCol="#ea580c" awningCol="#f97316" w={5.6} h={6.8} signTex={s1Tex} tex={tex} />
      <DetailedTownhouse position={[-27.0, 0, -12.4]} wallCol="#a7f3d0" roofCol="#0f766e" shutterCol="#047857" awningCol="#10b981" w={5.8} h={7.4} signTex={s2Tex} tex={tex} />
      <DetailedTownhouse position={[-20.8, 0, -12.4]} wallCol="#ddd6fe" roofCol="#4c1d95" shutterCol="#6d28d9" awningCol="#8b5cf6" w={5.6} h={6.6} signTex={s3Tex} tex={tex} />
      <StreetLamp position={[-30.8, 0, -6.2]} />
      <StreetLamp position={[-21.8, 0, -6.2]} />
    </group>
  );
};

/** ZONE 2: Chợ Ván Trượt & Tiệm Bánh Mật (x = -20..-1) */
const Zone2SkateMarket: React.FC<{tex: Tex}> = ({tex}) => {
  const boShopTex = useSignTex('van_truot_bo', 512, 160, (g, w, h) => {
    g.fillStyle = '#fef9c3'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#16a34a'; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 52px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#15803d'; g.fillText('VÁN TRƯỢT BƠ', w / 2, h / 2 + 4);
  });
  const bakeryTex = useSignTex('tiem_banh_mat', 512, 160, (g, w, h) => {
    g.fillStyle = '#fff1f2'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ec4899'; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 62px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#be185d'; g.fillText('TIỆM BÁNH MẬT', w / 2, h / 2 + 4);
  });
  const deckCols = ['#ef4444', '#38bdf8', '#facc15', '#a855f7', '#22c55e'];

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-10.5, 0, 0]} receiveShadow>
        <planeGeometry args={[19, 36]} />
        <meshStandardMaterial color="#ffffff" map={tex.marketTex} roughness={0.76} />
      </mesh>

      {/* Bơ's Detailed Wooden "VÁN TRƯỢT BƠ" Repair Shop at [-14.5, 0, -4.2] */}
      <group position={[-14.5, 0, -4.2]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow><boxGeometry args={[3.1, 1.12, 2.0]} /><meshStandardMaterial color="#d99a5b" map={tex.woodTex} roughness={0.72} /></mesh>
        <mesh position={[0, 1.75, -0.9]} castShadow><boxGeometry args={[3.08, 1.35, 0.16]} /><meshStandardMaterial color="#c88649" map={tex.woodTex} roughness={0.74} /></mesh>
        {/* Display Rack of 5 Colorful Skateboards behind Bơ! */}
        {deckCols.map((dc, di) => (
          <mesh key={di} position={[-1.0 + di * 0.5, 1.85, -0.74]} rotation={[0.12, 0, 0]} castShadow>
            <boxGeometry args={[0.3, 0.96, 0.06]} />
            <meshStandardMaterial color={dc} roughness={0.4} />
          </mesh>
        ))}
        {[[-1.46, -0.9], [1.46, -0.9], [-1.46, 0.9], [1.46, 0.9]].map(([px, pz], pi) => (
          <mesh key={pi} position={[px, 1.32, pz]} castShadow><boxGeometry args={[0.16, 2.64, 0.16]} /><meshStandardMaterial color="#78350f" map={tex.woodTex} /></mesh>
        ))}
        <mesh position={[0, 1.16, 0.14]} castShadow><boxGeometry args={[3.35, 0.14, 2.25]} /><meshStandardMaterial color="#78350f" map={tex.woodTex} /></mesh>
        {/* Striped Green-White Awning & Warm Hanging Lanterns */}
        {Array.from({length: 6}).map((_, i) => (
          <mesh key={i} position={[-1.3 + i * 0.52, 2.62, 0.16]} rotation={[0.25, 0, 0]} castShadow>
            <boxGeometry args={[0.52, 0.12, 2.65]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#22c55e' : '#ffffff'} />
          </mesh>
        ))}
        {[-1.15, 1.15].map((lx, li) => (
          <mesh key={li} position={[lx, 2.1, 1.18]}><sphereGeometry args={[0.16, 10, 8]} /><meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={1.1} /></mesh>
        ))}
        <mesh position={[0, 3.16, 1.04]} castShadow><boxGeometry args={[2.95, 0.92, 0.14]} /><meshStandardMaterial color="#14532d" /></mesh>
        <mesh position={[0, 3.16, 1.12]}><planeGeometry args={[2.76, 0.78]} /><meshBasicMaterial map={boShopTex} side={THREE.DoubleSide} /></mesh>
      </group>

      {/* Charming Pastel-Pink "TIỆM BÁNH MẬT" Bakery at [-6.5, 0, -4.8] */}
      <group position={[-6.5, 0, -4.8]}>
        <mesh position={[0, 2.0, 0]} castShadow receiveShadow><boxGeometry args={[4.0, 4.0, 2.8]} /><meshStandardMaterial color="#fbcfe8" map={tex.facadeTex} roughness={0.62} /></mesh>
        <mesh position={[0, 4.65, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.25, 1, 0.9]} castShadow>
          <cylinderGeometry args={[0.35, 2.6, 1.5, 4]} />
          <meshStandardMaterial color="#db2777" map={tex.roofTex} roughness={0.72} />
        </mesh>
        {/* Glowing Bakery Cake Display Window */}
        <mesh position={[0, 1.45, 1.42]}><boxGeometry args={[2.6, 1.45, 0.08]} /><meshStandardMaterial color="#fef08a" emissive="#fde68a" emissiveIntensity={0.45} /></mesh>
        {Array.from({length: 6}).map((_, i) => (
          <mesh key={i} position={[-1.45 + i * 0.58, 2.48, 1.88]} rotation={[0.3, 0, 0]} castShadow>
            <boxGeometry args={[0.58, 0.12, 1.2]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#ec4899' : '#ffffff'} />
          </mesh>
        ))}
        <mesh position={[0, 3.25, 1.44]} castShadow><boxGeometry args={[3.35, 0.96, 0.14]} /><meshStandardMaterial color="#9d174d" /></mesh>
        <mesh position={[0, 3.25, 1.52]}><planeGeometry args={[3.16, 0.82]} /><meshBasicMaterial map={bakeryTex} side={THREE.DoubleSide} /></mesh>
      </group>

      {/* Background Market Townhouses (z = -12.4) & Festive Bunting Flags */}
      <DetailedTownhouse position={[-14.6, 0, -12.4]} wallCol="#bae6fd" roofCol="#1e3a8a" shutterCol="#0284c7" awningCol="#0ea5e9" w={5.6} h={7.2} tex={tex} />
      <DetailedTownhouse position={[-8.4, 0, -12.4]} wallCol="#fef08a" roofCol="#b45309" shutterCol="#ca8a04" awningCol="#f59e0b" w={5.6} h={6.8} tex={tex} />
      <DetailedTownhouse position={[-2.4, 0, -12.4]} wallCol="#fecdd3" roofCol="#be123c" shutterCol="#e11d48" awningCol="#f43f5e" w={5.4} h={6.6} tex={tex} />
      <StreetLamp position={[-11.0, 0, -6.0]} />
      <StreetLamp position={[-2.8, 0, -6.0]} />
      {Array.from({length: 14}).map((_, i) => {
        const bx = lerp(-17.5, -3.5, i / 13);
        const sag = Math.sin((i / 13) * Math.PI) * 0.6;
        return (
          <mesh key={i} position={[bx, 5.1 - sag, -7.8]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.24, 0.42, 3]} />
            <meshStandardMaterial color={deckCols[i % deckCols.length]} />
          </mesh>
        );
      })}
    </group>
  );
};

/** ZONE 3: Con Dốc Bậc Thang Đá Cổ (x = -1..+13, rising smoothly y = 0 -> 3.0m!) */
const Zone3StoneStairs: React.FC<{tex: Tex}> = ({tex}) => (
  <group>
    {/* 15 Sculpted Mossy Stone Stair Steps climbing 0 -> 3.0m */}
    {Array.from({length: 15}).map((_, i) => {
      const sx = -0.5 + i * 0.94;
      const topY = ((i + 1) / 15) * 3.0;
      return (
        <mesh key={i} position={[sx, topY / 2 - 0.05, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.02, topY + 0.1, 7.2]} />
          <meshStandardMaterial color="#ffffff" map={tex.stairStoneTex} roughness={0.86} />
        </mesh>
      );
    })}
    {/* Stone Side Retaining Curbs + Rustic Timber Handrails on North (-3.4) & South (+3.4) */}
    {[-3.4, 3.4].map((rz, ri) => (
      <group key={ri}>
        {Array.from({length: 8}).map((_, pi) => {
          const px = -0.5 + pi * 1.9;
          const py = groundY(px);
          return (
            <group key={pi} position={[px, py, rz]}>
              <mesh position={[0, 0.55, 0]} castShadow><boxGeometry args={[0.22, 1.1, 0.22]} /><meshStandardMaterial color="#78350f" map={tex.woodTex} /></mesh>
              {pi % 2 === 0 && (
                <mesh position={[0, 1.18, 0]}><sphereGeometry args={[0.16, 10, 8]} /><meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={0.95} /></mesh>
              )}
            </group>
          );
        })}
        {/* Sloped Continuous Timber Handrail */}
        <mesh position={[6.0, 2.38, rz]} rotation={[0, 0, Math.atan2(3.0, 14.0)]} castShadow>
          <boxGeometry args={[14.8, 0.16, 0.22]} />
          <meshStandardMaterial color="#92400e" map={tex.woodTex} />
        </mesh>
      </group>
    ))}

    {/* Parkour Wooden Crates & Oak Barrels lining North Side of Stairs (z = -1.85) for Sóc to hop across! */}
    {[1.8, 4.2, 6.6, 9.0, 11.4].map((cx, ci) => {
      const cy = groundY(cx);
      return (
        <group key={ci} position={[cx, cy, -1.85]}>
          {ci % 2 === 0 ? (
            <mesh position={[0, 0.44, 0]} castShadow receiveShadow><boxGeometry args={[0.96, 0.88, 0.96]} /><meshStandardMaterial color="#d97706" map={tex.woodTex} roughness={0.78} /></mesh>
          ) : (
            <mesh position={[0, 0.48, 0]} castShadow receiveShadow><cylinderGeometry args={[0.42, 0.44, 0.96, 12]} /><meshStandardMaterial color="#92400e" map={tex.woodTex} roughness={0.8} /></mesh>
          )}
        </group>
      );
    })}

    {/* Sloping Emerald Hillside & Charming Mediterranean Hillside Cottages behind Stairs (z = -11..-15) */}
    <mesh position={[6.2, 1.2, -13.5]} rotation={[-0.18, 0, Math.atan2(3.0, 14.0)]} receiveShadow>
      <boxGeometry args={[20, 0.8, 16]} />
      <meshStandardMaterial color="#ffffff" map={tex.meadowTex} roughness={0.85} />
    </mesh>
    <HillsideCottage position={[2.8, 1.1, -12.2]} roofCol="#ea580c" shutterCol="#0284c7" ry={0.14} tex={tex} />
    <HillsideCottage position={[9.4, 2.4, -12.2]} roofCol="#0d9488" shutterCol="#f59e0b" ry={-0.12} tex={tex} />
    <LushTree position={[-0.2, 0.5, -8.5]} scale={1.08} tex={tex} />
    <LushTree position={[6.2, 1.7, -8.5]} scale={1.15} tex={tex} />
    <LushTree position={[12.5, 2.9, -8.6]} scale={1.1} tex={tex} />
  </group>
);

/** ZONE 4: Cây Cầu Treo Gió Trên Hẻm Xanh (x = +13..+28, y = 3.0m above emerald mountain river!) */
const Zone4WindBridge: React.FC<{t: number; tex: Tex}> = ({t, tex}) => {
  const flagCols = ['#ef4444', '#facc15', '#38bdf8', '#22c55e', '#f97316', '#ec4899'];
  return (
    <group>
      {/* Deep Emerald Mountain Ravine + Sparkling Turquoise Mountain River below Bridge (y = -3.8) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[20.5, -3.8, 0]} receiveShadow>
        <planeGeometry args={[18, 44]} />
        <meshStandardMaterial color="#52cc54" map={tex.meadowTex} roughness={0.88} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[20.5, -3.65, 0]}>
        <planeGeometry args={[8.5, 44]} />
        <meshStandardMaterial color="#ffffff" map={tex.riverTex} roughness={0.2} metalness={0.12} />
      </mesh>
      {/* Sculpted Stratified Rocky Canyon Walls far North (z = -12..-16, safely inside SOLIDS!) */}
      {[16.5, 21.5, 26.0].map((mx, mi) => (
        <group key={mi} position={[mx, 0, -12.2]}>
          <mesh position={[0, 4.5, 0]} castShadow><boxGeometry args={[6.2, 9.5, 5.4]} /><meshStandardMaterial color="#ffffff" map={tex.cliffRockTex} roughness={0.88} /></mesh>
          <mesh position={[0.4, 9.6, -0.4]} castShadow><boxGeometry args={[4.6, 2.2, 4.2]} /><meshStandardMaterial color="#52cc54" map={tex.meadowTex} roughness={0.82} /></mesh>
          <LushTree position={[mi % 2 === 0 ? -0.8 : 0.9, 10.6, 0.2]} scale={0.95} tex={tex} />
        </group>
      ))}

      {/* Tall Twin Timber Suspension Bridge Towers (placed wide at z = ±2.45 so ZERO character clipping!) */}
      {[[13.8, -2.45], [13.8, 2.45], [27.4, -2.45], [27.4, 2.45]].map(([tx, tz], ti) => (
        <group key={ti} position={[tx, 3.0, tz]}>
          <mesh position={[0, 0.45, 0]} castShadow><boxGeometry args={[0.72, 0.9, 0.72]} /><meshStandardMaterial color="#94a3b8" map={tex.stairStoneTex} /></mesh>
          <mesh position={[0, 2.5, 0]} castShadow><boxGeometry args={[0.38, 4.6, 0.38]} /><meshStandardMaterial color="#78350f" map={tex.woodTex} /></mesh>
          <mesh position={[0, 4.95, 0]}><coneGeometry args={[0.36, 0.45, 4]} /><meshStandardMaterial color="#b45309" /></mesh>
        </group>
      ))}
      {/* Crossbeams atop Bridge Towers */}
      {[13.8, 27.4].map((tx, ti) => (
        <mesh key={ti} position={[tx, 7.2, 0]} castShadow><boxGeometry args={[0.36, 0.34, 5.4]} /><meshStandardMaterial color="#78350f" map={tex.woodTex} /></mesh>
      ))}

      {/* Swaying Wooden Suspension Bridge Deck Planks (x = 13.8..27.4, y = 3.0) */}
      {Array.from({length: 14}).map((_, i) => {
        const px = lerp(14.2, 27.0, (i + 0.5) / 14);
        const sway = Math.sin(t * 4.5 + i * 0.35) * 0.04;
        return (
          <mesh key={i} position={[px, 2.9 + sway, 0]} rotation={[Math.sin(t * 3.8) * 0.03, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.84, 0.18, 3.8]} />
            <meshStandardMaterial color="#b45309" map={tex.woodTex} roughness={0.8} />
          </mesh>
        );
      })}

      {/* Sweeping Catenary Suspension Cables, Vertical Hangers & Fluttering Wind Flags! */}
      {[-2.1, 2.1].map((cz, ci) => (
        <group key={ci}>
          {Array.from({length: 12}).map((_, ai) => {
            const u = (ai + 0.5) / 12;
            const ax = lerp(14.0, 27.2, u);
            const sag = Math.sin(u * Math.PI) * 2.2;
            const cy = 7.1 - sag;
            return (
              <group key={ai}>
                <mesh position={[ax, cy, cz]}><boxGeometry args={[1.18, 0.12, 0.12]} /><meshStandardMaterial color="#d97706" /></mesh>
                <mesh position={[ax, (cy + 3.0) / 2, cz]}><cylinderGeometry args={[0.035, 0.035, cy - 3.0, 6]} /><meshStandardMaterial color="#92400e" /></mesh>
                {/* Fluttering Colorful Mountain Wind Flag */}
                <mesh position={[ax, cy - 0.32, cz]} rotation={[Math.sin(t * 9 + ai) * 0.35, 0, 0]}>
                  <boxGeometry args={[0.42, 0.36, 0.03]} />
                  <meshStandardMaterial color={flagCols[(ai + ci * 2) % flagCols.length]} />
                </mesh>
              </group>
            );
          })}
          {/* Side Rope Safety Rail */}
          <mesh position={[20.6, 3.92, cz]}><boxGeometry args={[13.6, 0.09, 0.09]} /><meshStandardMaterial color="#b45309" /></mesh>
        </group>
      ))}
    </group>
  );
};

/** ZONE 5: Đỉnh Đồi Tháp Chuông Mặt Trời (x = +27.5..+54, y = 3.0m!) */
const Zone5ClockHilltop: React.FC<{t: number; minuteVal: number; bellSwing: number; confetti: boolean; tex: Tex}> = ({
  t, minuteVal, bellSwing, confetti, tex,
}) => {
  const archTex = useSignTex('party_arch_v1', 512, 140, (g, w, h) => {
    g.fillStyle = '#fff1f2'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ec4899'; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 54px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#db2777'; g.fillText('TIỆC SINH NHẬT', w / 2, h / 2 + 4);
  });
  const cols = ['#ff4d8d', '#ffe033', '#2ec4ff', '#65e846', '#ff8c24', '#b55cff'];

  return (
    <group position={[0, 3.0, 0]}>
      {/* Solid Elevated Hilltop Platform (y = 3.0 down to -4.2) */}
      <mesh position={[41.0, -3.6, 0]} receiveShadow>
        <boxGeometry args={[27.2, 7.2, 42]} />
        <meshStandardMaterial color="#ffffff" map={tex.cliffRockTex} roughness={0.88} />
      </mesh>
      {/* Sunlit Meadow Top + Golden Cobblestone Hilltop Plaza Runway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[41.0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[27.2, 42]} />
        <meshStandardMaterial color="#ffffff" map={tex.meadowTex} roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[37.0, 0.025, 0]} receiveShadow>
        <planeGeometry args={[18.8, 6.2]} />
        <meshStandardMaterial color="#ffffff" map={tex.plazaTex} roughness={0.76} />
      </mesh>
      {/* Crisp Red-White Finish Line Strip right before Party Arch (x = 39.2)! */}
      {[-2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4].map((fz, fi) => (
        <mesh key={fi} rotation={[-Math.PI / 2, 0, 0]} position={[39.2, 0.032, fz]}>
          <planeGeometry args={[0.55, 0.72]} />
          <meshBasicMaterial color={fi % 2 === 0 ? '#ef4444' : '#ffffff'} />
        </mesh>
      ))}

      {/* HERO LANDMARK: Towering Animated 3D Clock Tower ("THÁP CHUÔNG") at [43.5, 0, -7.8] */}
      <ClockTower3D position={[43.5, 0, -7.8]} minuteVal={minuteVal} bellSwing={bellSwing} tex={tex} />

      {/* Festive "TIỆC SINH NHẬT" Welcome Arch at x = 40.0 (wide z = ±3.2 clear of cameras!) */}
      <group position={[40.0, 0, 0]}>
        {[-3.2, 3.2].map((pz, pi) => (
          <group key={pi} position={[0, 0, pz]}>
            <mesh position={[0, 0.55, 0]} castShadow><boxGeometry args={[0.68, 1.1, 0.68]} /><meshStandardMaterial color="#94a3b8" map={tex.stairStoneTex} /></mesh>
            <mesh position={[0, 2.5, 0]} castShadow><boxGeometry args={[0.38, 3.8, 0.38]} /><meshStandardMaterial color="#92400e" map={tex.woodTex} /></mesh>
            {/* Festive Balloon Clusters tied to Arch Posts */}
            {[0, 1, 2].map((bi) => (
              <mesh key={bi} position={[0.25 - bi * 0.25, 3.3 + bi * 0.28, pz > 0 ? -0.45 : 0.45]} castShadow>
                <sphereGeometry args={[0.28, 12, 10]} />
                <meshStandardMaterial color={cols[(pi * 3 + bi) % cols.length]} roughness={0.28} />
              </mesh>
            ))}
          </group>
        ))}
        <mesh position={[0, 4.35, 0]} castShadow><boxGeometry args={[0.52, 0.36, 7.0]} /><meshStandardMaterial color="#ec4899" /></mesh>
        <mesh position={[-0.28, 4.35, 0]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[4.4, 1.1]} /><meshBasicMaterial map={archTex} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0.28, 4.35, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[4.4, 1.1]} /><meshBasicMaterial map={archTex} side={THREE.DoubleSide} /></mesh>
      </group>

      {/* Festive Birthday Party Table behind Arch at [42.6, 0, 0.0] */}
      <group position={[42.6, 0, 0.0]}>
        <mesh position={[0, 0.55, 0]} castShadow><boxGeometry args={[1.6, 1.1, 2.8]} /><meshStandardMaterial color="#ffffff" roughness={0.5} /></mesh>
        <mesh position={[0, 1.12, 0]}><boxGeometry args={[1.66, 0.14, 2.86]} /><meshStandardMaterial color="#f472b6" /></mesh>
        {/* Gift boxes beside table */}
        <mesh position={[0.2, 1.38, -0.95]} castShadow><boxGeometry args={[0.44, 0.42, 0.44]} /><meshStandardMaterial color="#38bdf8" /></mesh>
        <mesh position={[-0.1, 1.38, 0.95]} castShadow><boxGeometry args={[0.42, 0.42, 0.42]} /><meshStandardMaterial color="#facc15" /></mesh>
      </group>

      {/* Hilltop Rustic Wooden Fence, Storybook Cottages, Lush Trees & Rolling Horizon */}
      {Array.from({length: 7}).map((_, i) => (
        <mesh key={i} position={[29.2 + i * 2.0, 0.42, -4.4]} castShadow><boxGeometry args={[0.14, 0.85, 0.14]} /><meshStandardMaterial color="#a16207" map={tex.woodTex} /></mesh>
      ))}
      <mesh position={[35.2, 0.65, -4.4]}><boxGeometry args={[12.6, 0.1, 0.08]} /><meshStandardMaterial color="#b45309" map={tex.woodTex} /></mesh>
      <HillsideCottage position={[34.5, 0, -12.6]} roofCol="#ef4444" shutterCol="#0284c7" ry={0.14} tex={tex} />
      <LushTree position={[30.5, 0, -8.5]} scale={1.15} tex={tex} />
      <LushTree position={[38.5, 0, -9.5]} scale={1.12} tex={tex} />
      <LushTree position={[48.5, 0, -5.5]} scale={1.2} tex={tex} />
      <LushTree position={[32.0, 0, 21.5]} scale={1.15} tex={tex} />
      <LushTree position={[42.0, 0, 21.5]} scale={1.15} tex={tex} />

      {/* Rolling Emerald Hills & Distant Soft-Blue Mountain Peaks */}
      <mesh position={[36, -1.5, -24]} scale={[1.6, 0.7, 1]}><sphereGeometry args={[8.5, 16, 12]} /><meshStandardMaterial color="#4ade80" roughness={0.85} /></mesh>
      <mesh position={[50, -1.0, -23]} scale={[1.5, 0.85, 1]}><sphereGeometry args={[9.0, 16, 12]} /><meshStandardMaterial color="#22c55e" roughness={0.85} /></mesh>
      <mesh position={[44, 0.0, -32]} rotation={[0, 0.3, 0]}><coneGeometry args={[14, 14, 5]} /><meshStandardMaterial color="#7dd3fc" roughness={0.9} /></mesh>

      {/* Victory Rainbow Confetti! */}
      {confetti && Array.from({length: 52}).map((_, i) => {
        const s = i * 15.7;
        const x = 39.5 + Math.sin(s * 1.3) * 5.2;
        const z = Math.cos(s * 1.9) * 3.8;
        const y = ((5.5 + (i % 5) * 0.6 - t * 1.1) % 5.8 + 5.8) % 5.8 + 0.3;
        return (
          <mesh key={i} position={[x, y, z]} rotation={[t * 4 + i, t * 3, s]}>
            <boxGeometry args={[0.16, 0.02, 0.1]} />
            <meshBasicMaterial color={cols[i % cols.length]} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
};

export const SetBefore: React.FC<{
  f: number; stage: Stage; tod: Tod; data: Mats; cam: THREE.Vector3;
}> = ({f, tod: _tod, cam}) => {
  const t = f / 30;
  const sh = shotAt(f).name;
  const shT = Math.max(0, t - (R[sh] ?? 0));
  const chars = BLOCKY(f);
  const tex = useStepsTextures();

  const soc = chars.find((c) => c.who === 'kid');
  const vinh = chars.find((c) => c.who === 'dad');

  // Animated Clock Tower minute hand: 11:58 -> 11:59 -> 12:00 right on finish_bell!
  let minuteVal = 56.0;
  if (t >= R.hill_clock && t < R.soc_idea) minuteVal = lerp(58.0, 59.0, (t - R.hill_clock) / Math.max(1, R.soc_idea - R.hill_clock));
  else if (t >= R.soc_idea && t < R.finish_bell) minuteVal = lerp(59.0, 59.95, (t - R.soc_idea) / Math.max(1, R.finish_bell - R.soc_idea));
  else if (t >= R.finish_bell) minuteVal = 60.0;
  const bellSwing = sh === 'finish_bell' ? shT * 9.0 : 0;

  // Dynamic Skateboards attached beneath skating characters or broken on stairs!
  const lilyZ1 = chars.find((c) => c.who === 'lily' && t < R.bo_intro);
  const showSocBoard = sh === 'race_start' || sh === 'vinh_sabotage';
  const showBrokenBoard = sh === 'board_crack' || sh === 'vinh_sprint' || sh === 'soc_parkour';
  const showVinhBoard = sh === 'vinh_taunt' || sh === 'race_start' || sh === 'vinh_sabotage';

  // Dynamic Birthday Cake Box Position:
  // - Carried in Sóc's hands (`soc_order .. soc_idea`)
  // - Balanced hilariously RIGHT ON TOP OF SÓC'S UPTURNED SHOES during handstand (`handstand_flip .. pass_statues`)!
  // - Revealed open as a candle-lit 3-Tier Birthday Cake on the Party Table (`finish_bell .. outro_rule`)!
  let cakePos: [number, number, number] | null = null;
  let cakeOpen = false;
  if (soc && t >= R.soc_order && t < R.finish_bell) {
    if (soc.handstand !== undefined && (soc.handstandK ?? 1) > 0.3) {
      cakePos = [soc.p[0], soc.p[1] + 1.56 + Math.abs(Math.sin(t * 7)) * 0.04, soc.p[2]];
    } else {
      const fwdX = Math.sin(soc.ry) * 0.56;
      const fwdZ = Math.cos(soc.ry) * 0.56;
      cakePos = [soc.p[0] + fwdX, soc.p[1] + 0.48, soc.p[2] + fwdZ];
    }
  } else if (t >= R.finish_bell) {
    cakePos = [42.6, 4.18, 0.0];
    cakeOpen = true;
  }

  return (
    <group>
      <DynamicFaceLights chars={chars} cam={cam} i={1.85} c="#fffbf0" />

      {/* Sunny Distant Meadow Base & Sculpted Fluffy Clouds spanning all 85m */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[8, -4.2, 0]}>
        <planeGeometry args={[220, 150]} />
        <meshStandardMaterial color="#4ade80" map={tex.meadowTex} roughness={0.9} />
      </mesh>
      {[[-26, 15.5, -18], [-8, 16.5, -16], [10, 16.0, -19], [28, 17.5, -16], [46, 18.0, -16]].map(([cx, cy, cz], ci) => (
        <group key={ci} position={[cx + Math.sin(t * 0.12 + ci) * 1.0, cy, cz]}>
          <mesh><sphereGeometry args={[1.6, 12, 10]} /><meshBasicMaterial color="#ffffff" /></mesh>
          <mesh position={[-1.4, -0.2, 0]}><sphereGeometry args={[1.25, 10, 8]} /><meshBasicMaterial color="#ffffff" /></mesh>
          <mesh position={[1.45, -0.25, 0]}><sphereGeometry args={[1.2, 10, 8]} /><meshBasicMaterial color="#ffffff" /></mesh>
        </group>
      ))}

      {/* ALL 5 PIXAR-DETAILED ZONES! */}
      <Zone1CableTown t={t} tex={tex} />
      <Zone2SkateMarket tex={tex} />
      <Zone3StoneStairs tex={tex} />
      <Zone4WindBridge t={t} tex={tex} />
      <Zone5ClockHilltop t={t} minuteVal={minuteVal} bellSwing={bellSwing} confetti={t >= R.finish_bell} tex={tex} />

      {/* Dynamic 3D Skateboards */}
      {lilyZ1 && <Skateboard3D position={[lilyZ1.p[0], 0, lilyZ1.p[2]]} deckCol="#ec4899" />}
      {showSocBoard && soc && <Skateboard3D position={[soc.p[0], soc.p[1] - 0.18, soc.p[2]]} deckCol="#22c55e" />}
      {showBrokenBoard && <Skateboard3D position={[4.0, groundY(4.0), 1.6]} deckCol="#22c55e" broken />}
      {showVinhBoard && vinh && <Skateboard3D position={[vinh.p[0], vinh.p[1] - 0.18, vinh.p[2]]} deckCol="#dc2626" motorized />}

      {/* Hero Birthday Cake Box / 3-Tier Open Cake */}
      {cakePos && <BirthdayCakeBox position={cakePos} open={cakeOpen} />}

      {/* Floating Crisp 3D Step Counter Badges (Countdown Drama!) */}
      {sh === 'price_stone' && (
        <StepBadge text={shT > 1.8 ? '100/100' : '99/100'} bg={shT > 1.8 ? '#ef4444' : '#facc15'} p={[-26.2, 1.92, 0.6]} cam={cam} t={t} pulse />
      )}
      {sh === 'soc_twelve' && soc && (
        <StepBadge text="88/100" bg="#ef4444" p={[soc.p[0], soc.p[1] + 2.05, soc.p[2]]} cam={cam} t={t} pulse />
      )}
      {sh === 'vinh_taunt' && vinh && (
        <StepBadge text="15/100" bg="#22c55e" p={[vinh.p[0], vinh.p[1] + 2.35, vinh.p[2]]} cam={cam} t={t} />
      )}
      {sh === 'race_start' && soc && (
        <StepBadge text="89/100" bg="#facc15" p={[soc.p[0], soc.p[1] + 2.0, soc.p[2]]} cam={cam} t={t} />
      )}
      {sh === 'board_crack' && soc && (
        <StepBadge text="94/100" bg="#ef4444" p={[soc.p[0], soc.p[1] + 2.05, soc.p[2]]} cam={cam} t={t} pulse />
      )}
      {sh === 'bridge_99' && soc && (
        <StepBadge text="99/100!" bg="#ef4444" p={[soc.p[0], soc.p[1] + 2.05, soc.p[2]]} cam={cam} t={t} pulse />
      )}
      {(sh === 'vinh_stone' || sh === 'bo_watch') && vinh && (
        <StepBadge text="100/100!" bg="#ef4444" p={[vinh.p[0], vinh.p[1] + 2.35, vinh.p[2]]} cam={cam} t={t} pulse />
      )}
      {(sh === 'soc_idea' || sh === 'handstand_walk' || sh === 'pass_statues') && soc && (
        <StepBadge text="99/100" bg="#22c55e" p={[soc.p[0], soc.p[1] + 2.25, soc.p[2]]} cam={cam} t={t} />
      )}

      {/* Expressive Comic Pop Icons (! / ?) */}
      {sh === 'soc_twelve' && <PopIcon kind="!" p={[-14.5, 0, -1.75]} cam={cam} t={t} yAdd={1.85} />}
      {sh === 'vinh_stone' && vinh && <PopIcon kind="!" p={[vinh.p[0], vinh.p[1], vinh.p[2]]} cam={cam} t={t} yAdd={2.95} />}
      {sh === 'soc_idea' && soc && shT > 2.0 && <PopIcon kind="!" p={[soc.p[0], soc.p[1], soc.p[2]]} cam={cam} t={t} yAdd={1.85} />}
      {sh === 'pass_statues' && vinh && <PopIcon kind="?" p={[vinh.p[0], vinh.p[1], vinh.p[2]]} cam={cam} t={t} yAdd={2.2} />}
    </group>
  );
};

export const SetAfter: React.FC<{f: number; stage: Stage; tod: Tod; data: Mats; cam: THREE.Vector3}> = ({f}) => (
  <>
    {BLOCKY(f).map((c, idx) => (
      <Blocky key={c.who + '_' + idx} c={c} />
    ))}
  </>
);
