// canvas-helpers: rounded panels, rivets, labels, state pills and glow
// rings shared by every painter. aboveWater() is the ghost-label rule:
// no text is ever painted under the tide — submerged things show as
// shapes through clear water, never as unreadable drowned labels.
import { PAL } from './palette-materials.js';
export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export function panel(ctx, x, y, w, h, fill, stroke = 'rgba(247,220,154,0.55)', r = 10) {
  rr(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = stroke; ctx.lineWidth = 1.6; ctx.stroke();
}
export function label(ctx, text, x, y, size = 15, color = PAL.moon, align = 'center', weight = 700) {
  ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.font = `${weight} ${size}px Georgia, "Times New Roman", serif`;
  ctx.fillText(text, x, y);
}
export function aboveWater(S, y) { return y < S.waterY - 4; }
export function statePill(ctx, text, cx, cy, size, fg, bg) {
  ctx.font = `700 ${size}px Georgia, serif`;
  const w = ctx.measureText(text).width + 22;
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - size * 0.85, w, size * 1.7, size * 0.85); ctx.fill();
  ctx.strokeStyle = fg; ctx.lineWidth = 1.6; ctx.stroke();
  label(ctx, text, cx, cy + 1, size, fg);
  return w;
}
export function rivet(ctx, x, y, r = 4) {
  const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, 0.5, x, y, r);
  g.addColorStop(0, '#e6eff1'); g.addColorStop(1, '#3a4c56');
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
  ctx.fillStyle = on ? color : '#6a4234';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.35, r * 0.32, 0, Math.PI * 2); ctx.fill();
}
