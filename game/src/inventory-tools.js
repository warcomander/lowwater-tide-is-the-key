// inventory-tools: the 5 tools you can find, in the order the room yields
// them — brass key, oil can, crank handle, logbook, glass float.
export const TOOLS = [
  { id: 'brassKey', name: 'BRASS KEY', short: 'KEY', found: 'in the floor grate at Mark I' },
  { id: 'oilCan', name: 'OIL CAN', short: 'OIL', found: 'inside the tool cabinet, Lock I' },
  { id: 'crank', name: 'CRANK HANDLE', short: 'CRANK', found: 'inside the tool cabinet, Lock I' },
  { id: 'logbook', name: 'LOGBOOK', short: 'LOG', found: 'inside the tool cabinet, Lock I' },
  { id: 'glassFloat', name: 'GLASS FLOAT', short: 'FLOAT', found: 'in the high niche, reached at Mark III' },
];
export function toolCount(S) { return TOOLS.filter((t) => S.have[t.id]).length; }
export function toolById(id) { return TOOLS.find((t) => t.id === id); }
