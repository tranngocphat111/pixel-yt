// Official Episode 02 — Bơ Ếch Xanh: "Thành Phố Trả Tiền Bằng Nụ Cười"
// 100% BRAND-NEW 3D WORLD: Sunlit Rainbow Shopping Plaza (ZERO Episode 1 suburb assets!)
// Features: Rainbow Tile Plaza, Tiệm Bánh Chị Mai + Reflective Glass Window, Showroom Siêu Xe Đỏ + Red Convertible,
// Quầy Kem 5%, Central Candy Crown Glass Pedestal, 3 Live Animated Smile Scanners, 3-Tier Strawberry Cake Cart,
// Million-Dollar Banana Peel, Flying Top Hat, Falling Rubber Duck, Circus Juggling Balls, & 3D Confetti Explosion!
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Blocky, blockyPoint} from '../../engine/chars/blocky';
import {shotAt} from '../../engine/core/clock';
import {BLOCKY, type Stage} from './stage';
import {SHOT_REAL as R} from './timeline';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '02_thanh_pho_tra_bang_nu_cuoi/voice.wav',
  bed: '02_thanh_pho_tra_bang_nu_cuoi/bed.wav',
};
export const useSetData = () => useMats();

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, u: number) => a + (b - a) * clamp01(u);

/** Helper to paint crisp Vietnamese signboard textures */
function useSignTex(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  return useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const g = cv.getContext('2d')!;
    draw(g, w, h);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [key]);
}

/** Dynamic studio FaceKey that lights the 2 characters closest to camera */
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
            distance={5.5}
            decay={1.6}
            color={c}
          />
        );
      })}
    </>
  );
};

