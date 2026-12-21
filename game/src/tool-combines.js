// tool-combines: 3 inventory combines, each taught by a keeper page —
// OIL + RAG (oil that bites rust), FLOAT + CHAIN (a float that rises
// straight into the cage), CRANK + PIN (a crank that can haul Mark IV).
// Click one tool in the inventory, then click its partner.
export const COMBINES = [
  { id: 'oilRag', a: 'oilCan', b: 'rag', step: 'combine-oil-rag',
    name: 'OIL + RAG', result: 'OILED RAG',
    why: 'You work the oil deep into the rag. Now it will bite the wheel rust instead of sliding off.' },
  { id: 'floatChain', a: 'glassFloat', b: 'chainHook', step: 'combine-float-chain',
    name: 'FLOAT + CHAIN', result: 'CHAINED FLOAT',
    why: 'Chain hooked through the float net. Chained, it will rise straight into the valve cage.' },
  { id: 'crankPin', a: 'crank', b: 'pin', step: 'combine-crank-pin',
    name: 'CRANK + PIN', result: 'PINNED CRANK',
    why: 'You unship the crank and seat the counterweight pin through it. Refit it — Mark IV is yours.' },
];
export function combineFor(a, b) {
  return COMBINES.find((c) => (c.a === a && c.b === b) || (c.a === b && c.b === a)) || null;
}
export function tryCombine(S, a, b) {
  const c = combineFor(a, b);
  if (!c) return { ok: false, why: 'Those two do not combine. The keeper pages name three pairings.' };
  if (S.combined[c.id]) return { ok: false, why: `${c.name} is already combined — ${c.result} is ready.` };
  if (c.id === 'oilRag') {
    if (!S.have.oilCan || !S.have.rag) return { ok: false, why: 'OIL + RAG needs both in hand — cabinet shelves, Lock I.' };
    S.combined.oilRag = true; // oil can stays in hand, rag is now the oiled rag
  } else if (c.id === 'floatChain') {
    if (!S.have.glassFloat) return { ok: false, why: 'FLOAT + CHAIN needs the glass float — niche, reached at Mark III.' };
    if (!S.have.chainHook) return { ok: false, why: 'FLOAT + CHAIN needs the chain hook — off the floating crate at Mark II.' };
    S.combined.floatChain = true;
  } else if (c.id === 'crankPin') {
    if (!S.have.pin) return { ok: false, why: 'CRANK + PIN needs the counterweight pin — floor safe, Lock II.' };
    if (!S.found.crank) return { ok: false, why: 'CRANK + PIN needs the crank handle — tool cabinet, Lock I.' };
    S.combined.crankPin = true;
    S.crankFitted = false;   // unshipped to pin it; refit at the wheel
    S.have.crank = true;     // pinned crank assembly in hand
    S.have.pin = false;      // pin lives in the assembly now
  }
  return { ok: true, why: `COMBINED ${c.name} → ${c.result}. ${c.why}`, step: c.step };
}
export function combinedBadge(S, toolId) {
  if (toolId === 'rag' && S.combined.oilRag && S.have.rag) return '+OIL';
  if (toolId === 'glassFloat' && S.combined.floatChain && S.have.glassFloat) return '+CHAIN';
  if (toolId === 'crank' && S.combined.crankPin) return '+PIN';
  return null;
}
