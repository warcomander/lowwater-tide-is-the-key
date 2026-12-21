// your-call-panel: the costly decision, always visible — FLOOD or DRAIN,
// each button naming what the water will hide or reveal.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, panel } from './canvas-helpers.js';
import { floodCost, drainCost, wheelReady } from './tide-height-rules.js';
import { MARK_ROMAN } from './config-room.js';
export function paintYourCallPanel(ctx, S, t) {
  label(ctx, 'YOUR CALL — THE TIDE IS THE KEY', 1016, 637, 12.5, PAL.amber, 'left');
  const ready = wheelReady(S);
  const flood = GEO.floodBtn, drain = GEO.drainBtn;
  panel(ctx, flood.x, flood.y, flood.w, flood.h,
    ready && S.mark < 4 ? 'rgba(16,92,110,0.97)' : 'rgba(12,32,42,0.92)', 'rgba(120,220,215,0.8)', 10);
  label(ctx, 'FLOOD ▲', flood.x + flood.w / 2, flood.y + 18, 19, ready ? '#c9f2ee' : 'rgba(207,238,232,0.5)');
  label(ctx, S.mark < 4 ? `to Mark ${MARK_ROMAN[S.mark + 1]}` : 'top mark', flood.x + flood.w / 2, flood.y + 40, 12.5, 'rgba(207,238,232,0.9)', 'center', 400);
  panel(ctx, drain.x, drain.y, drain.w, drain.h,
    ready && S.mark > 1 ? 'rgba(92,64,26,0.97)' : 'rgba(12,32,42,0.92)', 'rgba(255,200,87,0.8)', 10);
  label(ctx, 'DRAIN ▼', drain.x + drain.w / 2, drain.y + 18, 19, ready ? '#ffe9c9' : 'rgba(207,238,232,0.5)');
  label(ctx, S.mark > 1 ? `to Mark ${MARK_ROMAN[S.mark - 1]}` : 'dry floor', drain.x + drain.w / 2, drain.y + 40, 12.5, 'rgba(255,233,201,0.92)', 'center', 400);
  // The cost of the next call, spelled out above the buttons.
  ctx.fillStyle = 'rgba(6,18,26,0.88)';
  ctx.beginPath(); ctx.roundRect(806, 596, 456, 26, 8); ctx.fill();
  label(ctx, `Flood: ${floodCost(S)} · Drain: ${drainCost(S)}`, 1034, 610, 13, 'rgba(230,242,238,0.95)');
}
