// crisis-banner-painter: ONE slim high-contrast strip under the title
// — the costly decision on the left, a quiet state-aware keeper note
// on the right. It never covers the title and never grows into a
// second HUD.
import { PAL } from './palette-materials.js';
import { CRISIS_LINE } from './config-room.js';
import { label } from './canvas-helpers.js';
export function paintCrisisBanner(ctx, S, t) {
  const g = ctx.createLinearGradient(0, 46, 1280, 72);
  g.addColorStop(0, '#5c2418'); g.addColorStop(0.5, '#8a3a1e'); g.addColorStop(1, '#5c2418');
  ctx.fillStyle = g; ctx.fillRect(0, 46, 1280, 26);
  ctx.fillStyle = PAL.amber; ctx.fillRect(0, 46, 1280, 2);
  ctx.fillStyle = PAL.brass; ctx.fillRect(0, 70, 1280, 2.2);
  label(ctx, CRISIS_LINE, 20, 59, 17.5, '#ffe9c9', 'left');
  const note = S.escaped ? 'DAWN — YOU ARE OUT'
    : S.locks.every(Boolean) ? 'the door wants its heights'
    : 'flood hides · drain reveals';
  label(ctx, note, 1260, 59, 13.5, 'rgba(255,233,201,0.92)', 'right', 400);
}
