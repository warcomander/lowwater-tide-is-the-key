// floor-grate-painter: the dry-floor grate where the brass key glints
// at Mark I — the first thing the room teaches you to look for.
// Lettering only while dry; under the tide it is pure shape.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, aboveWater, statePill } from './canvas-helpers.js';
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
  ctx.fillStyle = '#0e2833'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
  ctx.strokeStyle = '#52828f'; ctx.lineWidth = 4; ctx.stroke();
  if (S.grateOpen) {
    ctx.save(); ctx.translate(x + 8, y + h - 6); ctx.rotate(-0.62);
    ctx.fillStyle = 'rgba(96,128,140,0.92)'; ctx.fillRect(0, -h + 12, w - 16, h - 12);
    ctx.restore();
  }
  for (let i = 0; i < 7; i++) {
    const bx = x + 14 + i * ((w - 28) / 6);
    const g = ctx.createLinearGradient(bx, y, bx + 8, y);
    g.addColorStop(0, '#7d99a4'); g.addColorStop(0.5, '#3a4c56'); g.addColorStop(1, '#1d2e38');
    ctx.fillStyle = g; ctx.fillRect(bx, y + 6, 8, h - 12);
  }
  if (!S.found.brassKey && S.mark === 1) {
    drawBrassKey(ctx, x + w / 2, y + h / 2, 1.2, -0.45 + Math.sin(t * 2) * 0.05);
    const glint = 0.5 + 0.5 * Math.sin(t * 3.4);
    ctx.fillStyle = `rgba(255,240,190,${0.4 + glint * 0.55})`;
    ctx.beginPath(); ctx.arc(x + w / 2 - 27, y + h / 2 - 13, 5.2, 0, Math.PI * 2); ctx.fill();
    statePill(ctx, S.grateOpen ? 'BRASS KEY — TAKE IT' : 'SOMETHING GLINTS',
      x + w / 2, y - 17, 12.5, PAL.amber, 'rgba(26,16,4,0.9)');
  } else if (S.found.brassKey && aboveWater(S, y - 17)) {
    statePill(ctx, 'GRATE — KEY TAKEN ✓', x + w / 2, y - 17, 11.5,
      'rgba(160,230,190,0.9)', 'rgba(8,30,24,0.88)');
  }
}
