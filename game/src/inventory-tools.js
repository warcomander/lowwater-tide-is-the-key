// inventory-tools: the 8 tools you can find, in the order the room
// yields them — key, oil, crank, logbook, rag, chain hook, glass float,
// counterweight pin. INVENTORY n/8 counts tools FOUND; a fitted, used
// or placed tool keeps its lit slot with a state tag, never vanishes.
export const TOOLS = [
  { id: 'brassKey', name: 'BRASS KEY', short: 'KEY', found: 'in the floor grate at Mark I' },
  { id: 'oilCan', name: 'OIL CAN', short: 'OIL', found: 'on the cabinet shelf, Lock I' },
  { id: 'crank', name: 'CRANK HANDLE', short: 'CRANK', found: 'on the cabinet shelf, Lock I' },
  { id: 'logbook', name: 'LOGBOOK', short: 'LOG', found: 'on the cabinet shelf, Lock I' },
  { id: 'rag', name: 'OIL RAG', short: 'RAG', found: 'on the cabinet shelf, Lock I' },
  { id: 'chainHook', name: 'CHAIN HOOK', short: 'CHAIN', found: 'on the floating crate at Mark II' },
  { id: 'glassFloat', name: 'GLASS FLOAT', short: 'FLOAT', found: 'in the high niche, reached at Mark III' },
  { id: 'pin', name: 'COUNTERWEIGHT PIN', short: 'PIN', found: 'inside the floor safe, Lock II' },
];
export function toolCount(S) { return TOOLS.filter((t) => S.found[t.id]).length; }
export function toolById(id) { return TOOLS.find((t) => t.id === id); }
export function toolStateTag(S, id) {
  if (!S.found[id]) return null;
  if (id === 'crank' && S.crankFitted) return S.pinFitted ? 'PINNED' : 'FITTED';
  if (id === 'pin' && S.combined.crankPin) return 'IN CRANK';
  if (id === 'rag' && !S.have.rag) return 'USED';
  if (id === 'glassFloat' && S.floatPlaced) return 'IN CAGE';
  if (id === 'chainHook' && S.floatPlaced) return 'IN CAGE';
  if (S.have[id]) return 'HELD';
  return 'USED';
}
