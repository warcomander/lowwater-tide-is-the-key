// pipe-run-painter: riveted sluice pipes feeding the wheel and valve —
// the plumbing that makes flooding one room believable.
import { PAL, brassGradient } from './palette-materials.js';
import { rivet } from './canvas-helpers.js';
function pipe(ctx, x1, y1, x2, y2, w) {
  const g = ctx.createLinearGradient(x1, y1 - w / 2, x1, y1 + w / 2);
  g.addColorStop(0, '#5d767f'); g.addColorStop(0.45, '#2e454f'); g.addColorStop(1, '#14252e');
  ctx.strokeStyle = g; ctx.lineWidth = w; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.strokeStyle = 'rgba(230,245,240,0.28)'; ctx.lineWidth = Math.max(2, w * 0.16);
  ctx.beginPath(); ctx.moveTo(x1, y1 - w * 0.26); ctx.lineTo(x2, y2 - w * 0.26); ctx.stroke();
}
function flange(ctx, x, y, r) {
  ctx.fillStyle = brassGradient(ctx, x, y, r);
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brassLow; ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    rivet(ctx, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, 3);
  }
}
export function paintPipeRun(ctx, S, t) {
  pipe(ctx, 0, 74, 1280, 74, 26);
  pipe(ctx, 566, 74, 566, 196, 30);          // down to the sluice wheel
  pipe(ctx, 994, 74, 994, 100, 22);          // down to the high valve
  pipe(ctx, 140, 74, 140, 318, 18);          // down behind the cabinet
  flange(ctx, 566, 122, 24);
  flange(ctx, 994, 84, 18);
  flange(ctx, 300, 74, 19);
  flange(ctx, 820, 74, 19);
  // Drips when the tide is moving.
  if (Math.abs(S.waterTargetY - S.waterY) > 2) {
    ctx.fillStyle = 'rgba(190,235,230,0.85)';
    for (let i = 0; i < 5; i++) {
      const dx = 540 + i * 14, dy = 150 + ((t * 260 + i * 47) % 120);
      ctx.beginPath(); ctx.ellipse(dx, dy, 2.4, 5, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
}
