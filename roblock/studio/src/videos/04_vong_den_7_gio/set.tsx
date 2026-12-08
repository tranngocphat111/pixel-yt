// Episode 01 v4 DIRECTOR'S CUT — bright lit 19:00 sign, 3D Flashlight prop in Dad's hand, 3D Pop Icons, dynamic FaceLights
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar} from '../../engine/kits/suburb/suburb';
import {IceCreamTruck} from '../../engine/kits/suburb/icecream';
import {House} from '../../engine/kits/suburb/house';
import {Blocky, blockyPoint} from '../../engine/chars/blocky';
import {shotAt} from '../../engine/core/clock';
import {BLOCKY, type Stage} from './stage';
import {SHOT_REAL as R} from './timeline';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '04_vong_den_7_gio/voice.wav',
  bed: '04_vong_den_7_gio/bed.wav',
};
export const useSetData = () => useMats();

/** Dynamic studio FaceKey that tracks the LIVE characters closest to camera */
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
            position={[ch.p[0] + d.x * 1.3, ch.p[1] + 1.55, ch.p[2] + d.z * 1.3]}
            intensity={idx === 0 ? i : i * 0.65}
            distance={4.8}
            decay={1.6}
            color={c}
          />
        );
      })}
    </>
  );
};

/** 3D Bouncing Comic Emotion Icon (! or ?) */
const PopIcon: React.FC<{kind: '!' | '?'; p: [number, number, number]; cam: THREE.Vector3; t: number}> = ({
  kind, p, cam, t,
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
    <mesh position={[p[0], p[1] + 1.88 + bob, p[2]]} rotation={[0, ry, 0]} scale={[sc, sc, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
};

/** Physical rule sign posted on the street lamp at x = -9, z = 8.0 with dedicated crisp illumination! */
const RuleSign: React.FC<{lit: boolean}> = ({lit}) => {
  const tex = useMemo(() => {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 320;
    const g = cv.getContext('2d')!;
    g.fillStyle = '#ffd838'; g.fillRect(0, 0, 512, 320);
    g.strokeStyle = '#181410'; g.lineWidth = 18; g.strokeRect(14, 14, 484, 292);
    g.fillStyle = '#d42222'; g.fillRect(28, 28, 456, 100);
    g.fillStyle = '#ffffff'; g.font = '900 76px "Be Vietnam Pro", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('19:00', 256, 80);
    g.fillStyle = '#14100c'; g.font = '900 68px "Be Vietnam Pro", Arial, sans-serif';
    g.fillText('VÀO ĐÈN!', 256, 198);
    g.font = '700 32px "Be Vietnam Pro", Arial, sans-serif';
    g.fillText('RA NGOÀI = BỊ QUÊN', 256, 268);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  return (
    <group position={[-9.0, 2.22, 8.17]}>
      <mesh castShadow>
        <boxGeometry args={[0.96, 0.62, 0.05]} />
        <meshStandardMaterial
          map={tex}
          emissiveMap={tex}
          emissive={lit ? '#ffffff' : '#000000'}
          emissiveIntensity={lit ? 0.55 : 0.0}
          roughness={0.4}
        />
      </mesh>
      {lit && <pointLight position={[0, 0.15, 0.85]} intensity={1.8} distance={2.8} decay={1.8} color="#fff4d6" />}
    </group>
  );
};

/** 3D Flashlight prop held in Dad's waving right hand during [twist_1..3]! */
const DadFlashlight: React.FC<{dad: ReturnType<typeof BLOCKY>[number]}> = ({dad}) => {
  const pos = blockyPoint(dad, 'handR');
  return (
    <group position={pos} rotation={[0.3, 0, -0.25]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.04, 0.28, 14]} />
        <meshStandardMaterial color="#d83a2c" roughness={0.35} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.06, 0.05, 14]} />
        <meshBasicMaterial color="#fff4b8" />
      </mesh>
      <pointLight position={[0, 0, 0.25]} intensity={4.5} distance={6.0} decay={1.6} color="#ffe38a" />
    </group>
  );
};

const GoldenLampPool: React.FC<{x: number; z: number; radius?: number; intensity?: number}> = ({
  x, z, radius = 2.65, intensity = 5.5,
}) => {
  const tex = useMemo(() => {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256;
    const g = cv.getContext('2d')!;
    const grd = g.createRadialGradient(128, 128, 10, 128, 128, 124);
    grd.addColorStop(0, 'rgba(255, 224, 120, 0.85)');
    grd.addColorStop(0.68, 'rgba(255, 196, 72, 0.45)');
    grd.addColorStop(0.88, 'rgba(255, 210, 95, 0.72)');
    grd.addColorStop(1, 'rgba(255, 196, 72, 0.0)');
    g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[radius, 48]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <pointLight position={[0, 3.6, 0]} intensity={intensity} distance={9.5} decay={1.6} color="#ffcf75" />
    </group>
  );
};

const GoldenDoorwayBeam: React.FC<{openAmt: number}> = ({openAmt}) => {
  const beamTex = useMemo(() => {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512;
    const g = cv.getContext('2d')!;
    const grd = g.createLinearGradient(0, 0, 0, 512);
    grd.addColorStop(0, 'rgba(255, 226, 120, 0.92)');
    grd.addColorStop(0.6, 'rgba(255, 196, 80, 0.58)');
    grd.addColorStop(0.92, 'rgba(255, 210, 95, 0.25)');
    grd.addColorStop(1, 'rgba(255, 180, 50, 0.0)');
    g.fillStyle = grd; g.fillRect(0, 0, 256, 512);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  if (openAmt <= 0.01) return null;
  return (
    <group position={[-0.35, 0, 0]}>
      <mesh position={[0, 1.3, -1.05]}>
        <planeGeometry args={[1.65, 2.45]} />
        <meshBasicMaterial color="#ffe48a" transparent opacity={0.95 * openAmt} />
      </mesh>
      <mesh position={[2.2, 1.55, -1.05]}>
        <planeGeometry args={[1.6, 1.2]} />
        <meshBasicMaterial color="#ffd970" transparent opacity={0.92 * openAmt} />
      </mesh>
      <mesh position={[0, 0.04, 4.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.8, 11.4]} />
        <meshBasicMaterial map={beamTex} transparent opacity={openAmt} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <pointLight position={[0, 2.3, 1.2]} intensity={14 * openAmt} distance={14} decay={1.4} color="#ffd06b" />
      <pointLight position={[0, 2.8, 5.6]} intensity={9.5 * openAmt} distance={12} decay={1.5} color="#ffd982" />
      <pointLight position={[0, 2.2, 8.2]} intensity={5.5 * openAmt} distance={10} decay={1.6} color="#ffcf72" />
    </group>
  );
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const sh = shotAt(f).name;
  const t = f / 30;
  const chars = BLOCKY(f);

  // Indoor kitchen scenes
  if (['kitchen_1', 'kitchen_2', 'dad_1', 'dad_2', 'doubt_1', 'doubt_2'].includes(sh)) {
    return (
      <>
        <House h={{p: [0, 0, 9], night: true}} />
        <DynamicFaceLights chars={chars} cam={cam} i={2.2} c="#fff0dc" />
        {sh === 'doubt_2' && <PopIcon kind="?" p={[-0.05, 0.25, 8.6]} cam={cam} t={t} />}
      </>
    );
  }

  const isDay = sh.startsWith('race_') || sh.startsWith('truck_') || sh.startsWith('bin_') || sh.startsWith('na_') || sh.startsWith('crowd_');
  const isBlackout = sh.startsWith('blackout_') || sh.startsWith('panic_') || sh.startsWith('count_') || sh.startsWith('twist_') || sh.startsWith('rescue_') || sh.startsWith('end_');
  const pop1Out = (sh === 'pop1_1' && t > R.pop1_1 + 0.14) || sh === 'pop1_2';
  const popChainOut = sh === 'pop_chain_2' && t > R.pop_chain_2 + 1.0;
  const lampsOff = isDay || isBlackout || popChainOut;

  const showLampNeg9 = !isDay && !lampsOff && !pop1Out;
  const showLampPos9 = !isDay && !lampsOff;
  const showShopLamp = !isDay && !lampsOff;

  const twistBeam = sh.startsWith('twist_') || sh.startsWith('rescue_') || sh.startsWith('end_')
    ? Math.min(1, Math.max(0, (t - R.twist_1) / 0.35))
    : 0;

  const truckDist = sh.startsWith('truck_') ? Math.max(0, t - R.truck_1) * 6.0 : 0;

  const boChar = chars.find((c) => c.who === 'bo');
  const benChar = chars.find((c) => c.who === 'ben');
  const dadChar = chars.find((c) => c.who === 'dad');

  return (
    <>
      <Suburb night={!isDay} lampsOff={lampsOff} shops />
      <RuleSign lit={!isBlackout && !pop1Out} />
      {showLampNeg9 && <GoldenLampPool x={-9.0} z={7.2} radius={2.7} intensity={6.5} />}
      {showLampPos9 && <GoldenLampPool x={9.0} z={7.2} radius={2.85} intensity={7.0} />}
      {showShopLamp && <GoldenLampPool x={-6.2} z={17.8} radius={2.5} intensity={5.5} />}
      {!isDay && !isBlackout && !popChainOut && <GoldenLampPool x={-0.35} z={4.9} radius={1.6} intensity={3.2} />}
      <GoldenDoorwayBeam openAmt={twistBeam} />

      {sh.startsWith('truck_') && (
        <IceCreamTruck
          t={{
            p: [-10 + truckDist, 0, 13.6],
            ry: Math.PI / 2,
            lights: truckDist < 4 ? 1 : 0,
            wheelRot: truckDist / 0.48,
            doors: 0,
            inner: 0,
          }}
        />
      )}

      <RCar p={[24, 0, 15.6]} ry={0} col="#d23b32" />
      <RCar p={[-22, 0, 15.6]} ry={0} col="#2f6fc0" />

      {/* 3D Story Prop: Glowing Flashlight in Dad's right hand during twist reveal! */}
      {sh.startsWith('twist_') && dadChar && <DadFlashlight dad={dadChar} />}

      {/* 3D Comic Pop Icons (! / ?) */}
      {(sh === 'hook_bo' || sh === 'step_2' || sh === 'pop1_2' || sh === 'twist_1') && boChar && (
        <PopIcon kind="!" p={boChar.p} cam={cam} t={t} />
      )}
      {sh === 'bo_1' && boChar && <PopIcon kind="?" p={boChar.p} cam={cam} t={t} />}
      {(sh === 'pop_chain_1' || sh === 'count_1') && benChar && <PopIcon kind="!" p={benChar.p} cam={cam} t={t} />}

      <DynamicFaceLights
        chars={chars}
        cam={cam}
        i={isBlackout && twistBeam === 0 ? 1.45 : twistBeam > 0 ? 2.6 : 2.2}
        c={isBlackout && twistBeam === 0 ? '#a8c2f0' : '#ffebd2'}
      />
    </>
  );
};

export const SetAfter: React.FC<P> = ({f}) => (
  <>
    {BLOCKY(f).map((c) => (
      <Blocky key={c.who} c={c} />
    ))}
  </>
);