/** 3D Bouncing Comic Pop Icon (! or ?) */
const PopIcon: React.FC<{kind: '!' | '?'; p: [number, number, number]; cam: THREE.Vector3; t: number; yAdd?: number}> = ({
  kind, p, cam, t, yAdd = 1.95,
}) => {
  const tex = useSignTex('pop_' + kind, 256, 256, (g) => {
    g.clearRect(0, 0, 256, 256);
    g.font = '900 185px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineJoin = 'round'; g.lineWidth = 24;
    g.strokeStyle = '#181820'; g.strokeText(kind, 128, 134);
    g.fillStyle = kind === '!' ? '#ff3b3b' : '#ffe033'; g.fillText(kind, 128, 134);
  });
  const ang = Math.atan2(cam.x - p[0], cam.z - p[2]);
  const bob = Math.sin(t * 11) * 0.06;
  return (
    <mesh position={[p[0], p[1] + yAdd + bob, p[2]]} rotation={[0, ang, 0]}>
      <planeGeometry args={[0.52, 0.52]} />
      <meshBasicMaterial map={tex} transparent side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
};

/** Sunlit Pastel Rainbow Shopping Plaza Ground + Trees + Bunting Flags + Skyline Ring */
const RainbowPlazaWorld: React.FC<{t: number}> = ({t}) => {
  const tileTex = useMemo(() => {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 512;
    const g = cv.getContext('2d')!;
    const cols = ['#fff6e5', '#ffd8e4', '#d8f3ff', '#fff0b8', '#dff8d8', '#eadcff'];
    const n = 8, sz = 512 / n;
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        g.fillStyle = cols[(x * 2 + y * 3) % cols.length];
        g.fillRect(x * sz, y * sz, sz, sz);
        g.strokeStyle = 'rgba(255,255,255,0.65)';
        g.lineWidth = 4;
        g.strokeRect(x * sz + 2, y * sz + 2, sz - 4, sz - 4);
      }
    }
    const tx = new THREE.CanvasTexture(cv);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
    tx.repeat.set(9, 9);
    return tx;
  }, []);

  const trees: [number, number, string][] = [
    [-13.5, -7.5, '#5ad45a'], [-14.2, 8.5, '#4bc96f'], [14.2, 7.8, '#5ad45a'],
    [13.8, -8.8, '#66de58'], [-0.5, -15.5, '#4bc96f'], [6.5, -14.5, '#5ad45a'],
    [-11.5, 14.5, '#66de58'], [10.5, 14.8, '#4bc96f'],
  ];

  // Skyline ring placed cleanly at r = 30..34m so NO wide camera EVER clips behind a skyline building!
  const skyline: [number, number, number, number, number, string, string][] = [
    [-26, -26, 10, 15, 8, '#ffb5c8', '#ffeef2'],
    [-12, -31, 11, 17, 8, '#a5e1ff', '#eef9ff'],
    [3, -31, 12, 14, 8, '#ffe08a', '#fff9e6'],
    [18, -28, 10, 18, 8, '#c8b6ff', '#f4f0ff'],
    [31, -14, 8, 15, 11, '#9bf0c0', '#ebfff3'],
    [31, 6, 8, 16, 11, '#ffc599', '#fff3e8'],
    [24, 25, 11, 14, 8, '#a5e1ff', '#eef9ff'],
    [6, 32, 12, 16, 8, '#ffb5c8', '#ffeef2'],
    [-14, 31, 11, 15, 8, '#ffe08a', '#fff9e6'],
    [-30, 16, 8, 17, 11, '#c8b6ff', '#f4f0ff'],
    [-30, -5, 8, 14, 11, '#9bf0c0', '#ebfff3'],
  ];

  const flagCols = ['#ff4d79', '#ffd43b', '#2ec4ff', '#65e846', '#ff8c24', '#b55cff'];

  return (
    <group>
      {/* Bright sunlit pastel checkerboard plaza floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[76, 76]} />
        <meshStandardMaterial map={tileTex} roughness={0.62} />
      </mesh>
      {/* Crisp circular cream stone promenade ring around central plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0.5]} receiveShadow>
        <ringGeometry args={[5.8, 7.6, 48]} />
        <meshStandardMaterial color="#fffaf0" roughness={0.65} />
      </mesh>
      {/* Decorative sunny flower planters */}
      {[[-5.3, 5.4], [-5.3, -2.5], [5.4, 4.6], [5.4, -5.2]].map(([px, pz], idx) => (
        <group key={idx} position={[px, 0, pz]}>
          <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.35, 0.5, 0.75]} />
            <meshStandardMaterial color="#ffffff" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.52, 0]}>
            <boxGeometry args={[1.18, 0.14, 0.58]} />
            <meshStandardMaterial color="#58b847" roughness={0.75} />
          </mesh>
          {[-0.4, 0, 0.4].map((fx, fi) => (
            <mesh key={fi} position={[fx, 0.65, 0]}>
              <sphereGeometry args={[0.13, 12, 10]} />
              <meshStandardMaterial color={flagCols[(idx + fi) % flagCols.length]} roughness={0.4} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Pixar Blocky Lollipop Trees framing the plaza */}
      {trees.map(([tx, tz, col], i) => (
        <group key={i} position={[tx, 0, tz]}>
          <mesh position={[0, 1.35, 0]} castShadow>
            <cylinderGeometry args={[0.26, 0.34, 2.7, 10]} />
            <meshStandardMaterial color="#9c6644" roughness={0.8} />
          </mesh>
          <mesh position={[0, 3.2, 0]} castShadow>
            <boxGeometry args={[2.1, 2.0, 2.1]} />
            <meshStandardMaterial color={col} roughness={0.62} />
          </mesh>
          <mesh position={[0.45, 4.25, -0.25]} castShadow>
            <boxGeometry args={[1.3, 1.2, 1.3]} />
            <meshStandardMaterial color="#83e868" roughness={0.58} />
          </mesh>
        </group>
      ))}
      {/* Cheerful Pastel City Skyline Ring (guarantees ZERO empty horizon!) */}
      {skyline.map(([bx, bz, bw, bh, bd, col, trim], i) => (
        <group key={i} position={[bx, bh / 2, bz]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[bw, bh, bd]} />
            <meshStandardMaterial color={col} roughness={0.62} />
          </mesh>
          <mesh position={[0, bh / 2 + 0.18, 0]}>
            <boxGeometry args={[bw + 0.35, 0.36, bd + 0.35]} />
            <meshStandardMaterial color={trim} roughness={0.45} />
          </mesh>
          {/* Cute glowing sunlit windows */}
          {[-1.6, 0, 1.6].map((wx, wi) => (
            <mesh key={wi} position={[wx, 1.2, bd / 2 + 0.03]}>
              <boxGeometry args={[0.9, 1.2, 0.06]} />
              <meshStandardMaterial color="#e8f9ff" roughness={0.18} metalness={0.1} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Festive Overhead Rainbow Bunting Flags crisscrossing high over the plaza! */}
      {([[-5.6, 5.4, 4.2, 5.6, 5.4, 3.8], [-5.6, 5.4, -1.8, 5.6, 5.4, -2.0], [-4.2, 5.5, -5.8, 4.8, 5.5, 4.4]] as [number, number, number, number, number, number][]).map((line, li) => {
        const [x1, y1, z1, x2, y2, z2] = line;
        return (
          <group key={li}>
            {Array.from({length: 13}).map((_, fi) => {
              const u = (fi + 0.5) / 13;
              const sag = Math.sin(u * Math.PI) * 0.68;
              const px = lerp(x1, x2, u);
              const py = lerp(y1, y2, u) - sag;
              const pz = lerp(z1, z2, u);
              const sway = Math.sin(t * 3.2 + fi * 0.7 + li) * 0.12;
              return (
                <mesh key={fi} position={[px, py, pz]} rotation={[sway, Math.atan2(x2 - x1, z2 - z1) + Math.PI / 2, Math.PI]}>
                  <coneGeometry args={[0.24, 0.44, 3]} />
                  <meshStandardMaterial color={flagCols[(fi + li * 2) % flagCols.length]} roughness={0.45} side={THREE.DoubleSide} />
                </mesh>
              );
            })}
          </group>
        );
      })}
      {/* Fluffy White Blocky Clouds floating high in the sunny sky */}
      {[[-10, 16, -12, 1.3], [9, 17, -10, 1.15], [-3, 18, 12, 1.25], [14, 15, 8, 1.0]].map(([cx, cy, cz, sc], ci) => (
        <group key={ci} position={[cx + Math.sin(t * 0.12 + ci) * 0.8, cy, cz]} scale={sc}>
          <mesh><boxGeometry args={[3.8, 1.2, 2.0]} /><meshBasicMaterial color="#ffffff" /></mesh>
          <mesh position={[-1.2, 0.55, 0.1]}><boxGeometry args={[1.9, 1.0, 1.6]} /><meshBasicMaterial color="#ffffff" /></mesh>
          <mesh position={[1.1, 0.45, -0.1]}><boxGeometry args={[1.7, 0.9, 1.5]} /><meshBasicMaterial color="#ffffff" /></mesh>
        </group>
      ))}
    </group>
  );
};

/** 1. Tiệm Bánh Kem Chị Mai (Left side x = -8.2, z = 2.0, front wall x = -5.7 facing +x)
 *  Includes the HUGE SPARKLING REFLECTIVE GLASS WINDOW where Bơ wipes & Ông Hoàng sees his cake-covered face! */
const BakeryShop: React.FC<{t: number; showHoangMirror: boolean; hoangLaughing: boolean}> = ({t, showHoangMirror, hoangLaughing}) => {
  const signTex = useSignTex('bakery_sign', 512, 160, (g, w, h) => {
    g.fillStyle = '#fff3f7'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ff5d9e'; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 76px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#d81b60'; g.fillText('TIỆM BÁNH', w / 2, h / 2 + 4);
  });

  // Sparkling mirror glass texture — shows hilarious cake + yellow duck reflection during mirror_1..laugh_1!
  const mirrorTex = useMemo(() => {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 384;
    const g = cv.getContext('2d')!;
    const grad = g.createLinearGradient(0, 0, 512, 384);
    grad.addColorStop(0, '#c8f2ff'); grad.addColorStop(0.5, '#e8fbff'); grad.addColorStop(1, '#a6e5ff');
    g.fillStyle = grad; g.fillRect(0, 0, 512, 384);
    // Diagonal sparkling window shine streaks
    g.fillStyle = 'rgba(255,255,255,0.45)';
    g.beginPath(); g.moveTo(60, 0); g.lineTo(140, 0); g.lineTo(30, 384); g.lineTo(-40, 384); g.fill();
    g.beginPath(); g.moveTo(310, 0); g.lineTo(360, 0); g.lineTo(240, 384); g.lineTo(190, 384); g.fill();

    if (showHoangMirror) {
      // Mirrored reflection of Mr. Hoàng with pink strawberry cake on head + yellow rubber duck on nose!
      const cx = 256, cy = 228;
      // Tuxedo shoulders
      g.fillStyle = 'rgba(23,25,37,0.78)';
      g.fillRect(cx - 88, cy + 56, 176, 100);
      // White shirt V + red bowtie
      g.fillStyle = 'rgba(255,255,255,0.86)';
      g.beginPath(); g.moveTo(cx - 32, cy + 56); g.lineTo(cx + 32, cy + 56); g.lineTo(cx, cy + 126); g.fill();
      g.fillStyle = 'rgba(230,57,70,0.9)';
      g.fillRect(cx - 26, cy + 62, 52, 18);
      // Blocky head
      g.fillStyle = 'rgba(155,105,80,0.82)';
      g.beginPath(); g.roundRect(cx - 56, cy - 58, 112, 114, 18); g.fill();
      // Eyes & mouth
      g.fillStyle = '#181414';
      g.beginPath(); g.arc(cx - 22, cy - 12, 8, 0, 7); g.arc(cx + 22, cy - 12, 8, 0, 7); g.fill();
      if (hoangLaughing) {
        g.fillStyle = '#c81d4e';
        g.beginPath(); g.arc(cx, cy + 20, 26, 0, Math.PI); g.fill();
      } else {
        g.strokeStyle = '#181414'; g.lineWidth = 6;
        g.beginPath(); g.moveTo(cx - 22, cy + 26); g.lineTo(cx + 22, cy + 26); g.stroke();
      }
      // Pink & white splattered 3-tier strawberry cake on top of his reflected head!
      g.fillStyle = 'rgba(255,244,238,0.94)';
      g.beginPath(); g.roundRect(cx - 66, cy - 82, 132, 34, 14); g.fill();
      g.fillStyle = 'rgba(255,143,184,0.95)';
      g.beginPath(); g.roundRect(cx - 52, cy - 116, 104, 38, 12); g.fill();
      g.fillStyle = 'rgba(255,244,238,0.95)';
      g.beginPath(); g.roundRect(cx - 34, cy - 142, 68, 28, 10); g.fill();
      // Melting drips + strawberries
      for (const dx of [-42, -8, 28, 48]) {
        g.fillStyle = dx % 16 === 0 ? '#ff8fb8' : '#fff6f0';
        g.beginPath(); g.roundRect(cx + dx - 8, cy - 62, 16, 32, 8); g.fill();
      }
      g.fillStyle = '#e61c38';
      for (const [sx, sy] of [[-28, -118], [26, -116], [0, -146]]) {
        g.beginPath(); g.arc(cx + sx, cy + sy, 11, 0, 7); g.fill();
      }
      // Bright yellow rubber duck perched right on his nose!!
      g.fillStyle = '#ffdf22';
      g.beginPath(); g.ellipse(cx, cy + 4, 24, 17, 0, 0, 7); g.fill();
      g.beginPath(); g.arc(cx + 10, cy - 14, 14, 0, 7); g.fill();
      g.fillStyle = '#ff6d00';
      g.beginPath(); g.ellipse(cx + 24, cy - 12, 9, 5, 0, 0, 7); g.fill();
      g.fillStyle = '#141414';
      g.beginPath(); g.arc(cx + 15, cy - 17, 3.2, 0, 7); g.fill();
    }
    const tx = new THREE.CanvasTexture(cv);
    tx.colorSpace = THREE.SRGBColorSpace;
    return tx;
  }, [showHoangMirror, hoangLaughing]);

  const sp = 0.75 + Math.sin(t * 7) * 0.25;
  return (
    <group position={[-8.2, 0, 2.0]}>
      {/* Main pastel strawberry bakery building */}
      <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.0, 5.0, 6.8]} />
        <meshStandardMaterial color="#ffb3ce" roughness={0.55} />
      </mesh>
      {/* Cream lower wainscot & roof trim */}
      <mesh position={[0.05, 0.5, 0]} receiveShadow>
        <boxGeometry args={[5.12, 1.0, 6.9]} />
        <meshStandardMaterial color="#fff8f0" roughness={0.5} />
      </mesh>
      <mesh position={[0, 5.15, 0]}>
        <boxGeometry args={[5.4, 0.35, 7.2]} />
        <meshStandardMaterial color="#ff5d9e" roughness={0.45} />
      </mesh>
      {/* Striped bakery awning facing +x */}
      {Array.from({length: 8}).map((_, i) => (
        <mesh key={i} position={[3.05, 3.35, -2.65 + i * 0.76]} rotation={[0, 0, -0.32]} castShadow>
          <boxGeometry args={[1.35, 0.14, 0.76]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#ff4d8d' : '#ffffff'} roughness={0.5} />
        </mesh>
      ))}
      {/* Giant 3D Strawberry Cupcake Roof Sign */}
      <group position={[1.4, 5.35, 0]}>
        <mesh position={[0, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.75, 0.56, 0.9, 16]} />
          <meshStandardMaterial color="#ffd166" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.15, 0]} castShadow>
          <sphereGeometry args={[0.85, 20, 14]} />
          <meshStandardMaterial color="#fff5f8" roughness={0.35} />
        </mesh>
        <mesh position={[0, 2.05, 0]}>
          <sphereGeometry args={[0.28, 16, 12]} />
          <meshStandardMaterial color="#e61c38" roughness={0.22} />
        </mesh>
      </group>
      {/* Crisp Vietnamese TIỆM BÁNH Signboard */}
      <mesh position={[2.56, 4.35, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[4.4, 1.25]} />
        <meshBasicMaterial map={signTex} side={THREE.DoubleSide} />
      </mesh>
      {/* HERO SPARKLING REFLECTIVE GLASS WINDOW (world x = -5.66, z = 0.3..3.7) */}
      <mesh position={[2.54, 1.85, 0.0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[4.0, 2.25]} />
        <meshStandardMaterial map={mirrorTex} roughness={0.08} metalness={0.28} side={THREE.DoubleSide} />
      </mesh>
      {/* Crisp white window frame */}
      <mesh position={[2.54, 3.02, 0]}><boxGeometry args={[0.16, 0.14, 4.2]} /><meshStandardMaterial color="#ffffff" roughness={0.4} /></mesh>
      <mesh position={[2.54, 0.68, 0]}><boxGeometry args={[0.16, 0.14, 4.2]} /><meshStandardMaterial color="#ffffff" roughness={0.4} /></mesh>
      <mesh position={[2.54, 1.85, -2.05]}><boxGeometry args={[0.16, 2.4, 0.14]} /><meshStandardMaterial color="#ffffff" roughness={0.4} /></mesh>
      <mesh position={[2.54, 1.85, 2.05]}><boxGeometry args={[0.16, 2.4, 0.14]} /><meshStandardMaterial color="#ffffff" roughness={0.4} /></mesh>
      {/* Twinkling clean-glass sparkles */}
      {[[0.8, 2.4], [-0.5, 1.5], [1.4, 1.9]].map(([sz, sy], si) => (
        <mesh key={si} position={[2.63, sy, sz]} scale={0.08 * sp}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
};

/** 2. Showroom Siêu Xe Đỏ (Right side x = 8.4, z = -1.5) + Sleek 3D Red Convertible Supercar! */
const SupercarShowroom: React.FC<{t: number}> = ({t}) => {
  const signTex = useSignTex('car_sign', 512, 160, (g, w, h) => {
    g.fillStyle = '#0f2547'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ffe033'; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 72px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#ffe033'; g.fillText('SIÊU XE 80%', w / 2, h / 2 + 4);
  });

  return (
    <group>
      {/* Modern Sky-Blue & Yellow Showroom Facade */}
      <group position={[9.2, 0, -1.5]}>
        <mesh position={[0, 2.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 5.2, 7.6]} />
          <meshStandardMaterial color="#38a3f1" roughness={0.45} />
        </mesh>
        <mesh position={[-2.22, 2.2, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[5.8, 3.0]} />
          <meshStandardMaterial color="#c9f0ff" roughness={0.12} metalness={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[-2.25, 4.35, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[5.2, 1.3]} />
          <meshBasicMaterial map={signTex} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 5.35, 0]}>
          <boxGeometry args={[4.8, 0.34, 8.0]} />
          <meshStandardMaterial color="#ffe033" roughness={0.4} />
        </mesh>
      </group>

      {/* Raised Red-Carpet Supercar Turntable + Custom 3D Glossy Red Convertible at [5.4, 0, -1.5] */}
      <group position={[5.4, 0, -1.5]}>
        <mesh position={[0, 0.08, 0]} receiveShadow>
          <cylinderGeometry args={[2.55, 2.68, 0.16, 36]} />
          <meshStandardMaterial color="#d62839" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.165, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.35, 2.55, 36]} />
          <meshStandardMaterial color="#ffd43b" roughness={0.25} metalness={0.6} />
        </mesh>

        {/* Shiny Red Convertible Supercar (facing -x toward plaza so seated Anh Khoa faces out!) */}
        <group position={[0, 0.16, 0]} rotation={[0, -Math.PI / 2, 0]}>
          {/* Lower chassis */}
          <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.68, 0.44, 3.35]} />
            <meshStandardMaterial color="#e61c2e" roughness={0.18} metalness={0.35} />
          </mesh>
          {/* Sleek sloping front hood + white racing stripes */}
          <mesh position={[0, 0.66, 0.92]} rotation={[0.1, 0, 0]} castShadow>
            <boxGeometry args={[1.56, 0.22, 1.35]} />
            <meshStandardMaterial color="#f01e32" roughness={0.15} metalness={0.38} />
          </mesh>
          {[-0.22, 0.22].map((sx, i) => (
            <mesh key={i} position={[sx, 0.78, 0.92]} rotation={[0.1, 0, 0]}>
              <boxGeometry args={[0.12, 0.03, 1.34]} />
              <meshStandardMaterial color="#ffffff" roughness={0.3} />
            </mesh>
          ))}
          {/* Rear trunk deck + sporty spoiler */}
          <mesh position={[0, 0.68, -1.12]} castShadow>
            <boxGeometry args={[1.56, 0.28, 0.95]} />
            <meshStandardMaterial color="#e61c2e" roughness={0.18} metalness={0.35} />
          </mesh>
          <mesh position={[0, 0.96, -1.48]} castShadow>
            <boxGeometry args={[1.64, 0.08, 0.28]} />
            <meshStandardMaterial color="#1a1c24" roughness={0.35} />
          </mesh>
          {/* Open convertible interior (tan leather seat & dashboard + steering wheel) */}
          <mesh position={[0, 0.46, -0.15]}>
            <boxGeometry args={[1.38, 0.36, 1.18]} />
            <meshStandardMaterial color="#d4a373" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.76, -0.58]}>
            <boxGeometry args={[1.28, 0.48, 0.18]} />
            <meshStandardMaterial color="#bc8a5f" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.72, 0.32]} rotation={[-0.45, 0, 0]}>
            <torusGeometry args={[0.18, 0.035, 10, 20]} />
            <meshStandardMaterial color="#181a20" roughness={0.4} />
          </mesh>
          {/* Tinted angled convertible windshield */}
          <mesh position={[0, 0.96, 0.38]} rotation={[-0.52, 0, 0]}>
            <boxGeometry args={[1.48, 0.56, 0.06]} />
            <meshStandardMaterial color="#a8e6ff" transparent opacity={0.58} roughness={0.1} metalness={0.2} />
          </mesh>
          {/* Chrome headlights + glowing beams */}
          {[-0.56, 0.56].map((hx, i) => (
            <mesh key={i} position={[hx, 0.52, 1.69]}>
              <boxGeometry args={[0.32, 0.16, 0.06]} />
              <meshStandardMaterial color="#fffbe0" emissive="#ffe97d" emissiveIntensity={0.6 + Math.sin(t * 4) * 0.15} />
            </mesh>
          ))}
          {/* 4 Sporty Wheels */}
          {[[-0.86, 0.32, 1.02], [0.86, 0.32, 1.02], [-0.86, 0.32, -1.02], [0.86, 0.32, -1.02]].map(([wx, wy, wz], wi) => (
            <group key={wi} position={[wx, wy, wz]} rotation={[0, 0, Math.PI / 2]}>
              <mesh castShadow><cylinderGeometry args={[0.32, 0.32, 0.24, 20]} /><meshStandardMaterial color="#1c1e26" roughness={0.85} /></mesh>
              <mesh><cylinderGeometry args={[0.18, 0.18, 0.26, 16]} /><meshStandardMaterial color="#e6eaf0" roughness={0.25} metalness={0.75} /></mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
};

/** 3. Quầy Kem Sắc Màu (KEM 5%) at [-4.5, 0, -8.5] */
const IceCreamKiosk: React.FC = () => {
  const signTex = useSignTex('ice_sign', 512, 160, (g, w, h) => {
    g.fillStyle = '#fff9d6'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#2ec4b6'; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 84px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#0e9f93'; g.fillText('KEM 5%', w / 2, h / 2 + 4);
  });

  return (
    <group position={[-4.5, 0, -8.5]}>
      <mesh position={[0, 1.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.4, 3.8, 3.2]} />
        <meshStandardMaterial color="#7ae5d3" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.55, 1.65]}>
        <boxGeometry args={[4.6, 1.1, 0.4]} />
        <meshStandardMaterial color="#fff8e0" roughness={0.5} />
      </mesh>
      <mesh position={[0, 3.95, 0]}>
        <boxGeometry args={[4.8, 0.35, 3.6]} />
        <meshStandardMaterial color="#ffd43b" roughness={0.45} />
      </mesh>
      <mesh position={[0, 3.15, 1.64]}>
        <planeGeometry args={[3.4, 1.05]} />
        <meshBasicMaterial map={signTex} side={THREE.DoubleSide} />
      </mesh>
      {/* Giant 3D Triple-Scoop Ice Cream Cone Roof Sculpture */}
      <group position={[0, 4.15, 0.2]}>
        <mesh position={[0, 0.75, 0]} rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.58, 1.45, 16]} />
          <meshStandardMaterial color="#e8a855" roughness={0.65} />
        </mesh>
        <mesh position={[-0.28, 1.55, 0.1]} castShadow><sphereGeometry args={[0.42, 16, 12]} /><meshStandardMaterial color="#ff85b3" roughness={0.35} /></mesh>
        <mesh position={[0.28, 1.55, 0.1]} castShadow><sphereGeometry args={[0.42, 16, 12]} /><meshStandardMaterial color="#80ed99" roughness={0.35} /></mesh>
        <mesh position={[0, 2.02, 0]} castShadow><sphereGeometry args={[0.42, 16, 12]} /><meshStandardMaterial color="#fff3b0" roughness={0.35} /></mesh>
      </group>
    </group>
  );
};

