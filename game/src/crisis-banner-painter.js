// crisis-banner-painter: the crisis strip under the title — the costly
// decision in one high-contrast line, readable at thumbnail size, with
// the mode pressure (CALM waits / TIMED rises) at its right end.
import { PAL } from './palette-materials.js';
import { CRISIS_LINE } from './config-room.js';
import { label } from './canvas-helpers.js';
import { formatClock } from './tide-modes.js';
export function paintCrisisBanner(ctx, S, t) {
  const g = ctx.createLinearGradient(0, 48, 1280, 84);
  g.addColorStop(0, '#5c2418'); g.addColorStop(0.5, '#8a3a1e'); g.addColorStop(1, '#5c2418');
  ctx.fillStyle = g; ctx.fillRect(0, 48, 1280, 36);
  ctx.fillStyle = PAL.amber; ctx.fillRect(0, 48, 1280, 2);
  ctx.fillStyle = PAL.brass; ctx.fillRect(0, 82, 1280, 2.4);
  label(ctx, CRISIS_LINE, 560, 67, 20.5, '#ffe9c9');
  const note = S.escaped ? 'DAWN — YOU ARE OUT'
    : S.mode === 'TIMED'
      ? (S.crankFitted ? `⏱ TIDE RISES ${formatClock(S.timedCountdown)}` : '⏱ TIMED — fit crank')
      : 'CALM — tide waits';
  label(ctx, note, 1264, 67, 15, S.mode === 'TIMED' && !S.escaped ? '#ffd9a0' : 'rgba(255,233,201,0.85)', 'right');
}
