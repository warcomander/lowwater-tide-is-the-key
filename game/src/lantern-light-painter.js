// lantern-light-painter: the keeper's hanging lantern — warm pool of
// light against the moon shaft, flickering over chart and wheel.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
export function paintLantern(ctx, S, t) {
  const cx = GEO.lantern.x + GEO.lantern.w / 2, cy = GEO.lantern.y + 54;
  const flicker = 0.9 + Math.sin(t * 9) * 0.05 + Math.sin(t * 23) * 0.04;
  const glow = ctx.createRadialGradient(cx, cy, 6, cx, cy, 300 * flicker);
  glow.addColorStop(0, 'rgba(255,184,92,0.44)');
  glow.addColorStop(0.5, 'rgba(255,150,70,0.18)');
  glow.addColorStop(1, 'rgba(255,150,70,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, 300 * flicker, 0, Math.PI * 2); ctx.fill();
  // Small companion lantern hung by the chart — pure keeper clutter,
  // its amber pool warms the parchment clue.
  const sx = 398, sy = 148 + Math.sin(t * 1.7) * 2;
  const sglow = ctx.createRadialGradient(sx, sy, 4, sx, sy, 130);
  sglow.addColorStop(0, 'rgba(255,190,100,0.34)'); sglow.addColorStop(1, 'rgba(255,190,100,0)');
  ctx.fillStyle = sglow; ctx.beginPath(); ctx.arc(sx, sy, 130, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2e2418'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(sx, 100); ctx.lineTo(sx, sy - 20); ctx.stroke();
  ctx.fillStyle = '#3d2c16';
  ctx.beginPath(); ctx.moveTo(sx - 13, sy - 12); ctx.lineTo(sx + 13, sy - 12);
  ctx.lineTo(sx + 8, sy - 22); ctx.lineTo(sx - 8, sy - 22); ctx.closePath(); ctx.fill();
  const sglass = ctx.createRadialGradient(sx, sy, 1, sx, sy, 15);
  sglass.addColorStop(0, '#fff3d0'); sglass.addColorStop(0.6, PAL.lantern);
  sglass.addColorStop(1, 'rgba(200,110,40,0.3)');
  ctx.fillStyle = sglass;
  ctx.beginPath(); ctx.roundRect(sx - 11, sy - 12, 22, 30, 6); ctx.fill();
  ctx.strokeStyle = '#241708'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = '#fff8e2';
  ctx.beginPath(); ctx.ellipse(sx, sy + 2, 3.6, 7.5 * flicker, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3d2c16'; ctx.fillRect(sx - 12, sy + 18, 24, 6);
  ctx.strokeStyle = '#33454f'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(cx, 100); ctx.lineTo(cx, cy - 34); ctx.stroke();
  ctx.fillStyle = '#3d2c16';
  ctx.beginPath(); ctx.moveTo(cx - 20, cy - 22); ctx.lineTo(cx + 20, cy - 22); ctx.lineTo(cx + 12, cy - 36); ctx.lineTo(cx - 12, cy - 36); ctx.closePath(); ctx.fill();
  const glass = ctx.createRadialGradient(cx, cy, 2, cx, cy, 24);
  glass.addColorStop(0, '#fff3d0'); glass.addColorStop(0.5, PAL.lantern); glass.addColorStop(1, 'rgba(200,110,40,0.25)');
  ctx.fillStyle = glass;
  ctx.beginPath(); ctx.roundRect(cx - 17, cy - 22, 34, 46, 8); ctx.fill();
  ctx.strokeStyle = '#241708'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy - 22); ctx.lineTo(cx, cy + 24); ctx.stroke();
  ctx.fillStyle = '#fff8e2';
  ctx.beginPath(); ctx.ellipse(cx, cy + 2, 5.5, 11 * flicker, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3d2c16'; ctx.fillRect(cx - 19, cy + 24, 38, 8);
}