/** 4. Central Treasure Pedestal: Vương Miện Kẹo Ngọt (100% NỤ CƯỜI) at [0, 0, 0] */
const CandyCrownPedestal: React.FC<{t: number; domeLift: number; showCrown: boolean}> = ({t, domeLift, showCrown}) => {
  const plaqueTex = useSignTex('crown_plaque', 512, 160, (g, w, h) => {
    g.fillStyle = '#ffd43b'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ff4d8d'; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 66px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#1a1224'; g.fillText('100% NỤ CƯỜI', w / 2, h / 2 + 4);
  });

  const gemCols = ['#ff4d8d', '#2ec4ff', '#65e846', '#ff9f1c', '#b55cff'];

  return (
    <group position={[0, 0, 0]}>
      {/* Stepped white & gold marble dais */}
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <cylinderGeometry args={[2.1, 2.3, 0.24, 36]} />
        <meshStandardMaterial color="#ffffff" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.26, 0]} receiveShadow>
        <cylinderGeometry args={[1.55, 1.7, 0.16, 36]} />
        <meshStandardMaterial color="#ffe066" roughness={0.28} metalness={0.45} />
      </mesh>
      {/* Central pedestal pillar */}
      <mesh position={[0, 0.88, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.62, 0.72, 1.12, 24]} />
        <meshStandardMaterial color="#fff5fa" roughness={0.3} />
      </mesh>
      {/* Front golden plaque "100% NỤ CƯỜI" */}
      <mesh position={[0, 0.9, 0.73]}>
        <planeGeometry args={[1.45, 0.46]} />
        <meshBasicMaterial map={plaqueTex} side={THREE.DoubleSide} />
      </mesh>
      {/* Velvet cushion */}
      <mesh position={[0, 1.48, 0]}>
        <cylinderGeometry args={[0.48, 0.54, 0.12, 24]} />
        <meshStandardMaterial color="#ff3b7f" roughness={0.7} />
      </mesh>
      {/* Sparkling Rotating Jeweled Candy Crown */}
      {showCrown && (
        <group position={[0, 1.66 + Math.sin(t * 3.2) * 0.05, 0]} rotation={[0, t * 1.15, 0]} scale={1.15}>
          <mesh position={[0, 0.08, 0]} castShadow>
            <cylinderGeometry args={[0.36, 0.32, 0.16, 24]} />
            <meshStandardMaterial color="#ffd43b" roughness={0.18} metalness={0.78} emissive="#ff9f00" emissiveIntensity={0.2} />
          </mesh>
          {Array.from({length: 5}).map((_, i) => {
            const a = (i / 5) * Math.PI * 2;
            return (
              <group key={i}>
                <mesh position={[Math.sin(a) * 0.3, 0.28, Math.cos(a) * 0.3]}>
                  <coneGeometry args={[0.09, 0.28, 8]} />
                  <meshStandardMaterial color="#ffd43b" roughness={0.18} metalness={0.78} />
                </mesh>
                <mesh position={[Math.sin(a) * 0.3, 0.44, Math.cos(a) * 0.3]}>
                  <sphereGeometry args={[0.068, 12, 10]} />
                  <meshStandardMaterial color={gemCols[i]} emissive={gemCols[i]} emissiveIntensity={0.35} roughness={0.15} />
                </mesh>
              </group>
            );
          })}
        </group>
      )}
      {/* Sparkling Glass Display Dome (slides open smoothly on victory!) */}
      <group position={[0, 1.44 + domeLift * 2.2, 0]}>
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.66, 0.66, 0.9, 28, 1, true]} />
          <meshStandardMaterial color="#dff9ff" transparent opacity={0.28} roughness={0.08} metalness={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.9, 0]}>
          <sphereGeometry args={[0.66, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#dff9ff" transparent opacity={0.32} roughness={0.08} metalness={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.66, 0.04, 10, 28]} />
          <meshStandardMaterial color="#ffd43b" roughness={0.25} metalness={0.7} />
        </mesh>
      </group>
    </group>
  );
};

