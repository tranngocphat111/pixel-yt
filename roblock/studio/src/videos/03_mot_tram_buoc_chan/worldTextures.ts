// Procedural Pixar-Grade PBR Canvas Textures for Episode 03 ("100 Bước Chân Hóa Đá" — 85m 5-Zone World)
import {useMemo} from 'react';
import * as THREE from 'three';

function makeTiledTex(
  w: number,
  h: number,
  rx: number,
  ry: number,
  draw: (g: CanvasRenderingContext2D, w: number, h: number) => void,
) {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d')!;
  draw(g, w, h);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 8;
  return tex;
}

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function useStepsTextures() {
  return useMemo(() => {
    // 1. Zone 1 & 5 Warm Golden Cobblestone Plaza
    const plazaTex = makeTiledTex(512, 512, 7, 10, (g, w, h) => {
      const r = rng(111);
      g.fillStyle = '#d1bfa1';
      g.fillRect(0, 0, w, h);
      const rows = 8, cols = 4;
      const rh = h / rows, cw = w / cols;
      for (let row = 0; row < rows; row++) {
        const off = (row % 2) * (cw * 0.5);
        for (let col = -1; col <= cols; col++) {
          const x = col * cw + off, y = row * rh;
          const v = Math.floor((r() - 0.5) * 18);
          g.fillStyle = `rgb(${248 + v},${235 + v},${208 + v})`;
          g.fillRect(x + 4, y + 4, cw - 8, rh - 8);
          g.fillStyle = 'rgba(255,255,255,0.34)';
          g.fillRect(x + 4, y + 4, cw - 8, 4);
          g.fillStyle = 'rgba(130,100,70,0.22)';
          g.fillRect(x + 4, y + rh - 8, cw - 8, 4);
        }
      }
    });

    // 2. Zone 2 Checker-Accent Market Square Pavers
    const marketTex = makeTiledTex(512, 512, 8, 10, (g, w, h) => {
      const r = rng(222);
      g.fillStyle = '#c9c2b8';
      g.fillRect(0, 0, w, h);
      const n = 4, s = w / n;
      for (let ry = 0; ry < n; ry++) {
        for (let rx = 0; rx < n; rx++) {
          const alt = (rx + ry) % 2 === 0;
          const v = Math.floor((r() - 0.5) * 14);
          g.fillStyle = alt ? `rgb(${246 + v},${239 + v},${228 + v})` : `rgb(${225 + v},${234 + v},${244 + v})`;
          g.fillRect(rx * s + 3, ry * s + 3, s - 6, s - 6);
          g.fillStyle = 'rgba(255,255,255,0.3)';
          g.fillRect(rx * s + 3, ry * s + 3, s - 6, 3);
        }
      }
    });

    // 3. Zone 3 Ancient Mossy Cobble Stone Stairs
    const stairStoneTex = makeTiledTex(512, 512, 3, 2, (g, w, h) => {
      const r = rng(333);
      g.fillStyle = '#7c828d';
      g.fillRect(0, 0, w, h);
      const rows = 6, cols = 6;
      const rh = h / rows, cw = w / cols;
      for (let row = 0; row < rows; row++) {
        const off = (row % 2) * (cw * 0.5);
        for (let col = -1; col <= cols; col++) {
          const x = col * cw + off, y = row * rh;
          const v = Math.floor((r() - 0.5) * 28);
          g.fillStyle = `rgb(${168 + v},${162 + v},${154 + v})`;
          g.fillRect(x + 3, y + 3, cw - 6, rh - 6);
          g.fillStyle = 'rgba(255,255,255,0.22)';
          g.fillRect(x + 3, y + 3, cw - 6, 3);
        }
      }
      // Charming sunlit green moss patches along ancient stone edges
      for (let i = 0; i < 38; i++) {
        g.fillStyle = `rgba(74,168,72,${0.18 + r() * 0.22})`;
        g.beginPath();
        g.arc(r() * w, r() * h, 6 + r() * 16, 0, Math.PI * 2);
        g.fill();
      }
    });

    // 4. Wood Planks (Stalls, Suspension Bridge Deck, Crates, Handrails)
    const woodTex = makeTiledTex(512, 512, 2, 2, (g, w, h) => {
      const r = rng(444);
      g.fillStyle = '#8b5a2b';
      g.fillRect(0, 0, w, h);
      const planks = 6, ph = h / planks;
      for (let i = 0; i < planks; i++) {
        const y = i * ph;
        const v = Math.floor((r() - 0.5) * 22);
        g.fillStyle = `rgb(${186 + v},${130 + v},${76 + v})`;
        g.fillRect(0, y + 3, w, ph - 5);
        g.fillStyle = 'rgba(255,240,210,0.16)';
        g.fillRect(0, y + 3, w, 4);
        g.fillStyle = 'rgba(60,30,10,0.36)';
        g.fillRect(0, y + ph - 4, w, 4);
        for (let k = 0; k < 24; k++) {
          g.fillStyle = `rgba(90,48,18,${0.06 + r() * 0.09})`;
          g.fillRect(r() * w, y + 6 + r() * (ph - 12), 40 + r() * 140, 2);
        }
      }
    });

    // 5. Scalloped Roof Tiles
    const roofTex = makeTiledTex(512, 512, 3, 2, (g, w, h) => {
      const r = rng(555);
      g.fillStyle = '#5a2b1d';
      g.fillRect(0, 0, w, h);
      const rows = 8, cols = 8, rh = h / rows, cw = w / cols;
      for (let row = 0; row < rows; row++) {
        const off = (row % 2) * (cw * 0.5);
        for (let col = -1; col <= cols; col++) {
          const x = col * cw + off, y = row * rh;
          const v = Math.floor((r() - 0.5) * 22);
          g.fillStyle = `rgb(${214 + v},${202 + v},${196 + v})`;
          g.beginPath();
          g.roundRect(x + 3, y + 2, cw - 6, rh - 5, [4, 4, 14, 14]);
          g.fill();
          g.fillStyle = 'rgba(0,0,0,0.22)';
          g.fillRect(x + 4, y + rh - 7, cw - 8, 5);
        }
      }
    });

    // 6. Brick / Stucco Facade (tintable white!)
    const facadeTex = makeTiledTex(512, 512, 2, 2, (g, w, h) => {
      const r = rng(666);
      g.fillStyle = '#e8e4dc';
      g.fillRect(0, 0, w, h);
      const rows = 12, cols = 6, rh = h / rows, cw = w / cols;
      for (let row = 0; row < rows; row++) {
        const off = (row % 2) * (cw * 0.5);
        for (let col = -1; col <= cols; col++) {
          const x = col * cw + off, y = row * rh;
          const v = Math.floor((r() - 0.5) * 14);
          g.fillStyle = `rgb(${245 + v},${243 + v},${240 + v})`;
          g.fillRect(x + 2, y + 2, cw - 4, rh - 4);
        }
      }
    });

    // 7. Zone 4 Stratified Emerald-Valley Cliff Rock Texture
    const cliffRockTex = makeTiledTex(512, 512, 2, 2, (g, w, h) => {
      const r = rng(777);
      const bands = ['#8b6f56', '#a3866a', '#7c624b', '#b5987b', '#6d5642', '#977c62'];
      let y = 0, bi = 0;
      while (y < h) {
        const bh = 32 + Math.floor(r() * 44);
        g.fillStyle = bands[bi % bands.length];
        g.fillRect(0, y, w, bh);
        g.strokeStyle = 'rgba(40,30,22,0.42)';
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(0, y + 2);
        for (let x = 0; x <= w; x += 32) g.lineTo(x, y + 2 + Math.sin(x * 0.03 + bi) * 5);
        g.stroke();
        y += bh;
        bi++;
      }
      for (let i = 0; i < 1600; i++) {
        g.fillStyle = r() > 0.5 ? 'rgba(255,245,230,0.08)' : 'rgba(30,22,16,0.1)';
        g.fillRect(r() * w, r() * h, 4, 3);
      }
    });

    // 8. Lush Sunlit Meadow Grass
    const meadowTex = makeTiledTex(512, 512, 8, 10, (g, w, h) => {
      const r = rng(888);
      g.fillStyle = '#52cc54';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 45; i++) {
        g.fillStyle = r() > 0.5 ? 'rgba(144,242,96,0.28)' : 'rgba(32,148,54,0.22)';
        g.beginPath();
        g.arc(r() * w, r() * h, 24 + r() * 54, 0, Math.PI * 2);
        g.fill();
      }
      for (let i = 0; i < 2800; i++) {
        const x = r() * w, y = r() * h;
        g.strokeStyle = r() > 0.45 ? '#80f266' : '#2ea63e';
        g.lineWidth = 1.6;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + (r() - 0.5) * 6, y - 6 - r() * 8);
        g.stroke();
      }
      for (let i = 0; i < 55; i++) {
        g.fillStyle = r() > 0.4 ? '#fffdf0' : '#ffe852';
        g.beginPath();
        g.arc(r() * w, r() * h, 2.5 + r() * 2.5, 0, Math.PI * 2);
        g.fill();
      }
    });

    // 9. Sparkling Mountain River Water
    const riverTex = makeTiledTex(512, 512, 3, 6, (g, w, h) => {
      const r = rng(999);
      g.fillStyle = '#0ea5e9';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 55; i++) {
        g.fillStyle = r() > 0.5 ? 'rgba(186,230,253,0.42)' : 'rgba(3,105,161,0.32)';
        g.beginPath();
        g.ellipse(r() * w, r() * h, 14 + r() * 24, 42 + r() * 80, 0, 0, Math.PI * 2);
        g.fill();
      }
      for (let i = 0; i < 38; i++) {
        g.fillStyle = 'rgba(255,255,255,0.58)';
        g.fillRect(r() * w, r() * h, 4 + r() * 6, 24 + r() * 46);
      }
    });

    return {
      plazaTex,
      marketTex,
      stairStoneTex,
      woodTex,
      roofTex,
      facadeTex,
      cliffRockTex,
      meadowTex,
      riverTex,
    };
  }, []);
}
