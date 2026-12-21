// moon-window-painter: arched harbour window, moon, sea glitter and a
// shaft of cold light that explains the palette at a glance.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { makeRng } from './seeded-random.js';
export function paintMoonWindow(ctx, S, t) {
  const { x, y, w, h } = GEO.window;
  // Light shaft into the room.
  const shaft = ctx.createLinearGradient(x + w, y, x + w + 340, y + h + 190);
  shaft.addColorStop(0, 'rgba(210,232,220,0.20)'); shaft.addColorStop(1, 'rgba(210,232,220,0)');
  ctx.fillStyle = shaft;
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 30); ctx.lineTo(x + w - 8, y + 30);
  ctx.lineTo(x + w + 330, y + h + 200); ctx.lineTo(x + 150, y + h + 200);
  ctx.closePath(); ctx.fill();
  // Arch frame.
  ctx.fillStyle = '#16262e';
  ctx.beginPath();
  ctx.moveTo(x - 8, y + h); ctx.lineTo(x - 8, y + 62);
  ctx.arc(x + w / 2, y + 62, w / 2 + 8, Math.PI, 0);
  ctx.lineTo(x + w + 8, y + h); ctx.closePath(); ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h); ctx.lineTo(x, y + 62);
  ctx.arc(x + w / 2, y + 62, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.clip();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, S.doorOpen ? '#f7c98a' : '#132c42');
  sky.addColorStop(0.6, S.doorOpen ? '#e8906a' : '#1d4258');
  sky.addColorStop(1, S.doorOpen ? '#7fb5ad' : '#2a5a68');
  ctx.fillStyle = sky; ctx.fillRect(x, y - 20, w, h + 20);
  const rng = makeRng(77);
  ctx.fillStyle = '#eaf4ec';
  for (let i = 0; i < 46; i++) {
    ctx.globalAlpha = 0.35 + rng() * 0.65;
    ctx.fillRect(x + rng() * w, y + rng() * h * 0.55, 2, 2);
  }
  ctx.globalAlpha = 1;
  // Moon with halo (sun at dawn).
  const mx = x + w * 0.68, my = y + 58;
  const halo = ctx.createRadialGradient(mx, my, 4, mx, my, 58);
  halo.addColorStop(0, S.doorOpen ? 'rgba(255,214,150,0.85)' : 'rgba(232,240,226,0.8)');
  halo.addColorStop(1, 'rgba(232,240,226,0)');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(mx, my, 58, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = S.doorOpen ? '#ffd9a0' : PAL.moon;
  ctx.beginPath(); ctx.arc(mx, my, 21, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(160,175,165,0.5)';
  ctx.beginPath(); ctx.arc(mx - 7, my - 4, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(mx + 6, my + 8, 3.4, 0, Math.PI * 2); ctx.fill();
  // Sea glitter at the sill.
  for (let i = 0; i < 26; i++) {
    const gy = y + h - 34 + rng() * 30;
    ctx.strokeStyle = `rgba(220,242,238,${0.25 + rng() * 0.5})`; ctx.lineWidth = 2;
    const gx = x + 8 + rng() * (w - 40);
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 12 + rng() * 22, gy); ctx.stroke();
  }
  ctx.restore();
  // Mullions.
  ctx.strokeStyle = '#0e1d25'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(x + w / 2, y - 8); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y + 104); ctx.lineTo(x + w, y + 104); ctx.stroke();
  ctx.fillStyle = '#22363f'; ctx.fillRect(x - 14, y + h, w + 28, 12);
}