/** 5. Interactive Live Animated 3D Smile Scanner Kiosk! */
const SmileScanner3D: React.FC<{
  p: [number, number, number]; ry: number; pct: number; label: string;
  mode: 'idle' | 'ok' | 'fail' | 'rainbow'; t: number; scale?: number;
}> = ({p, ry, pct, label, mode, t, scale = 1}) => {
  const screenTex = useMemo(() => {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 512;
    const g = cv.getContext('2d')!;
    const flash = mode === 'fail' && Math.floor(t * 8) % 2 === 0;
    if (mode === 'rainbow') {
      const gr = g.createLinearGradient(0, 0, 512, 512);
      gr.addColorStop(0, '#ff4d8d'); gr.addColorStop(0.25, '#ffd43b');
      gr.addColorStop(0.55, '#52e867'); gr.addColorStop(0.8, '#2ec4ff'); gr.addColorStop(1, '#b55cff');
      g.fillStyle = gr;
    } else if (mode === 'fail') {
      g.fillStyle = flash ? '#ff1f3d' : '#9e0b22';
    } else if (mode === 'ok') {
      g.fillStyle = '#0f8a4b';
    } else {
      g.fillStyle = '#113a6e';
    }
    g.fillRect(0, 0, 512, 512);

    // Crisp outer digital border
    g.strokeStyle = '#ffffff'; g.lineWidth = 14; g.strokeRect(16, 16, 480, 480);

    // Smiley or Red X Icon at top
    const cx = 256, cy = 128;
    if (mode === 'fail') {
      g.strokeStyle = '#ffffff'; g.lineWidth = 22; g.lineCap = 'round';
      g.beginPath(); g.moveTo(cx - 46, cy - 46); g.lineTo(cx + 46, cy + 46); g.stroke();
      g.beginPath(); g.moveTo(cx + 46, cy - 46); g.lineTo(cx - 46, cy + 46); g.stroke();
    } else {
      g.fillStyle = '#ffe033'; g.beginPath(); g.arc(cx, cy, 56, 0, 7); g.fill();
      g.strokeStyle = '#181820'; g.lineWidth = 7; g.stroke();
      g.fillStyle = '#181820';
      g.beginPath(); g.arc(cx - 19, cy - 12, 7, 0, 7); g.arc(cx + 19, cy - 12, 7, 0, 7); g.fill();
      g.beginPath(); g.arc(cx, cy + 4, 28, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    }

    // Giant Percentage Number
    g.font = '900 124px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 14; g.strokeStyle = '#14141c';
    const pctStr = `${Math.round(pct)}%`;
    g.strokeText(pctStr, 256, 266);
    g.fillStyle = mode === 'fail' ? '#fff0f0' : '#ffe033';
    g.fillText(pctStr, 256, 266);

    // Progress Bar
    g.fillStyle = 'rgba(0,0,0,0.45)';
    g.fillRect(54, 344, 404, 38);
    g.fillStyle = mode === 'fail' ? '#ff4d4d' : mode === 'rainbow' ? '#ffffff' : '#58f274';
    g.fillRect(58, 348, Math.max(8, 396 * (pct / 100)), 30);

    // Vietnamese Status Label
    g.font = '900 44px "Be Vietnam Pro", "Arial Black", sans-serif';
    g.strokeStyle = '#14141c'; g.lineWidth = 10;
    g.strokeText(label, 256, 434);
    g.fillStyle = '#ffffff';
    g.fillText(label, 256, 434);

    const tx = new THREE.CanvasTexture(cv);
    tx.colorSpace = THREE.SRGBColorSpace;
    return tx;
  }, [Math.round(pct), label, mode, mode === 'fail' ? Math.floor(t * 8) % 2 : 0]);

  const beaconCol = mode === 'fail' ? '#ff2442' : mode === 'rainbow' ? '#ffe033' : mode === 'ok' ? '#38eb6c' : '#2ec4ff';

  return (
    <group position={p} rotation={[0, ry, 0]} scale={scale}>
      {/* Sleek white-and-cyan futuristic kiosk stand */}
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <boxGeometry args={[0.92, 0.24, 0.72]} />
        <meshStandardMaterial color="#e8eef5" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.85, -0.05]} castShadow>
        <boxGeometry args={[0.38, 1.35, 0.34]} />
        <meshStandardMaterial color="#2ec4ff" roughness={0.35} />
      </mesh>
      {/* Rounded Display Monitor Head */}
      <mesh position={[0, 1.78, 0]} castShadow>
        <boxGeometry args={[1.18, 1.18, 0.34]} />
        <meshStandardMaterial color="#ffffff" roughness={0.28} />
      </mesh>
      {/* Glowing Live Digital Screen (facing +z) */}
      <mesh position={[0, 1.78, 0.18]}>
        <planeGeometry args={[1.04, 1.04]} />
        <meshBasicMaterial map={screenTex} side={THREE.DoubleSide} />
      </mesh>
      {/* Top Status Beacon Light */}
      <mesh position={[0, 2.48, 0]}>
        <sphereGeometry args={[0.14, 14, 12]} />
        <meshStandardMaterial color={beaconCol} emissive={beaconCol} emissiveIntensity={mode === 'fail' || mode === 'rainbow' ? 1.4 : 0.6} />
      </mesh>
      {(mode === 'fail' || mode === 'rainbow') && (
        <pointLight position={[0, 2.0, 0.8]} color={beaconCol} intensity={mode === 'rainbow' ? 4.2 : 3.2} distance={5.5} />
      )}
    </group>
  );
};

