// stone-wall-painter: coursed slate-teal blocks with wet sheen, salt tide
// lines at every mark, and a stone floor the water can claim.
import { PAL } from './palette-materials.js';
import { makeRng, speckle } from './seeded-random.js';
import { TIDE_Y, MARK_ROMAN } from './config-room.js';
export function paintStoneWall(ctx, S, t) {
  const g = ctx.createLinearGradient(0, 56, 0, 626);
  g.addColorStop(0, PAL.wallTop); g.addColorStop(0.55, PAL.wallMid); g.addColorStop(1, PAL.wallLow);
  ctx.fillStyle = g; ctx.fillRect(0, 56, 1280, 570);
  const rng = makeRng(1207);
  const rowH = 46;
  for (let row = 0; row < 13; row++) {
    const y = 56 + row * rowH;
    const offset = row % 2 ? -70 : 0;
    for (let x = offset; x < 1280; x += 140) {
      const tone = 0.88 + rng() * 0.3;
      ctx.fillStyle = `rgba(${52 * tone | 0},${86 * tone | 0},${96 * tone | 0},0.55)`;
      ctx.fillRect(x + 3, y + 3, 134, rowH - 6);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(x + 3, y + 3, 134, 5);
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(x + 3, y + rowH - 9, 134, 6);
    }
  }
  ctx.strokeStyle = PAL.mortar; ctx.lineWidth = 3;
  for (let row = 0; row <= 13; row++) {
    ctx.beginPath(); ctx.moveTo(0, 56 + row * rowH); ctx.lineTo(1280, 56 + row * rowH); ctx.stroke();
  }
  speckle(ctx, rng, 0, 56, 1280, 570, 900, ['#9fc4bd', '#0c2029', '#5d857c'], 1.8);
  // Salt tide-lines: the wall remembers every height the water has reached.
  for (let mark = 1; mark <= 4; mark++) {
    const y = TIDE_Y[mark];
    ctx.strokeStyle = 'rgba(207,238,232,0.20)'; ctx.lineWidth = 2; ctx.setLineDash([14, 9]);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(207,238,232,0.0)';
  }
  // Floor slabs with a wet mirror sheen.
  const fg = ctx.createLinearGradient(0, 588, 0, 626);
  fg.addColorStop(0, '#2c4b55'); fg.addColorStop(1, '#10242e');
  ctx.fillStyle = fg; ctx.fillRect(0, 588, 1280, 38);
  ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 2;
  for (let x = 0; x <= 1280; x += 160) { ctx.beginPath(); ctx.moveTo(x, 588); ctx.lineTo(x - 26, 626); ctx.stroke(); }
  ctx.fillStyle = 'rgba(190,230,224,0.10)'; ctx.fillRect(0, 588, 1280, 4);
}
