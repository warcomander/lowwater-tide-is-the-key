// pipe-run-painter: riveted sluice pipes feeding wheel and valve —
// the plumbing that makes flooding one room believable.
import { PAL, brassGradient } from './palette-materials.js';
import { rivet } from './canvas-helpers.js';
function pipe(ctx, x1, y1, x2, y2, w) {
  const g = ctx.createLinearGradient(x1, y1 - w / 2, x1, y1 + w / 2);
  g.addColorStop(0, '#7d99a4'); g.addColorStop(0.45, '#3a5a66'); g.addColorStop(1, '#1a3946');
  ctx.strokeStyle = g; ctx.lineWidth = w; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.strokeStyle = 'rgba(236,248,244,0.32)'; ctx.lineWidth = Math.max(2, w * 0.16);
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
  pipe(ctx, 0, 100, 1280, 100, 24);
  pipe(ctx, 572, 100, 572, 168, 30);          // down to the sluice wheel
  pipe(ctx, 1018, 100, 1018, 124, 22);       // down to the high valve
  pipe(ctx, 132, 100, 132, 296, 18);         // down behind the cabinet
  flange(ctx, 572, 130, 24);
  flange(ctx, 1018, 106, 18);
  flange(ctx, 300, 100, 19);
  flange(ctx, 748, 100, 19);
  if (Math.abs(S.waterTargetY - S.waterY) > 2) {
    ctx.fillStyle = 'rgba(210,242,238,0.88)';
    for (let i = 0; i < 5; i++) {
      const dx = 546 + i * 14, dy = 168 + ((t * 260 + i * 47) % 110);
      ctx.beginPath(); ctx.ellipse(dx, dy, 2.4, 5, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
}