/** 6. Chị Mai's 3-Tier Strawberry Cake Rolling Cart + Splattable Cake */
const StrawberryCakeCart: React.FC<{p: [number, number, number]; tilt: number; hasCake: boolean}> = ({p, tilt, hasCake}) => (
  <group position={p} rotation={[0, 0.25, tilt]}>
    {/* Rolling pastel cart frame */}
    <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.95, 0.12, 0.78]} />
      <meshStandardMaterial color="#ffffff" roughness={0.4} />
    </mesh>
    <mesh position={[0, 0.25, 0]}>
      <boxGeometry args={[0.85, 0.08, 0.68]} />
      <meshStandardMaterial color="#ffd1e2" roughness={0.45} />
    </mesh>
    {[[-0.4, -0.32], [0.4, -0.32], [-0.4, 0.32], [0.4, 0.32]].map(([lx, lz], i) => (
      <group key={i}>
        <mesh position={[lx, 0.42, lz]}><cylinderGeometry args={[0.035, 0.035, 0.62, 10]} /><meshStandardMaterial color="#d9dfe8" metalness={0.6} roughness={0.3} /></mesh>
        <mesh position={[lx, 0.09, lz]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.09, 0.09, 0.06, 12]} /><meshStandardMaterial color="#252830" roughness={0.7} /></mesh>
      </group>
    ))}
    {/* Giant 3-Tier Strawberry Cream Cake sitting on top before the crash! */}
    {hasCake && (
      <group position={[0, 0.78, 0]}>
        <mesh position={[0, 0.18, 0]} castShadow><cylinderGeometry args={[0.38, 0.4, 0.36, 22]} /><meshStandardMaterial color="#fff6f0" roughness={0.4} /></mesh>
        <mesh position={[0, 0.35, 0]}><cylinderGeometry args={[0.41, 0.41, 0.08, 22]} /><meshStandardMaterial color="#ff8fb8" roughness={0.35} /></mesh>
        <mesh position={[0, 0.52, 0]} castShadow><cylinderGeometry args={[0.28, 0.3, 0.30, 22]} /><meshStandardMaterial color="#ffd1e2" roughness={0.4} /></mesh>
        <mesh position={[0, 0.78, 0]} castShadow><cylinderGeometry args={[0.18, 0.2, 0.22, 18]} /><meshStandardMaterial color="#fff6f0" roughness={0.4} /></mesh>
        {/* Red Strawberries */}
        {[[-0.18, 0.68, 0.14], [0.18, 0.68, 0.12], [0, 0.94, 0]].map(([sx, sy, sz], si) => (
          <mesh key={si} position={[sx, sy, sz]}><sphereGeometry args={[0.065, 12, 10]} /><meshStandardMaterial color="#e61c38" roughness={0.22} /></mesh>
        ))}
      </group>
    )}
  </group>
);

