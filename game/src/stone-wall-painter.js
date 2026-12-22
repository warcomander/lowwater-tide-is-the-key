// stone-wall-painter: coursed vintage blocks — warm brown stone shot
// through with deep teal, lantern-lit sheen, salt tide-lines at every
// mark, worn stone floor.
import { PAL } from './palette-materials.js';
import { makeRng, speckle } from './seeded-random.js';
import { TIDE_Y } from './config-room.js';
export function paintStoneWall(ctx, S, t) {
  const g = ctx.createLinearGradient(0, 72, 0, 626);
  g.addColorStop(0, PAL.wallTop); g.addColorStop(0.55, PAL.wallMid); g.addColorStop(1, PAL.wallLow);
  ctx.fillStyle = g; ctx.fillRect(0, 72, 1280, 554);
  const rng = makeRng(1207);
  const rowH = 45;
  for (let row = 0; row < 12; row++) {
    const y = 72 + row * rowH;
    const offset = row % 2 ? -70 : 0;
    for (let x = offset; x < 1280; x += 140) {
      const tone = 0.88 + rng() * 0.34;
      // Alternate warm brown and deep teal blocks, vintage harbour wall.
      ctx.fillStyle = rng() < 0.55
        ? `rgba(${118 * tone | 0},${92 * tone | 0},${58 * tone | 0},0.52)`
        : `rgba(${52 * tone | 0},${96 * tone | 0},${92 * tone | 0},0.52)`;
      ctx.fillRect(x + 3, y + 3, 134, rowH - 6);
      ctx.fillStyle = 'rgba(255,255,255,0.09)';
      ctx.fillRect(x + 3, y + 3, 134, 5);
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.fillRect(x + 3, y + rowH - 9, 134, 6);
    }
  }
  ctx.strokeStyle = PAL.mortar; ctx.lineWidth = 3;
  for (let row = 0; row <= 12; row++) {
    ctx.beginPath(); ctx.moveTo(0, 72 + row * rowH); ctx.lineTo(1280, 72 + row * rowH); ctx.stroke();
  }
  speckle(ctx, rng, 0, 72, 1280, 554, 900, ['#d8bc8a', '#241a10', '#7fa89c', '#a87a48'], 1.8);
  // Salt tide-lines: the wall remembers every height the water has reached.
  for (let mark = 1; mark <= 4; mark++) {
    const y = TIDE_Y[mark];
    ctx.strokeStyle = 'rgba(226,246,239,0.26)'; ctx.lineWidth = 2; ctx.setLineDash([14, 9]);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); ctx.setLineDash([]);
  }
  // Floor slabs with a wet mirror sheen.
  const fg = ctx.createLinearGradient(0, 588, 0, 626);
  fg.addColorStop(0, '#5d4a30'); fg.addColorStop(1, '#2a1e12');
  ctx.fillStyle = fg; ctx.fillRect(0, 588, 1280, 38);
  ctx.strokeStyle = 'rgba(0,0,0,0.42)'; ctx.lineWidth = 2;
  for (let x = 0; x <= 1280; x += 160) { ctx.beginPath(); ctx.moveTo(x, 588); ctx.lineTo(x - 26, 626); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,220,170,0.18)'; ctx.fillRect(0, 588, 1280, 4);
  // Keeper clutter on the floor: a stave barrel and sacks by the
  // cabinet, waiting out the tide like everything else in the room.
  const bx = 300, by = 588;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(bx + 30, by + 4, 38, 8, 0, 0, Math.PI * 2); ctx.fill();
  const barrel = ctx.createLinearGradient(bx, 0, bx + 60, 0);
  barrel.addColorStop(0, '#54381c'); barrel.addColorStop(0.5, '#8a5a30'); barrel.addColorStop(1, '#453016');
  ctx.fillStyle = barrel;
  ctx.beginPath();
  ctx.moveTo(bx + 6, by); ctx.quadraticCurveTo(bx - 4, by - 58, bx + 6, by - 112);
  ctx.lineTo(bx + 54, by - 112); ctx.quadraticCurveTo(bx + 64, by - 58, bx + 54, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(36,20,8,0.6)'; ctx.lineWidth = 2;
  for (const sx of [18, 30, 42]) {
    ctx.beginPath(); ctx.moveTo(bx + sx, by - 112); ctx.lineTo(bx + sx, by); ctx.stroke();
  }
  ctx.fillStyle = '#33291c';
  ctx.fillRect(bx + 1, by - 104, 58, 7); ctx.fillRect(bx - 1, by - 62, 62, 7); ctx.fillRect(bx + 1, by - 18, 58, 7);
  ctx.fillStyle = '#a97a48'; ctx.beginPath(); ctx.ellipse(bx + 30, by - 112, 24, 6, 0, 0, Math.PI * 2); ctx.fill();
  // Sacks slumped against the barrel.
  for (const [sx, sy, sr] of [[268, 588, 30], [244, 588, 23]]) {
    ctx.fillStyle = '#8d7a54';
    ctx.beginPath();
    ctx.moveTo(sx - sr * 0.85, sy);
    ctx.quadraticCurveTo(sx - sr * 0.95, sy - sr * 0.9, sx - sr * 0.3, sy - sr * 1.05);
    ctx.quadraticCurveTo(sx, sy - sr * 1.25, sx + sr * 0.3, sy - sr * 1.05);
    ctx.quadraticCurveTo(sx + sr * 0.95, sy - sr * 0.9, sx + sr * 0.85, sy);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,44,24,0.7)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx - sr * 0.5, sy - sr * 0.8);
    ctx.quadraticCurveTo(sx, sy - sr * 0.55, sx + sr * 0.5, sy - sr * 0.8); ctx.stroke();
  }
}
