// high-valve-painter: Lock III — the caged high valve that only a glass
// float, risen on Mark IV water, can press open.
import { PAL, brassGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, lampDot } from './canvas-helpers.js';
import { drawGlassFloatBall } from './glass-float-painter.js';
export function paintHighValve(ctx, S, t) {
  const { x, y, w, h } = GEO.valve;
  const cx = x + w / 2;
  // Valve body and stem.
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, y + 34, 23, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 5.5;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    ctx.beginPath(); ctx.moveTo(cx, y + 34);
    ctx.lineTo(cx + Math.cos(a) * 23, y + 34 + Math.sin(a) * 23); ctx.stroke();
  }
  ctx.fillStyle = brassGradient(ctx, cx, y + 34, 12);
  ctx.beginPath(); ctx.arc(cx, y + 34, 10, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brassLow; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#39474f'; ctx.fillRect(cx - 7, y + 58, 14, 34);
  // Cage the float must rise into.
  const cageY = y + 92, cageH = 72;
  ctx.strokeStyle = 'rgba(190,170,120,0.95)'; ctx.lineWidth = 3;
  ctx.strokeRect(x + 6, cageY, w - 12, cageH);
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(x + 6 + i * ((w - 12) / 4), cageY);
    ctx.lineTo(x + 6 + i * ((w - 12) / 4), cageY + cageH); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(x + 6, cageY + cageH / 2); ctx.lineTo(x + w - 6, cageY + cageH / 2); ctx.stroke();
  if (S.floatPlaced) {
    const bob = Math.sin(t * 1.8) * 3;
    drawGlassFloatBall(ctx, cx, cageY + cageH / 2 + bob, 30, t);
  } else {
    label(ctx, 'FLOAT', cx, cageY + cageH / 2 - 12, 13, 'rgba(255,200,87,0.9)');
    label(ctx, 'HERE ↑', cx, cageY + cageH / 2 + 12, 13, 'rgba(255,200,87,0.9)');
  }
  lampDot(ctx, cx, y + h + 16, 7, S.locks[2]);
  label(ctx, S.locks[2] ? 'LOCK III ✓' : 'LOCK III', cx, y + h + 36, 15, S.locks[2] ? PAL.green : PAL.amber);
}
