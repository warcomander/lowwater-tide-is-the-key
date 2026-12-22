// crisis-banner-painter: ONE slim high-contrast strip under the title
// (v3) — the costly decision on the left, journal pages + timer and
// the CALM/TIMED mode chip on the right. It never covers the title
// and never grows into a second HUD.
import { PAL } from './palette-materials.js';
import { CRISIS_LINE } from './config-room.js';
import { label, panel } from './canvas-helpers.js';
import { GEO } from './hotspot-registry.js';
import { formatClock } from './tide-modes.js';
import { pagesReadCount } from './keeper-pages.js';
export function paintCrisisBanner(ctx, S, t) {
  const g = ctx.createLinearGradient(0, 46, 1280, 72);
  g.addColorStop(0, '#5c2418'); g.addColorStop(0.5, '#8a3a1e'); g.addColorStop(1, '#5c2418');
  ctx.fillStyle = g; ctx.fillRect(0, 46, 1280, 26);
  ctx.fillStyle = PAL.amber; ctx.fillRect(0, 46, 1280, 2);
  ctx.fillStyle = PAL.brass; ctx.fillRect(0, 70, 1280, 2.2);
  label(ctx, CRISIS_LINE, 20, 59, 17.5, '#ffe9c9', 'left');
  const note = S.escaped ? 'DAWN — YOU ARE OUT'
    : S.mode === 'TIMED' && S.crankFitted
      ? `⏱ TIDE RISES ${formatClock(S.timedCountdown)}`
      : `LOG ${pagesReadCount(S)}/6 · ⏱ ${formatClock(S.elapsed)}`;
  label(ctx, note, 1082, 59, 14.5,
    S.mode === 'TIMED' && !S.escaped ? '#ffd9a0' : 'rgba(255,233,201,0.9)', 'right');
  // Mode toggle chip (hotspot: mode-toggle).
  const m = GEO.modeBtn;
  panel(ctx, m.x, m.y, m.w, m.h,
    S.mode === 'TIMED' ? 'rgba(122,58,26,0.97)' : 'rgba(18,64,78,0.97)',
    S.escaped ? 'rgba(207,238,232,0.3)' : PAL.amber, 8);
  label(ctx, S.escaped ? '—' : `${S.mode} ▸`, m.x + m.w / 2, m.y + m.h / 2 + 1, 13.5,
    S.escaped ? 'rgba(207,238,232,0.45)' : '#ffe9c9');
}
