// harrowgate-door-painter: the great Harrowgate door — warm vertical
// timber planks under iron bands, a moon porthole, and the ONE place
// the locks are lettered, one label per lock bar, beside the big
// keypad. It opens on dawn only for the heights its locks remember.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, rivet, lampDot, aboveWater } from './canvas-helpers.js';
import { makeRng, speckle } from './seeded-random.js';
import { paintDoorKeypad } from './door-keypad-painter.js';
export function paintHarrowgateDoor(ctx, S, t) {
  const { x, y, w, h } = GEO.door;
  ctx.fillStyle = '#2e1f0e'; ctx.fillRect(x - 12, y - 8, w + 24, h + 8);
  ctx.strokeStyle = '#8a5f22'; ctx.lineWidth = 4; ctx.strokeRect(x - 12, y - 8, w + 24, h + 8);
  if (S.doorOpen) {
    const dawn = ctx.createLinearGradient(0, y, 0, y + h);
    dawn.addColorStop(0, '#ffe9ba'); dawn.addColorStop(0.45, '#f7a56b'); dawn.addColorStop(1, '#6fb8ae');
    ctx.fillStyle = dawn; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#fff6da'; ctx.beginPath(); ctx.arc(x + w / 2 + 16, y + 158, 48, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3;
    for (let i = 0; i < 9; i++) {
      const gy = y + h - 140 + i * 15;
      ctx.beginPath(); ctx.moveTo(x + 18 + (i % 3) * 24, gy); ctx.lineTo(x + w - 32 - (i % 2) * 28, gy); ctx.stroke();
    }
    ctx.fillStyle = '#54381c';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 36, y + 28); ctx.lineTo(x + 36, y + h - 10); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
    label(ctx, 'DAWN — OUT!', x + w / 2 + 14, y + 66, 21, '#5c3418');
  } else {
    // Warm timber planks with grain, darker at the foot where the
    // tide has worried the wood for years.
    const timber = ctx.createLinearGradient(0, y, 0, y + h);
    timber.addColorStop(0, '#8a5a30'); timber.addColorStop(0.6, '#71471f');
    timber.addColorStop(1, '#4a2f14');
    ctx.fillStyle = timber; ctx.fillRect(x, y, w, h);
    const plankRng = makeRng(41);
    for (let px = x + 29; px < x + w; px += 29) {
      ctx.strokeStyle = 'rgba(36,20,8,0.65)'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px, y + h); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,220,170,0.16)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(px + 3, y); ctx.lineTo(px + 3, y + h); ctx.stroke();
    }
    speckle(ctx, plankRng, x, y, w, h, 190, ['#a87a48', '#3d2712', '#c48c4c'], 1.9);
    // Carved name plank.
    ctx.fillStyle = '#54381c'; ctx.fillRect(x + 14, y + 12, w - 28, 38);
    ctx.strokeStyle = '#2e1f0e'; ctx.lineWidth = 2.4; ctx.strokeRect(x + 14, y + 12, w - 28, 38);
    label(ctx, 'HARROWGATE', x + w / 2, y + 32, 21, '#f0dcab');
    // Porthole: moon over harbour water beyond the door.
    const sea = ctx.createLinearGradient(0, y + 58, 0, y + 126);
    sea.addColorStop(0, '#1d4256'); sea.addColorStop(1, '#2e7a7e');
    ctx.fillStyle = sea; ctx.beginPath(); ctx.arc(x + 52, y + 92, 34, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.arc(x + 52, y + 92, 34, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#f2ecd8'; ctx.beginPath(); ctx.arc(x + 64, y + 76, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(160,150,120,0.55)';
    ctx.beginPath(); ctx.arc(x + 60, y + 73, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(226,246,239,0.85)'; ctx.lineWidth = 2.4;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(x + 26, y + 100 + i * 10); ctx.lineTo(x + 78, y + 100 + i * 10); ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(x + 52, y + 92, 34, 0, Math.PI * 2); ctx.stroke();
    // Iron bands across the door, lock bars riding on them — one
    // label per lock, lamp and colour carry the state.
    for (let i = 0; i < 3; i++) {
      const by = y + 166 + i * 104;
      ctx.fillStyle = '#33291c'; ctx.fillRect(x, by - 4, w, 42);
      ctx.fillStyle = 'rgba(255,220,170,0.14)'; ctx.fillRect(x, by - 4, w, 3);
      for (let rx = x + 16; rx < x + w; rx += 34) rivet(ctx, rx, by + 17, 3.6);
      ctx.fillStyle = S.locks[i] ? '#2e6c4e' : '#57452a';
      ctx.beginPath(); ctx.roundRect(x + 8, by, 88, 34, 5); ctx.fill();
      ctx.strokeStyle = '#1d1409'; ctx.lineWidth = 2.6; ctx.stroke();
      lampDot(ctx, x + 24, by + 17, 9.5, S.locks[i]);
      if (aboveWater(S, by + 17)) {
        label(ctx, ['LOCK I', 'LOCK II', 'LOCK III'][i] + (S.locks[i] ? ' ✓' : ''),
          x + 62, by + 18, 13, S.locks[i] ? '#d8f7e4' : '#ffe9c9');
      }
    }
    // Wheel handle low on the door.
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(x + 52, y + h - 56, 31, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      ctx.beginPath(); ctx.moveTo(x + 52, y + h - 56);
      ctx.lineTo(x + 52 + Math.cos(a) * 31, y + h - 56 + Math.sin(a) * 31); ctx.stroke();
    }
  }
  for (let i = 0; i < 7; i++) { rivet(ctx, x + 11, y + 24 + i * 82, 4.4); rivet(ctx, x + w - 11, y + 24 + i * 82, 4.4); }
  paintDoorKeypad(ctx, S, t);
}