/** 7. The Million-Dollar Bright Yellow Banana Peel! */
const BananaPeel3D: React.FC<{p: [number, number, number]; t: number; glow?: boolean}> = ({p, t, glow}) => (
  <group position={p}>
    {/* Stem nub */}
    <mesh position={[0, 0.14, 0]} castShadow>
      <cylinderGeometry args={[0.035, 0.05, 0.1, 10]} />
      <meshStandardMaterial color="#6e4b1f" roughness={0.8} />
    </mesh>
    {/* 4 Curled Bright Yellow Peel Petals */}
    {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((a, i) => (
      <group key={i} rotation={[0, a + 0.3, 0]}>
        <mesh position={[0.14, 0.065, 0]} rotation={[0, 0, -0.42]} castShadow>
          <boxGeometry args={[0.26, 0.035, 0.095]} />
          <meshStandardMaterial color="#ffe029" emissive={glow ? '#ffbe00' : '#000000'} emissiveIntensity={glow ? 0.35 + Math.sin(t * 7) * 0.15 : 0} roughness={0.32} />
        </mesh>
        <mesh position={[0.28, 0.035, 0]} rotation={[0, 0, 0.25]}>
          <boxGeometry args={[0.12, 0.03, 0.075]} />
          <meshStandardMaterial color="#fff2a6" roughness={0.4} />
        </mesh>
      </group>
    ))}
    {glow && (
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.32, 0.42, 24]} />
        <meshBasicMaterial color="#ffe033" transparent opacity={0.45 + Math.sin(t * 6) * 0.2} />
      </mesh>
    )}
  </group>
);

