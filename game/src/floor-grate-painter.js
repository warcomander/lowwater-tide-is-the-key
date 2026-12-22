// floor-grate-painter: the dry-floor grate where the brass key glints
// at Mark I — the first thing the room teaches you to look for.
// Lettering only while dry; under the tide it is pure shape.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { glowRing } from './canvas-helpers.js';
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
  ctx.fillStyle = '#1d1409'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
  ctx.strokeStyle = '#8a5f22'; ctx.lineWidth = 4; ctx.stroke();
  if (S.grateOpen) {
    // The opened lid leans back: warm iron frame with its own bars,
    // never a blank slab.
    ctx.save(); ctx.translate(x + 8, y + h - 6); ctx.rotate(-0.62);
    ctx.fillStyle = 'rgba(52,40,26,0.95)'; ctx.fillRect(0, -h + 12, w - 16, h - 12);
    ctx.strokeStyle = '#8a5f22'; ctx.lineWidth = 3.4;
    ctx.strokeRect(0, -h + 12, w - 16, h - 12);
    for (let i = 0; i < 7; i++) {
      const bx = 10 + i * ((w - 36) / 6);
      ctx.fillStyle = '#7a6a4e'; ctx.fillRect(bx, -h + 16, 7, h - 20);
      ctx.fillStyle = 'rgba(255,230,190,0.35)'; ctx.fillRect(bx, -h + 16, 2.4, h - 20);
    }
    ctx.restore();
  }
  for (let i = 0; i < 7; i++) {
    const bx = x + 14 + i * ((w - 28) / 6);
    const g = ctx.createLinearGradient(bx, y, bx + 8, y);
    g.addColorStop(0, '#a89a80'); g.addColorStop(0.5, '#5d5340'); g.addColorStop(1, '#2e281c');
    ctx.fillStyle = g; ctx.fillRect(bx, y + 6, 8, h - 12);
  }
  if (!S.have.brassKey && S.mark === 1) {
    drawBrassKey(ctx, x + w / 2, y + h / 2, 1.2, -0.45 + Math.sin(t * 2) * 0.05);
    const glint = 0.5 + 0.5 * Math.sin(t * 3.4);
    ctx.fillStyle = `rgba(255,240,190,${0.4 + glint * 0.55})`;
    ctx.beginPath(); ctx.arc(x + w / 2 - 27, y + h / 2 - 13, 5.2, 0, Math.PI * 2); ctx.fill();
    glowRing(ctx, x + w / 2 - 34, y + 8, 68, h - 16, t);
  }
}
