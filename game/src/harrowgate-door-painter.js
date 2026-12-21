// harrowgate-door-painter: the enlarged riveted Harrowgate door — the
// ONE place the three locks are lettered (bars + lamps), beside the
// big keypad. It opens on dawn only for the heights its locks remember.
import { PAL, ironGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, rivet, lampDot, aboveWater } from './canvas-helpers.js';
import { makeRng, speckle } from './seeded-random.js';
import { paintDoorKeypad } from './door-keypad-painter.js';
export function paintHarrowgateDoor(ctx, S, t) {
  const { x, y, w, h } = GEO.door;
  ctx.fillStyle = '#1a3946'; ctx.fillRect(x - 12, y - 8, w + 24, h + 8);
  ctx.strokeStyle = '#52828f'; ctx.lineWidth = 4; ctx.strokeRect(x - 12, y - 8, w + 24, h + 8);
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
    ctx.fillStyle = '#2c4b57';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 36, y + 28); ctx.lineTo(x + 36, y + h - 10); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
    label(ctx, 'DAWN — OUT!', x + w / 2 + 14, y + 66, 21, '#5c3418');
  } else {
    ctx.fillStyle = ironGradient(ctx, x, y, w, h); ctx.fillRect(x, y, w, h);
    speckle(ctx, makeRng(41), x, y, w, h, 170, ['#84a8b2', '#14303c', '#a66a35'], 1.9);
    label(ctx, 'HARROWGATE', x + w / 2, y + 30, 21, PAL.parchment);
    // Porthole with sea beyond.
    ctx.fillStyle = '#1d4a5e'; ctx.beginPath(); ctx.arc(x + 52, y + 92, 34, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 7; ctx.stroke();
    ctx.strokeStyle = 'rgba(226,246,239,0.8)'; ctx.lineWidth = 2.4;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(x + 28, y + 80 + i * 13); ctx.lineTo(x + 76, y + 80 + i * 13); ctx.stroke();
    }
    label(ctx, '1 DOOR', x + 140, y + 92, 15, 'rgba(247,220,154,0.9)');
    // Three locking bars — the only LOCK lettering in the room.
    for (let i = 0; i < 3; i++) {
      const by = y + 168 + i * 104;
      ctx.fillStyle = S.locks[i] ? '#2e6c4e' : '#42565f';
      ctx.fillRect(x + 10, by, 92, 30);
      ctx.strokeStyle = '#0e2833'; ctx.lineWidth = 2.4; ctx.strokeRect(x + 10, by, 92, 30);
      lampDot(ctx, x + 28, by + 15, 9.5, S.locks[i]);
      // No ghost lettering: a submerged bar shows lamp and colour only.
      if (aboveWater(S, by + 15)) {
        label(ctx, ['LOCK I', 'LOCK II', 'LOCK III'][i], x + 64, by + 10, 13.5,
          S.locks[i] ? '#d8f7e4' : 'rgba(255,233,201,0.95)');
        label(ctx, S.locks[i] ? 'OPEN ✓' : 'SHUT', x + 64, by + 23, 10.5,
          S.locks[i] ? PAL.green : 'rgba(255,200,120,0.85)');
      }
    }
    // Wheel handle.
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