/** 8. Giant 3D Rainbow Confetti Celebration Shower! */
const ConfettiShower: React.FC<{t: number; startT: number}> = ({t, startT}) => {
  const dt = Math.max(0, t - startT);
  const cols = ['#ff4d8d', '#ffe033', '#2ec4ff', '#65e846', '#ff8c24', '#b55cff'];
  return (
    <group>
      {Array.from({length: 56}).map((_, i) => {
        const seed = i * 17.31;
        const x = Math.sin(seed * 1.7) * 4.2 + Math.sin(dt * 2.2 + i) * 0.35;
        const z = 1.8 + Math.cos(seed * 2.3) * 3.8 + Math.cos(dt * 1.9 + i) * 0.35;
        const y0 = 5.4 + (i % 7) * 0.65;
        const y = ((y0 - dt * (1.15 + (i % 5) * 0.18)) % 6.2 + 6.2) % 6.2 + 0.2;
        return (
          <mesh key={i} position={[x, y, z]} rotation={[dt * 4 + i, dt * 3 + seed, dt * 2.5]}>
            <boxGeometry args={[0.14, 0.02, 0.09]} />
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

  // Locate Bơ's right hand to attach his yellow window-cleaning microfiber cloth!
  const boChar = chars.find((c) => c.who === 'bo');
  const boHandR = boChar ? blockyPoint(boChar, 'handR') : null;
  // Locate Bé Mít's right hand for her pastel ice cream cone during kid_ice!
  const mitChar = chars.find((c) => c.who === 'zoe');
  const mitHandR = mitChar && sh === 'kid_ice' && shT > 2.6 ? blockyPoint(mitChar, 'handR') : null;

  // Dynamic Plaza Smile Scanner state
  let plazaPct = 0, plazaLabel = 'QUÉT NỤ CƯỜI', plazaMode: 'idle' | 'ok' | 'fail' | 'rainbow' = 'idle';
  if (sh === 'hook_plaza' || sh === 'hook_scanner') {
    plazaPct = lerp(12, 45, shT / 2.2); plazaLabel = 'THẬT LÒNG!'; plazaMode = 'ok';
  } else if (sh === 'price_fake') {
    plazaPct = 0; plazaLabel = 'CƯỜI GIẢ TẠO!'; plazaMode = 'fail';
  } else if (sh === 'price_rule' || sh === 'price_freeze') {
    plazaPct = 65; plazaLabel = 'ĐÃ THANH TOÁN'; plazaMode = 'ok';
  } else if (sh === 'try1_pull') {
    plazaPct = 0; plazaLabel = 'ĐANG QUÉT...'; plazaMode = 'idle';
  } else if (sh === 'try1_fail') {
    plazaPct = 0; plazaLabel = 'CƯỜI GIẢ TẠO!'; plazaMode = 'fail';
  } else if (sh === 'try2_clown' || sh === 'try2_bo') {
    plazaPct = 0; plazaLabel = sh === 'try2_bo' ? '0% THẤT BẠI!' : 'ĐANG QUÉT...'; plazaMode = sh === 'try2_bo' ? 'fail' : 'idle';
  } else if (sh === 'try3_mai' || sh === 'try3_fail') {
    plazaPct = 0; plazaLabel = sh === 'try3_fail' ? '0% THẤT BẠI!' : 'ĐANG QUÉT...'; plazaMode = sh === 'try3_fail' ? 'fail' : 'idle';
  } else if (sh === 'scan_100' || sh === 'confetti_1' || sh === 'end_freeze' || sh === 'end_happy' || sh === 'outro_1' || sh === 'outro_2') {
    plazaPct = sh === 'scan_100' ? lerp(15, 100, shT / 3.2) : 100;
    plazaLabel = 'THÀNH CÔNG!';
    plazaMode = 'rainbow';
  }

  // Dynamic Showroom Supercar Scanner state
  let carPct = 80, carLabel = 'SIÊU XE 80%', carMode: 'idle' | 'ok' | 'fail' | 'rainbow' = 'idle';
  if (sh === 'khoa_try') {
    carPct = lerp(5, 30, shT / 1.8); carLabel = 'CHƯA ĐỦ!'; carMode = 'fail';
  } else if (sh === 'khoa_clown') {
    carPct = lerp(30, 72, shT / 3.5); carLabel = 'ĐANG TĂNG!'; carMode = 'ok';
  } else if (sh === 'khoa_win' || sh === 'khoa_freeze') {
    carPct = sh === 'khoa_win' ? lerp(72, 80, shT / 1.6) : 80;
    carLabel = 'THÀNH CÔNG!'; carMode = 'ok';
  }

  // Dynamic Ice Cream Mini Scanner state
  const icePct = sh === 'kid_ice' ? lerp(0, 5, shT / 2.2) : 5;
  const iceMode: 'idle' | 'ok' = sh === 'kid_ice' && shT > 2.2 ? 'ok' : 'idle';

  // Cake Cart, Banana Peel, Flying Top Hat, Falling Duck, Glass Dome & Confetti state
  const afterCakeSplat = t >= R.cake_1;
  const cartTilt = sh === 'slip_2' && shT > 2.6 ? -0.35 : (afterCakeSplat ? -0.22 : 0);
  const showBanana = t >= R.giveup_1;
  const bananaGlow = sh === 'banana_1' || sh === 'outro_2';
  const showFlyingHat = sh === 'cake_1' || sh === 'duck_1' || sh === 'silence_1' || sh === 'mirror_1' || sh === 'mirror_2' || sh === 'laugh_1' || sh === 'laugh_2';
  const hatT = Math.max(0, t - R.cake_1);
  const hatPos: [number, number, number] = hatT < 1.3
    ? [lerp(-3.95, -2.7, hatT / 1.3), 1.9 + Math.sin((hatT / 1.3) * Math.PI) * 1.9, lerp(1.55, 0.35, hatT / 1.3)]
    : [-2.7, 0.14, 0.35];
  const hatRot: [number, number, number] = hatT < 1.3 ? [hatT * 7, hatT * 4, hatT * 5] : [Math.PI, 0.4, 0];

  const showFallingDuck = sh === 'duck_1' && shT <= 0.9;
  const duckFallY = lerp(3.4, 1.48, shT / 0.9);

  const domeLift = t >= R.confetti_1 ? clamp01((t - R.confetti_1) / 1.4) : 0;
  const showCrownOnPedestal = !(t >= R.confetti_1 + 1.8);
  const crownFlying = sh === 'confetti_1' && shT > 0.6 && shT <= 1.8;
  const crownFlyU = clamp01((shT - 0.6) / 1.2);

  const showHoangMirror = sh === 'mirror_1' || sh === 'mirror_2' || sh === 'laugh_1';
  const showConfetti = t >= R.confetti_1;
  const showJuggling = sh === 'khoa_clown' || sh === 'try2_clown' || sh === 'try2_bo' || sh === 'try3_mai';

  return (
    <group>
      {/* Bright Pixar Daytime Face Lights */}
      <DynamicFaceLights chars={chars} cam={cam} i={1.85} c="#fffbf0" />

      {/* 100% Brand-New Sunlit Rainbow Shopping Plaza World */}
      <RainbowPlazaWorld t={t} />
      <BakeryShop t={t} showHoangMirror={showHoangMirror} hoangLaughing={sh === 'laugh_1'} />
      <SupercarShowroom t={t} />
      <IceCreamKiosk />
      <CandyCrownPedestal t={t} domeLift={domeLift} showCrown={showCrownOnPedestal} />

      {/* 3 Live Animated 3D Smile Scanners */}
      <SmileScanner3D p={[2.05, 0, 0.55]} ry={-0.38} pct={plazaPct} label={plazaLabel} mode={plazaMode} t={t} scale={1.08} />
      <SmileScanner3D p={[4.55, 0, 1.2]} ry={-Math.PI / 2} pct={carPct} label={carLabel} mode={carMode} t={t} scale={0.96} />
      <SmileScanner3D p={[-3.3, 0, -6.55]} ry={0} pct={icePct} label={iceMode === 'ok' ? '5% TING!' : 'KEM 5%'} mode={iceMode} t={t} scale={0.82} />

      {/* Chị Mai's 3-Tier Strawberry Cake Rolling Cart right beside the Bakery */}
      <StrawberryCakeCart p={[-4.35, 0, 0.85]} tilt={cartTilt} hasCake={!afterCakeSplat} />

      {/* The Million-Dollar Yellow Banana Peel */}
      {showBanana && <BananaPeel3D p={[-2.55, 0.01, 2.05]} t={t} glow={bananaGlow} />}

      {/* Flying Black Top Hat after Cake Splat! */}
      {showFlyingHat && (
        <group position={hatPos} rotation={hatRot}>
          <mesh><cylinderGeometry args={[0.28, 0.28, 0.04, 20]} /><meshStandardMaterial color="#161822" roughness={0.35} /></mesh>
          <mesh position={[0, 0.18, 0]}><cylinderGeometry args={[0.19, 0.17, 0.34, 20]} /><meshStandardMaterial color="#161822" roughness={0.35} /></mesh>
          <mesh position={[0, 0.06, 0]}><cylinderGeometry args={[0.185, 0.18, 0.06, 20]} /><meshStandardMaterial color="#f5b82e" metalness={0.6} roughness={0.25} /></mesh>
        </group>
      )}

      {/* Falling Yellow Rubber Duck dropping straight onto Mr. Hoàng's nose! */}
      {showFallingDuck && (
        <group position={[-3.72, duckFallY, 1.82]} rotation={[0, 0.65, Math.sin(shT * 14) * 0.25]}>
          <mesh><sphereGeometry args={[0.11, 14, 10]} /><meshStandardMaterial color="#ffdf22" roughness={0.25} /></mesh>
          <mesh position={[0, 0.09, 0.06]}><sphereGeometry args={[0.075, 14, 10]} /><meshStandardMaterial color="#ffdf22" roughness={0.25} /></mesh>
          <mesh position={[0, 0.08, 0.13]}><boxGeometry args={[0.06, 0.03, 0.08]} /><meshStandardMaterial color="#ff6d00" roughness={0.3} /></mesh>
        </group>
      )}

      {/* Flying Candy Crown arcing from Pedestal onto Ông Hoàng's cake-covered head! */}
      {crownFlying && (
        <group position={[lerp(0, 0.35, crownFlyU), 1.8 + Math.sin(crownFlyU * Math.PI) * 1.4, lerp(0, 2.55, crownFlyU)]} rotation={[0, t * 5, 0]}>
          <mesh><cylinderGeometry args={[0.32, 0.28, 0.16, 20]} /><meshStandardMaterial color="#ffd43b" metalness={0.78} roughness={0.2} emissive="#ffaa00" emissiveIntensity={0.35} /></mesh>
        </group>
      )}

      {/* Colorful Circus Juggling Balls arcing above Clowns Tít & Tũn! */}
      {showJuggling && [0, 1, 2, 3].map((bi) => {
        const baseX = sh === 'khoa_clown' ? 2.4 : 1.2;
        const baseZ = sh === 'khoa_clown' ? 1.25 : 3.65;
        const ang = t * 5.2 + bi * 1.57;
        const cols = ['#ff3b7f', '#ffe033', '#2ec4ff', '#65e846'];
        return (
          <mesh key={bi} position={[baseX + Math.cos(ang) * 0.72, 1.75 + Math.abs(Math.sin(ang)) * 0.95, baseZ + Math.sin(ang * 0.7) * 0.35]}>
            <sphereGeometry args={[0.11, 12, 10]} />
            <meshStandardMaterial color={cols[bi]} roughness={0.25} />
          </mesh>
        );
      })}

      {/* Bơ's Bright Yellow Window-Cleaning Cloth attached to his right hand! */}
      {boHandR && (
        <mesh position={[boHandR[0], boHandR[1], boHandR[2]]} rotation={[0.3, t * 2, 0.4]}>
          <boxGeometry args={[0.24, 0.04, 0.24]} />
          <meshStandardMaterial color="#ffe033" roughness={0.78} />
        </mesh>
      )}

      {/* Bé Mít's Pastel Ice Cream Cone in hand after 5% TING! */}
      {mitHandR && (
        <group position={[mitHandR[0], mitHandR[1] + 0.06, mitHandR[2]]}>
          <mesh rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.07, 0.22, 12]} /><meshStandardMaterial color="#e8a855" roughness={0.65} /></mesh>
          <mesh position={[0, 0.14, 0]}><sphereGeometry args={[0.085, 12, 10]} /><meshStandardMaterial color="#ff85b3" roughness={0.35} /></mesh>
        </group>
      )}

      {/* Giant 3D Rainbow Confetti Celebration! */}
      {showConfetti && <ConfettiShower t={t} startT={R.confetti_1} />}

      {/* Comic Pop Icons (! / ?) for snappy cartoon reactions */}
      {sh === 'price_fake' && shT > 1.2 && <PopIcon kind="!" p={[1.3, 0, 2.35]} cam={cam} t={t} yAdd={1.85} />}
      {sh === 'try1_fail' && <PopIcon kind="!" p={[1.3, 0, 2.35]} cam={cam} t={t} yAdd={2.25} />}
      {sh === 'banana_1' && shT > 2.2 && <PopIcon kind="!" p={[-2.55, 0, 2.05]} cam={cam} t={t} yAdd={1.15} />}
      {sh === 'silence_1' && <PopIcon kind="!" p={[-4.65, 0, 3.25]} cam={cam} t={t} yAdd={1.85} />}
      {sh === 'silence_1' && <PopIcon kind="!" p={[-4.15, 0, -0.35]} cam={cam} t={t} yAdd={1.95} />}
      {sh === 'mirror_2' && <PopIcon kind="?" p={[-4.25, 0, 1.85]} cam={cam} t={t} yAdd={2.2} />}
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
