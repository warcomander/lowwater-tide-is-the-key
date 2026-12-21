// canvas-helpers: rounded panels, rivets, labels and glow rings shared
// by every painter so hotspots answer the eye the same way.
import { PAL } from './palette-materials.js';
export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export function panel(ctx, x, y, w, h, fill, stroke = 'rgba(242,205,126,0.5)', r = 10) {
  rr(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = stroke; ctx.lineWidth = 1.6; ctx.stroke();
}
export function label(ctx, text, x, y, size = 15, color = PAL.moon, align = 'center', weight = 700) {
  ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.font = `${weight} ${size}px Georgia, "Times New Roman", serif`;
  ctx.fillText(text, x, y);
}
export function rivet(ctx, x, y, r = 4) {
  const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, 0.5, x, y, r);
  g.addColorStop(0, '#d9e4e6'); g.addColorStop(1, '#33424c');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
export function glowRing(ctx, x, y, w, h, t, color = 'rgba(255,200,87,') {
  const pulse = 0.55 + 0.35 * Math.sin(t * 4);
  ctx.strokeStyle = color + pulse + ')'; ctx.lineWidth = 2.4;
  ctx.setLineDash([7, 5]); rr(ctx, x, y, w, h, 10); ctx.stroke(); ctx.setLineDash([]);
}
export function shadowEllipse(ctx, x, y, rx, ry, alpha = 0.35) {
  ctx.fillStyle = `rgba(0,0,0,${alpha})`;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
}
export function lampDot(ctx, x, y, r, on, color = PAL.green) {
  if (on) { ctx.fillStyle = color + '44'; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = on ? color : '#5a3a30';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.35, r * 0.32, 0, Math.PI * 2); ctx.fill();
}
