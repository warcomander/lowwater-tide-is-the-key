// lantern-light-painter: the keeper's hanging lantern — warm pool of
// light against the moon shaft, flickering over chart and wheel.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
export function paintLantern(ctx, S, t) {
  const cx = GEO.lantern.x + GEO.lantern.w / 2, cy = GEO.lantern.y + 54;
  const flicker = 0.9 + Math.sin(t * 9) * 0.05 + Math.sin(t * 23) * 0.04;
  const glow = ctx.createRadialGradient(cx, cy, 6, cx, cy, 215 * flicker);
  glow.addColorStop(0, 'rgba(255,184,92,0.36)');
  glow.addColorStop(0.5, 'rgba(255,150,70,0.14)');
  glow.addColorStop(1, 'rgba(255,150,70,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, 215 * flicker, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#33454f'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(cx, 100); ctx.lineTo(cx, cy - 34); ctx.stroke();
  ctx.fillStyle = '#2c4b57';
  ctx.beginPath(); ctx.moveTo(cx - 20, cy - 22); ctx.lineTo(cx + 20, cy - 22); ctx.lineTo(cx + 12, cy - 36); ctx.lineTo(cx - 12, cy - 36); ctx.closePath(); ctx.fill();
  const glass = ctx.createRadialGradient(cx, cy, 2, cx, cy, 24);
  glass.addColorStop(0, '#fff3d0'); glass.addColorStop(0.5, PAL.lantern); glass.addColorStop(1, 'rgba(200,110,40,0.25)');
  ctx.fillStyle = glass;
  ctx.beginPath(); ctx.roundRect(cx - 17, cy - 22, 34, 46, 8); ctx.fill();
  ctx.strokeStyle = '#1a3946'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy - 22); ctx.lineTo(cx, cy + 24); ctx.stroke();
  ctx.fillStyle = '#fff8e2';
  ctx.beginPath(); ctx.ellipse(cx, cy + 2, 5.5, 11 * flicker, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c4b57'; ctx.fillRect(cx - 19, cy + 24, 38, 8);
}
