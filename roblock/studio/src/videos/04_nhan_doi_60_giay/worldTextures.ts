// Procedural Pixar-Grade PBR CanvasTextures for Episode 04:
// 5-Zone Sunlit Floating Market, Honey-Donut Street, Giant Balance Scales, Coin Vault & 60s Hourglass Square!
import * as THREE from 'three';

function mkTex(w: number, h: number, repX: number, repY: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repX, repY);
  t.needsUpdate = true;
  return t;
}

export type Ep4Tex = ReturnType<typeof createEp4Textures>;

let cached: Ep4Tex | null = null;

export function createEp4Textures() {
  if (cached) return cached;

  // 1. Sparkling Turquoise Harbor Canal Water
  const waterTex = mkTex(512, 512, 16, 10, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0, '#0ea5e9'); gr.addColorStop(0.5, '#06b6d4'); gr.addColorStop(1, '#0284c7');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 64; i++) {
      const y = (i * 29) % h, x = (i * 73) % w;
      g.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.38)' : 'rgba(186,230,253,0.24)';
      g.fillRect(x, y, 56 + (i % 4) * 18, 6);
    }
  });

  // 2. Warm Sunlit Harbor Boardwalk Planks (Zone 1 Floating Dock)
  const dockPlankTex = mkTex(512, 512, 10, 8, (g, w, h) => {
    g.fillStyle = '#b97a45'; g.fillRect(0, 0, w, h);
    const rows = 8, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      g.fillStyle = r % 2 === 0 ? '#c98a52' : '#b2723c';
      g.fillRect(0, r * rh + 2, w, rh - 4);
      g.fillStyle = '#783f18';
      g.fillRect(0, r * rh, w, 3);
      for (let k = 0; k < 5; k++) {
        g.fillStyle = 'rgba(110,55,20,0.16)';
        g.fillRect(0, r * rh + 8 + k * 10, w, 2);
      }
      // Brass plank bolts
      g.fillStyle = '#5c2d0c';
      g.beginPath(); g.arc(24, r * rh + rh * 0.5, 4, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(w - 24, r * rh + rh * 0.5, 4, 0, Math.PI * 2); g.fill();
    }
  });

  // 3. Festive Terracotta & Cream Market Promenade Tiles (Zone 2 Bakery Street)
  const marketTileTex = mkTex(512, 512, 10, 10, (g, w, h) => {
    g.fillStyle = '#fef3c7'; g.fillRect(0, 0, w, h);
    const sz = 64;
    for (let y = 0; y < h; y += sz) {
      for (let x = 0; x < w; x += sz) {
        const alt = ((x / sz) + (y / sz)) % 2 === 0;
        g.fillStyle = alt ? '#fde68a' : '#fffbeb';
        g.fillRect(x + 2, y + 2, sz - 4, sz - 4);
        g.strokeStyle = '#d97706'; g.lineWidth = 2;
        g.strokeRect(x + 1, y + 1, sz - 2, sz - 2);
      }
    }
  });

  // 4. Golden Sandstone Flagstones (Zones 3, 4, 5 Scales & Hourglass Square)
  const plazaStoneTex = mkTex(512, 512, 12, 12, (g, w, h) => {
    g.fillStyle = '#e7dcc6'; g.fillRect(0, 0, w, h);
    const cols = ['#f5ebd6', '#ece0c7', '#e5d6b8', '#f0e4cc'];
    const bh = 64, bw = 128;
    for (let r = 0; r < h / bh; r++) {
      const off = (r % 2) * (bw / 2);
      for (let c = -1; c <= w / bw; c++) {
        g.fillStyle = cols[(r * 3 + c + 4) % cols.length];
        g.fillRect(c * bw + off + 3, r * bh + 3, bw - 6, bh - 6);
        g.strokeStyle = '#c5b293'; g.lineWidth = 3;
        g.strokeRect(c * bw + off + 2, r * bh + 2, bw - 4, bh - 4);
      }
    }
  });

  // 5. Detailed Brick & Tropical Stucco Wall Texture
  const wallTex = mkTex(256, 256, 3, 3, (g, w, h) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 16; r++) {
      const y = r * 16, off = (r % 2) * 16;
      for (let c = -1; c < 9; c++) {
        g.fillStyle = (r + c) % 3 === 0 ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.08)';
        g.fillRect(c * 32 + off + 1, y + 1, 30, 14);
      }
      g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(0, y, w, 1);
    }
  });

  // 6. Ceramic Scallop Roof Shingles
  const roofTex = mkTex(256, 256, 4, 4, (g, w, h) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) {
      const y = r * 32, off = (r % 2) * 16;
      for (let c = -1; c < 10; c++) {
        g.fillStyle = (r + c) % 2 === 0 ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.12)';
        g.beginPath(); g.arc(c * 32 + off + 16, y + 16, 15, 0, Math.PI); g.fill();
        g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 2; g.stroke();
      }
    }
  });

  // 7. Carved Gold-Trimmed Vault Masonry (Zone 4 Coin Vault)
  const vaultStoneTex = mkTex(256, 256, 4, 4, (g, w, h) => {
    g.fillStyle = '#d4c3a1'; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) {
      const y = r * 32, off = (r % 2) * 32;
      for (let c = -1; c < 5; c++) {
        g.fillStyle = (r + c) % 2 === 0 ? '#e3d5b7' : '#cbb791';
        g.fillRect(c * 64 + off + 2, y + 2, 60, 28);
        g.strokeStyle = '#927b55'; g.lineWidth = 2;
        g.strokeRect(c * 64 + off + 1, y + 1, 62, 30);
      }
    }
  });

  // 8. Weathered Market Stall Wood Grain
  const woodTex = mkTex(256, 256, 2, 2, (g, w, h) => {
    g.fillStyle = '#d49456'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 32; i++) {
      g.fillStyle = i % 2 === 0 ? 'rgba(110,55,15,0.14)' : 'rgba(255,230,190,0.12)';
      g.fillRect(0, i * 8, w, 4);
    }
  });

  // 9. Sunlit Lush Riverbank Grass
  const grassTex = mkTex(256, 256, 12, 12, (g, w, h) => {
    g.fillStyle = '#4ade80'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 220; i++) {
      const x = (i * 53) % w, y = (i * 97) % h;
      g.fillStyle = i % 3 === 0 ? '#22c55e' : (i % 3 === 1 ? '#86efac' : '#16a34a');
      g.fillRect(x, y, 4, 12);
    }
  });

  cached = {waterTex, dockPlankTex, marketTileTex, plazaStoneTex, wallTex, roofTex, vaultStoneTex, woodTex, grassTex};
  return cached;
}

const signCache = new Map<string, THREE.CanvasTexture>();
export function useSignTex(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  let t = signCache.get(key);
  if (!t) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d')!, w, h);
    t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    signCache.set(key, t);
  }
  return t;
}
