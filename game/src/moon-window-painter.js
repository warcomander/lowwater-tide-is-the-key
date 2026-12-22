// moon-window-painter: arched harbour window, moon, sea glitter and a
// shaft of cold light that explains the palette at a glance.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { makeRng } from './seeded-random.js';
export function paintMoonWindow(ctx, S, t) {
  const { x, y, w, h } = GEO.window;
  const shaft = ctx.createLinearGradient(x + w, y, x + w + 340, y + h + 190);
  shaft.addColorStop(0, 'rgba(222,240,230,0.09)'); shaft.addColorStop(1, 'rgba(222,240,230,0)');
  ctx.fillStyle = shaft;
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 30); ctx.lineTo(x + w - 8, y + 30);
  ctx.lineTo(x + w + 330, y + h + 200); ctx.lineTo(x + 150, y + h + 200);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3d2c16';
  ctx.beginPath();
  ctx.moveTo(x - 8, y + h); ctx.lineTo(x - 8, y + 58);
  ctx.arc(x + w / 2, y + 58, w / 2 + 8, Math.PI, 0);
  ctx.lineTo(x + w + 8, y + h); ctx.closePath(); ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h); ctx.lineTo(x, y + 58);
  ctx.arc(x + w / 2, y + 58, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.clip();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, S.doorOpen ? '#f7c98a' : '#1a3c56');
  sky.addColorStop(0.6, S.doorOpen ? '#e8906a' : '#26546e');
  sky.addColorStop(1, S.doorOpen ? '#8fc4ba' : '#35707e');
  ctx.fillStyle = sky; ctx.fillRect(x, y - 20, w, h + 20);
  const rng = makeRng(77);
  ctx.fillStyle = '#eaf4ec';
  for (let i = 0; i < 46; i++) {
    ctx.globalAlpha = 0.35 + rng() * 0.65;
    ctx.fillRect(x + rng() * w, y + rng() * h * 0.55, 2, 2);
  }
  ctx.globalAlpha = 1;
  const mx = x + w * 0.68, my = y + 56;
  const halo = ctx.createRadialGradient(mx, my, 4, mx, my, 58);
  halo.addColorStop(0, S.doorOpen ? 'rgba(255,214,150,0.88)' : 'rgba(238,244,230,0.85)');
  halo.addColorStop(1, 'rgba(238,244,230,0)');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(mx, my, 58, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = S.doorOpen ? '#ffd9a0' : PAL.moon;
  ctx.beginPath(); ctx.arc(mx, my, 21, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(160,175,165,0.5)';
  ctx.beginPath(); ctx.arc(mx - 7, my - 4, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(mx + 6, my + 8, 3.4, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 26; i++) {
    const gy = y + h - 34 + rng() * 30;
    ctx.strokeStyle = `rgba(230,248,244,${0.3 + rng() * 0.5})`; ctx.lineWidth = 2;
    const gx = x + 8 + rng() * (w - 40);
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 12 + rng() * 22, gy); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = '#10262f'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(x + w / 2, y - 8); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y + 100); ctx.lineTo(x + w, y + 100); ctx.stroke();
  ctx.fillStyle = '#54381c'; ctx.fillRect(x - 14, y + h, w + 28, 12);
  ctx.fillStyle = PAL.woodHi; ctx.fillRect(x - 14, y + h, w + 28, 3);
  // Keeper bottles silhouetted on the sill against the moonlight.
  for (const [bx, bh, col] of [[x + 16, 30, '#2e6c5a'], [x + 34, 22, '#8a5a30'], [x + w - 26, 26, '#5d7a4a']]) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(bx - 6, y + h); ctx.lineTo(bx - 6, y + h - bh + 8);
    ctx.lineTo(bx - 2.5, y + h - bh); ctx.lineTo(bx + 2.5, y + h - bh);
    ctx.lineTo(bx + 6, y + h - bh + 8); ctx.lineTo(bx + 6, y + h);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,240,200,0.4)'; ctx.fillRect(bx - 4, y + h - bh + 10, 2.6, bh - 14);
  }
}
