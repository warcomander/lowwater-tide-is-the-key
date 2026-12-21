// floor-grate-painter: the dry-floor grate where the brass key glints at
// Mark I — the first thing the room teaches you to look for.
import { PAL, brassGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label } from './canvas-helpers.js';
export function drawBrassKey(ctx, cx, cy, s, angle = -0.5) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(angle); ctx.scale(s, s);
  ctx.strokeStyle = PAL.brassHi; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-16, 0, 10, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(26, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(18, 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(26, 13); ctx.stroke();
  ctx.restore();
}
export function paintFloorGrate(ctx, S, t) {
  const { x, y, w, h } = GEO.grate;
  ctx.fillStyle = '#0a1a22'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
  ctx.strokeStyle = '#3d525c'; ctx.lineWidth = 4; ctx.stroke();
  if (S.grateOpen) {
    ctx.save(); ctx.translate(x + 8, y + h - 6); ctx.rotate(-0.62);
    ctx.fillStyle = 'rgba(70,96,106,0.9)'; ctx.fillRect(0, -h + 12, w - 16, h - 12);
    ctx.restore();
  }
  for (let i = 0; i < 7; i++) {
    const bx = x + 14 + i * ((w - 28) / 6);
    const g = ctx.createLinearGradient(bx, y, bx + 8, y);
    g.addColorStop(0, '#5d767f'); g.addColorStop(0.5, '#2b3942'); g.addColorStop(1, '#16242c');
    ctx.fillStyle = g; ctx.fillRect(bx, y + 6, 8, h - 12);
  }
  if (!S.have.brassKey && S.mark === 1) {
    drawBrassKey(ctx, x + w / 2, y + h / 2, 1.15, -0.45 + Math.sin(t * 2) * 0.05);
    const glint = 0.5 + 0.5 * Math.sin(t * 3.4);
    ctx.fillStyle = `rgba(255,240,190,${0.4 + glint * 0.55})`;
    ctx.beginPath(); ctx.arc(x + w / 2 - 26, y + h / 2 - 12, 5, 0, Math.PI * 2); ctx.fill();
    label(ctx, 'SOMETHING GLINTS', x + w / 2, y - 16, 14, PAL.amber);
  } else if (S.have.brassKey) {
    label(ctx, 'GRATE — KEY TAKEN', x + w / 2, y - 16, 12.5, 'rgba(207,238,232,0.65)');
  }
}
