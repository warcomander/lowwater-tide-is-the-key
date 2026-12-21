// your-call-panel: the costly decision, always visible — FLOOD or
// DRAIN, each button naming its target mark, the cost line above
// spelling out what the water will hide or reveal. After the escape
// the call is spent: both buttons grey out under a DAWN label.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, panel } from './canvas-helpers.js';
import { floodCost, drainCost, wheelReady } from './tide-height-rules.js';
import { MARK_ROMAN } from './config-room.js';
export function paintYourCallPanel(ctx, S, t) {
  label(ctx, S.escaped ? 'YOUR CALL — SPENT ✓' : 'YOUR CALL — FLOOD OR DRAIN',
    GEO.floodBtn.x, 636, 12.5, S.escaped ? PAL.green : PAL.amber, 'left');
  const ready = wheelReady(S) && !S.escaped;
  const flood = GEO.floodBtn, drain = GEO.drainBtn;
  panel(ctx, flood.x, flood.y, flood.w, flood.h,
    ready && S.mark < 4 ? 'rgba(18,108,128,0.97)' : 'rgba(12,32,42,0.92)',
    S.escaped ? 'rgba(111,227,154,0.55)' : 'rgba(140,232,225,0.85)', 10);
  label(ctx, S.escaped ? 'ESCAPED ✓' : 'FLOOD ▲', flood.x + flood.w / 2, flood.y + 17, 19,
    ready ? '#d2f6f2' : 'rgba(207,238,232,0.5)');
  label(ctx, S.escaped ? 'dawn water' : S.mark < 4 ? `to Mark ${MARK_ROMAN[S.mark + 1]}` : 'top mark',
    flood.x + flood.w / 2, flood.y + 38, 12.5, 'rgba(207,238,232,0.92)', 'center', 400);
  panel(ctx, drain.x, drain.y, drain.w, drain.h,
    ready && S.mark > 1 ? 'rgba(110,76,28,0.97)' : 'rgba(12,32,42,0.92)',
    S.escaped ? 'rgba(111,227,154,0.55)' : 'rgba(255,200,87,0.85)', 10);
  label(ctx, S.escaped ? 'DAWN' : 'DRAIN ▼', drain.x + drain.w / 2, drain.y + 17, 19,
    ready ? '#ffedca' : 'rgba(207,238,232,0.5)');
  label(ctx, S.escaped ? 'press R to replay' : S.mark > 1 ? `to Mark ${MARK_ROMAN[S.mark - 1]}` : 'dry floor',
    drain.x + drain.w / 2, drain.y + 38, 12.5, 'rgba(255,237,202,0.94)', 'center', 400);
  // The cost of the next call, spelled out above the buttons.
  ctx.fillStyle = 'rgba(6,18,26,0.9)';
  ctx.beginPath(); ctx.roundRect(806, 592, 458, 28, 8); ctx.fill();
  ctx.strokeStyle = 'rgba(247,220,154,0.35)'; ctx.lineWidth = 1.2; ctx.stroke();
  label(ctx, S.escaped ? 'The tide keeps the room — grade on the dawn panel'
      : `Flood: ${floodCost(S)} · Drain: ${drainCost(S)}`,
    1035, 607, 13, 'rgba(236,246,242,0.97)');
}
