// tool-cabinet-painter: Lock I — the padlocked tool cabinet that yields
// oil can, crank handle and logbook once the grate key turns.
import { PAL, brassGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, rivet, shadowEllipse } from './canvas-helpers.js';
import { makeRng, speckle } from './seeded-random.js';
export function paintToolCabinet(ctx, S, t) {
  const { x, y, w, h } = GEO.cabinet;
  shadowEllipse(ctx, x + w / 2, 622, w * 0.62, 14, 0.4);
  const body = ctx.createLinearGradient(x, y, x + w, y);
  body.addColorStop(0, '#31525c'); body.addColorStop(0.5, '#1f3f49'); body.addColorStop(1, '#122830');
  ctx.fillStyle = body; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#0b1c24'; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#3d626e'; ctx.fillRect(x - 6, y - 12, w + 12, 16);
  const rng = makeRng(55);
  speckle(ctx, rng, x, y, w, h, 130, ['#7fa8a0', '#0c2029', '#a66a35'], 1.7);
  if (S.cabinetOpen) {
    // Open doors swung wide, shelves bare but for labelled hooks.
    ctx.fillStyle = '#0d2029'; ctx.fillRect(x + 12, y + 16, w - 24, h - 40);
    for (let i = 0; i < 3; i++) {
      const sy = y + 78 + i * 66;
      ctx.fillStyle = PAL.wood; ctx.fillRect(x + 16, sy, w - 32, 8);
      label(ctx, ['OIL', 'CRANK', 'LOGBOOK'][i], x + w / 2, sy - 16, 14, 'rgba(230,211,163,0.75)');
    }
    ctx.fillStyle = '#274b57';
    ctx.beginPath(); ctx.moveTo(x, y + 8); ctx.lineTo(x - 34, y + 34); ctx.lineTo(x - 34, y + h - 26); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + w, y + 8); ctx.lineTo(x + w + 34, y + 34); ctx.lineTo(x + w + 34, y + h - 26); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  } else {
    ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 3;
    ctx.strokeRect(x + 14, y + 18, w - 28, h - 52);
    ctx.beginPath(); ctx.moveTo(x + w / 2, y + 18); ctx.lineTo(x + w / 2, y + h - 34); ctx.stroke();
    // Vent slats and a stencilled label.
    for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x + 30, y + 36 + i * 13, w - 60, 6); }
    label(ctx, 'TOOLS', x + w / 2, y + 122, 21, 'rgba(230,211,163,0.9)');
    label(ctx, 'KEEP DRY — MARK I', x + w / 2, y + 146, 12.5, 'rgba(230,211,163,0.65)');
  }
  for (const [rx, ry] of [[x + 10, y + 10], [x + w - 10, y + 10], [x + 10, y + h - 10], [x + w - 10, y + h - 10]]) rivet(ctx, rx, ry, 4);
  paintPadlock(ctx, S, t);
  label(ctx, S.locks[0] ? 'LOCK I · OPEN' : 'LOCK I', x + w / 2, y + h + 20, 15, S.locks[0] ? PAL.green : PAL.amber);
}
export function paintPadlock(ctx, S, t) {
  const { x, y, w, h } = GEO.padlock;
  const cx = x + w / 2, cy = y + h / 2 + 8;
  ctx.strokeStyle = S.locks[0] ? '#8fa5ad' : '#c8d4d8'; ctx.lineWidth = 7;
  ctx.beginPath();
  if (S.locks[0]) ctx.arc(cx + 12, cy - 16, 15, Math.PI * 0.9, Math.PI * 2.15);
  else ctx.arc(cx, cy - 14, 15, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = brassGradient(ctx, cx, cy, 30);
  ctx.beginPath(); ctx.roundRect(cx - 24, cy - 16, 48, 44, 8); ctx.fill();
  ctx.strokeStyle = PAL.brassLow; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = '#2a1d08';
  ctx.beginPath(); ctx.arc(cx, cy + 2, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(cx - 2.6, cy + 2, 5.2, 13);
  if (!S.locks[0]) {
    const glint = 0.5 + 0.5 * Math.sin(t * 3);
    ctx.fillStyle = `rgba(255,240,190,${0.35 + glint * 0.5})`;
    ctx.beginPath(); ctx.arc(cx - 13, cy - 8, 4.5, 0, Math.PI * 2); ctx.fill();
  }
}
