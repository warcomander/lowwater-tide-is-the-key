// door-keypad-painter: the enlarged brass keypad on the Harrowgate
// door — three entry lamps over a readable 1-9 grid, asking for the
// three lock heights. Big enough to read on the cover thumbnail.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, panel, lampDot } from './canvas-helpers.js';
export function paintDoorKeypad(ctx, S, t) {
  const { x, y, w, h } = GEO.keypad;
  panel(ctx, x, y, w, h, 'rgba(12,30,40,0.97)', 'rgba(247,220,154,0.9)', 10);
  label(ctx, 'HEIGHTS', x + w / 2, y + 16, 13, PAL.parchment);
  for (let i = 0; i < 3; i++) {
    lampDot(ctx, x + 20 + i * 22, y + 38, 7.5, S.doorOpen || S.keypadEntry.length > i);
  }
  label(ctx, S.doorOpen ? '1-1-4' : (S.keypadEntry.split('').join('-') || '·-·-·'),
    x + w / 2, y + 62, 20, PAL.brassHi);
  for (let d = 1; d <= 9; d++) {
    const col = (d - 1) % 3, row = ((d - 1) / 3) | 0;
    const bx = x + 10 + col * 23, by = y + 78 + row * 25;
    ctx.fillStyle = '#335e6c'; ctx.beginPath(); ctx.roundRect(bx, by, 19, 20, 4); ctx.fill();
    ctx.strokeStyle = 'rgba(247,220,154,0.4)'; ctx.lineWidth = 1.2; ctx.stroke();
    label(ctx, String(d), bx + 9.5, by + 11, 13, PAL.moon);
  }
}
