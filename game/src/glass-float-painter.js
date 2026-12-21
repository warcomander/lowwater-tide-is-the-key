// glass-float-painter: the green glass fishing float in its high niche —
// reachable from the crate at Mark III, buoyant enough for the valve.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label } from './canvas-helpers.js';
export function drawGlassFloatBall(ctx, cx, cy, r, t) {
  const g = ctx.createRadialGradient(cx - r * 0.38, cy - r * 0.42, r * 0.12, cx, cy, r);
  g.addColorStop(0, '#c9f2dc'); g.addColorStop(0.35, '#4fb98a'); g.addColorStop(0.8, '#177a5c'); g.addColorStop(1, '#0a4a3a');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(10,60,46,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  // Rope net over the glass.
  ctx.strokeStyle = 'rgba(214,190,140,0.85)'; ctx.lineWidth = 2.2;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.98, Math.abs(i) === 2 ? r * 0.34 : r * 0.72, 0, 0, Math.PI * 2);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(i * 0.32); ctx.translate(-cx, -cy); ctx.stroke(); ctx.restore();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath(); ctx.ellipse(cx - r * 0.4, cy - r * 0.46, r * 0.2, r * 0.12, -0.6, 0, Math.PI * 2); ctx.fill();
  const tw = 0.5 + 0.5 * Math.sin(t * 2.6);
  ctx.fillStyle = `rgba(220,255,235,${0.3 + tw * 0.5})`;
  ctx.beginPath(); ctx.arc(cx + r * 0.34, cy - r * 0.3, 3.4, 0, Math.PI * 2); ctx.fill();
}
export function paintGlassFloatNiche(ctx, S, t) {
  const { x, y, w, h } = GEO.niche;
  ctx.fillStyle = '#10262f';
  ctx.beginPath();
  ctx.moveTo(x, y + h); ctx.lineTo(x, y + 34);
  ctx.arc(x + w / 2, y + 34, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3d626e'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = PAL.wood; ctx.fillRect(x - 6, y + h - 8, w + 12, 12);
  if (!S.have.glassFloat && !S.floatPlaced) {
    drawGlassFloatBall(ctx, x + w / 2, y + h - 44, 36, t);
    label(ctx, 'GLASS FLOAT', x + w / 2, y + h + 20, 14, PAL.amber);
    if (S.mark < 3) label(ctx, 'REACH AT MARK III', x + w / 2, y - 14, 12.5, 'rgba(255,200,87,0.85)');
  } else {
    label(ctx, 'NICHE EMPTY', x + w / 2, y + h - 34, 13, 'rgba(207,238,232,0.6)');
  }
}
