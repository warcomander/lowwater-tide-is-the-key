// high-valve-painter: Lock III — the caged high valve that only a
// chained glass float, risen on Mark IV water, can press open. The
// cage glows green once the float is home; no LOCK lettering here.
import { PAL, brassGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { lampDot, aboveWater } from './canvas-helpers.js';
import { drawGlassFloatBall } from './glass-float-painter.js';
export function paintHighValve(ctx, S, t) {
  const { x, y, w, h } = GEO.valve;
  const cx = x + w / 2;
  if (S.floatPlaced) {
    const glow = ctx.createRadialGradient(cx, y + 126, 8, cx, y + 126, 96);
    glow.addColorStop(0, 'rgba(111,227,154,0.42)'); glow.addColorStop(1, 'rgba(111,227,154,0)');
    ctx.fillStyle = glow; ctx.fillRect(x - 30, y + 30, w + 60, h + 40);
  }
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 7.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, y + 36, 24, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 5.5;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    ctx.beginPath(); ctx.moveTo(cx, y + 36);
    ctx.lineTo(cx + Math.cos(a) * 24, y + 36 + Math.sin(a) * 24); ctx.stroke();
  }
  ctx.fillStyle = brassGradient(ctx, cx, y + 36, 12);
  ctx.beginPath(); ctx.arc(cx, y + 36, 10.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brassLow; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#42565f'; ctx.fillRect(cx - 7, y + 60, 14, 30);
  const cageY = y + 90, cageH = 76;
  ctx.strokeStyle = S.floatPlaced ? PAL.green : 'rgba(226,204,156,0.97)'; ctx.lineWidth = 3.2;
  ctx.strokeRect(x + 5, cageY, w - 10, cageH);
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(x + 5 + i * ((w - 10) / 4), cageY);
    ctx.lineTo(x + 5 + i * ((w - 10) / 4), cageY + cageH); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(x + 5, cageY + cageH / 2); ctx.lineTo(x + w - 5, cageY + cageH / 2); ctx.stroke();
  if (S.floatPlaced) {
    const bob = Math.sin(t * 1.8) * 3;
    drawGlassFloatBall(ctx, cx, cageY + cageH / 2 + bob, 31, t);
    // Chain from float to cage top.
    ctx.strokeStyle = 'rgba(212,222,226,0.9)'; ctx.lineWidth = 3; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(cx, cageY + cageH / 2 - 28 + bob); ctx.lineTo(cx, cageY - 4); ctx.stroke();
    ctx.setLineDash([]);
  } else {
    // Empty cage: a dashed float silhouette says what belongs here.
    ctx.strokeStyle = 'rgba(255,200,87,0.55)'; ctx.lineWidth = 2.4; ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.arc(cx, cageY + cageH / 2, 27, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(212,222,226,0.7)'; ctx.lineWidth = 2.6; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(cx, cageY + cageH / 2 - 27); ctx.lineTo(cx, cageY - 4); ctx.stroke();
    ctx.setLineDash([]);
  }
  if (aboveWater(S, y + h + 16)) lampDot(ctx, cx, y + h + 15, 7.5, S.locks[2]);
}
