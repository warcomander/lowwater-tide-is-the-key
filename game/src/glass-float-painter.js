// glass-float-painter: the green glass fishing float in its high niche
// — reachable from the crate at Mark III, buoyant enough, once chained,
// for the valve. Labels obey the ghost rule under the tide.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, aboveWater, statePill } from './canvas-helpers.js';
export function drawGlassFloatBall(ctx, cx, cy, r, t) {
  const g = ctx.createRadialGradient(cx - r * 0.38, cy - r * 0.42, r * 0.12, cx, cy, r);
  g.addColorStop(0, '#d8f7e4'); g.addColorStop(0.35, '#5cc794'); g.addColorStop(0.8, '#1c8a66'); g.addColorStop(1, '#0c5442');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(10,60,46,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(226,204,156,0.9)'; ctx.lineWidth = 2.2;
  for (let i = -2; i <= 2; i++) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(i * 0.32); ctx.translate(-cx, -cy);
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.98, Math.abs(i) === 2 ? r * 0.34 : r * 0.72, 0, 0, Math.PI * 2);
    ctx.stroke(); ctx.restore();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath(); ctx.ellipse(cx - r * 0.4, cy - r * 0.46, r * 0.2, r * 0.12, -0.6, 0, Math.PI * 2); ctx.fill();
  const tw = 0.5 + 0.5 * Math.sin(t * 2.6);
  ctx.fillStyle = `rgba(230,255,240,${0.3 + tw * 0.5})`;
  ctx.beginPath(); ctx.arc(cx + r * 0.34, cy - r * 0.3, 3.4, 0, Math.PI * 2); ctx.fill();
}
export function paintGlassFloatNiche(ctx, S, t) {
  const { x, y, w, h } = GEO.niche;
  ctx.fillStyle = '#16303c';
  ctx.beginPath();
  ctx.moveTo(x, y + h); ctx.lineTo(x, y + 36);
  ctx.arc(x + w / 2, y + 36, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#52828f'; ctx.lineWidth = 4; ctx.stroke();
  const glow = ctx.createRadialGradient(x + w / 2, y + h - 44, 6, x + w / 2, y + h - 44, 74);
  glow.addColorStop(0, 'rgba(120,240,190,0.3)'); glow.addColorStop(1, 'rgba(120,240,190,0)');
  ctx.fillStyle = glow; ctx.fillRect(x - 16, y, w + 32, h + 20);
  ctx.fillStyle = PAL.wood; ctx.fillRect(x - 6, y + h - 8, w + 12, 12);
  ctx.fillStyle = PAL.woodHi; ctx.fillRect(x - 6, y + h - 8, w + 12, 3.5);
  if (!S.have.glassFloat && !S.floatPlaced && !S.found.glassFloat) {
    drawGlassFloatBall(ctx, x + w / 2, y + h - 46, 38, t);
    if (aboveWater(S, y + h + 20)) label(ctx, 'GLASS FLOAT', x + w / 2, y + h + 21, 14.5, PAL.amber);
    if (S.mark < 3) statePill(ctx, 'REACH AT MARK III', x + w / 2, y + h + 44, 12, PAL.amber, 'rgba(26,16,4,0.88)');
  } else if (aboveWater(S, y + h - 34)) {
    label(ctx, 'NICHE EMPTY', x + w / 2, y + h - 34, 13, 'rgba(226,246,239,0.65)');
  }
}
