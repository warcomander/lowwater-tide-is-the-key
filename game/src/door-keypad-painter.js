// door-keypad-painter: the enlarged brass keypad on the Harrowgate
// door — three entry lamps over a readable 1-9 grid, asking for the
// three lock heights. Big enough to read on the cover thumbnail.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, panel, lampDot } from './canvas-helpers.js';
export function paintDoorKeypad(ctx, S, t) {
  const { x, y, w, h } = GEO.keypad;
  panel(ctx, x, y, w, h, 'rgba(34,22,12,0.97)', 'rgba(247,220,154,0.9)', 10);
  label(ctx, 'HEIGHTS', x + w / 2, y + 17, 13.5, PAL.parchment);
  for (let i = 0; i < 3; i++) {
    lampDot(ctx, x + 24 + i * 23, y + 40, 7.5, S.doorOpen || S.keypadEntry.length > i);
  }
  label(ctx, S.doorOpen ? '1-1-4' : (S.keypadEntry.split('').join('-') || '·-·-·'),
    x + w / 2, y + 64, 21, PAL.brassHi);
  for (let d = 1; d <= 9; d++) {
    const col = (d - 1) % 3, row = ((d - 1) / 3) | 0;
    const bx = x + 9 + col * 26, by = y + 82 + row * 27;
    ctx.fillStyle = '#6b4a26'; ctx.beginPath(); ctx.roundRect(bx, by, 22, 22, 4); ctx.fill();
    ctx.strokeStyle = 'rgba(247,220,154,0.4)'; ctx.lineWidth = 1.2; ctx.stroke();
    label(ctx, String(d), bx + 11, by + 12, 15, '#ffe9c9');
  }
}
