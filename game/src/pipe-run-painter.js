// pipe-run-painter: riveted sluice pipes feeding wheel and valve —
// the plumbing that makes flooding one room believable.
import { PAL, brassGradient } from './palette-materials.js';
import { rivet } from './canvas-helpers.js';
function pipe(ctx, x1, y1, x2, y2, w) {
  const g = ctx.createLinearGradient(x1, y1 - w / 2, x1, y1 + w / 2);
  g.addColorStop(0, '#c48c5a'); g.addColorStop(0.45, '#7a4e2c'); g.addColorStop(1, '#3d2712');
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
  pipe(ctx, 0, 82, 1280, 82, 10);            // slim copper companion run
  pipe(ctx, 572, 100, 572, 168, 30);          // down to the sluice wheel
  pipe(ctx, 1018, 100, 1018, 124, 22);       // down to the high valve
  pipe(ctx, 132, 100, 132, 296, 18);         // down behind the cabinet
  flange(ctx, 572, 130, 24);
  flange(ctx, 1018, 106, 18);
  flange(ctx, 300, 100, 19);
  flange(ctx, 748, 100, 19);
  flange(ctx, 132, 100, 15);
  // Keeper clutter hung from the pipe: chain, hook and a rope coil.
  ctx.strokeStyle = 'rgba(220,200,170,0.85)'; ctx.lineWidth = 3; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(700, 112); ctx.lineTo(700, 168); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = PAL.brassHi; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(700, 180, 10, Math.PI * 0.15, Math.PI * 1.5); ctx.stroke();
  // Rope coil hung clear of the chart, over the window frame.
  ctx.strokeStyle = '#c9a86a'; ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.ellipse(24, 138 + i * 7, 15 - i * 2.5, 6.5, 0, 0, Math.PI * 2); ctx.stroke();
  }
  if (Math.abs(S.waterTargetY - S.waterY) > 2) {
    ctx.fillStyle = 'rgba(210,242,238,0.88)';
    for (let i = 0; i < 5; i++) {
      const dx = 546 + i * 14, dy = 168 + ((t * 260 + i * 47) % 110);
      ctx.beginPath(); ctx.ellipse(dx, dy, 2.4, 5, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
}
