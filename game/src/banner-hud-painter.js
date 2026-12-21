// banner-hud-painter: title row with mode toggle, steps counter, timer,
// lock lamps and tide mark — the whole game state readable in the top
// strip of the cover, over the crisis banner (crisis-banner-painter).
import { PAL } from './palette-materials.js';
import { TITLE_LINE, MARK_ROMAN } from './config-room.js';
import { label, lampDot, panel } from './canvas-helpers.js';
import { locksOpenCount } from './state-tide-room.js';
import { stepsDoneCount, STEP_TOTAL } from './chained-steps.js';
import { GEO } from './hotspot-registry.js';
import { formatClock } from './tide-modes.js';
import { paintCrisisBanner } from './crisis-banner-painter.js';
export function paintBannerHud(ctx, S, t) {
  const g = ctx.createLinearGradient(0, 0, 1280, 48);
  g.addColorStop(0, '#10303e'); g.addColorStop(0.5, '#1a4557'); g.addColorStop(1, '#0d2836');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 48);
  label(ctx, TITLE_LINE, 20, 25, 22, PAL.brassHi, 'left');
  // Mode toggle button (hotspot: mode-toggle).
  const m = GEO.modeBtn;
  panel(ctx, m.x, m.y, m.w, m.h,
    S.mode === 'TIMED' ? 'rgba(122,58,26,0.97)' : 'rgba(18,64,78,0.97)',
    S.escaped ? 'rgba(207,238,232,0.3)' : PAL.amber, 9);
  label(ctx, S.escaped ? 'MODE —' : `MODE ${S.mode} ▸`, m.x + m.w / 2, m.y + m.h / 2 + 1, 15.5,
    S.escaped ? 'rgba(207,238,232,0.45)' : '#ffe9c9');
  label(ctx, `STEPS ${stepsDoneCount(S)}/${STEP_TOTAL}`, 566, 25, 19, PAL.moon, 'left');
  label(ctx, `⏱ ${formatClock(S.elapsed)}`, 706, 25, 19, 'rgba(207,238,232,0.95)', 'left');
  const open = locksOpenCount(S);
  label(ctx, `LOCKS ${open}/3`, 918, 25, 20, open === 3 ? PAL.green : PAL.moon, 'right');
  for (let i = 0; i < 3; i++) lampDot(ctx, 938 + i * 27, 24, 8.5, S.locks[i]);
  label(ctx, `TIDE MARK ${MARK_ROMAN[S.mark]}`, 1262, 25, 20, PAL.amber, 'right');
  paintCrisisBanner(ctx, S, t);
}
