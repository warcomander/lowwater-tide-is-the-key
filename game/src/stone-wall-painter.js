// stone-wall-painter: coursed slate-teal blocks in brighter harbour
// light, wet sheen, salt tide-lines at every mark, stone floor.
import { PAL } from './palette-materials.js';
import { makeRng, speckle } from './seeded-random.js';
import { TIDE_Y } from './config-room.js';
export function paintStoneWall(ctx, S, t) {
  const g = ctx.createLinearGradient(0, 84, 0, 626);
  g.addColorStop(0, PAL.wallTop); g.addColorStop(0.55, PAL.wallMid); g.addColorStop(1, PAL.wallLow);
  ctx.fillStyle = g; ctx.fillRect(0, 84, 1280, 542);
  const rng = makeRng(1207);
  const rowH = 45;
  for (let row = 0; row < 12; row++) {
    const y = 84 + row * rowH;
    const offset = row % 2 ? -70 : 0;
    for (let x = offset; x < 1280; x += 140) {
      const tone = 0.9 + rng() * 0.32;
      ctx.fillStyle = `rgba(${72 * tone | 0},${112 * tone | 0},${124 * tone | 0},0.5)`;
      ctx.fillRect(x + 3, y + 3, 134, rowH - 6);
      ctx.fillStyle = 'rgba(255,255,255,0.09)';
      ctx.fillRect(x + 3, y + 3, 134, 5);
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.fillRect(x + 3, y + rowH - 9, 134, 6);
    }
  }
  ctx.strokeStyle = PAL.mortar; ctx.lineWidth = 3;
  for (let row = 0; row <= 12; row++) {
    ctx.beginPath(); ctx.moveTo(0, 84 + row * rowH); ctx.lineTo(1280, 84 + row * rowH); ctx.stroke();
  }
  speckle(ctx, rng, 0, 84, 1280, 542, 800, ['#b8d8ce', '#14303c', '#7fa89c'], 1.8);
  // Salt tide-lines: the wall remembers every height the water has reached.
  for (let mark = 1; mark <= 4; mark++) {
    const y = TIDE_Y[mark];
    ctx.strokeStyle = 'rgba(226,246,239,0.26)'; ctx.lineWidth = 2; ctx.setLineDash([14, 9]);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); ctx.setLineDash([]);
  }
  // Floor slabs with a wet mirror sheen.
  const fg = ctx.createLinearGradient(0, 588, 0, 626);
  fg.addColorStop(0, '#3a5f6a'); fg.addColorStop(1, '#18303c');
  ctx.fillStyle = fg; ctx.fillRect(0, 588, 1280, 38);
  ctx.strokeStyle = 'rgba(0,0,0,0.42)'; ctx.lineWidth = 2;
  for (let x = 0; x <= 1280; x += 160) { ctx.beginPath(); ctx.moveTo(x, 588); ctx.lineTo(x - 26, 626); ctx.stroke(); }
  ctx.fillStyle = 'rgba(210,240,232,0.16)'; ctx.fillRect(0, 588, 1280, 4);
}
