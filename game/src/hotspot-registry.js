// hotspot-registry: exactly 26 clickable places in one room — every
// lock, clue, dial, keypad, shelf tool, combine partner and HUD call
// answers here, in priority order. The wheel (r=206, 412px across) is
// the dominant subject; door, keypad and chart stay enlarged in v3.
export const GEO = {
  cabinet: { x: 34, y: 296, w: 196, h: 274 },
  padlock: { x: 202, y: 312, w: 54, h: 76 },
  shelfLogbook: { x: 58, y: 314, w: 140, h: 58 },
  shelfRag: { x: 58, y: 374, w: 140, h: 58 },
  shelfOil: { x: 58, y: 434, w: 140, h: 58 },
  shelfCrank: { x: 58, y: 494, w: 140, h: 58 },
  window: { x: 36, y: 92, w: 132, h: 176 },
  chart: { x: 174, y: 104, w: 194, h: 170 },
  lantern: { x: 428, y: 88, w: 48, h: 96 },
  wheel: { cx: 572, cy: 360, r: 206 },
  gauge: { x: 792, y: 104, w: 54, h: 434 },
  niche: { x: 858, y: 120, w: 112, h: 114 },
  valve: { x: 978, y: 96, w: 80, h: 176 },
  door: { x: 1066, y: 92, w: 202, h: 534 },
  keypad: { x: 1162, y: 294, w: 94, h: 164 },
  safe: { x: 452, y: 530, w: 196, h: 90 },
  dial: { x: 518, y: 538, w: 76, h: 76 },
  pinSlot: { x: 470, y: 542, w: 64, h: 64 },
  grate: { x: 252, y: 542, w: 158, h: 66 },
  crate: { x: 846, w: 142, h: 96 },
  modeBtn: { x: 1096, y: 48, w: 104, h: 22 },
  hintBtn: { x: 16, y: 592, w: 236, h: 28 },
  floodBtn: { x: 912, y: 644, w: 172, h: 50 },
  drainBtn: { x: 1092, y: 644, w: 172, h: 50 },
  logbookSlot: { x: 199, y: 644, w: 56, h: 50 },
};
export function crateTopY(S) {
  // The wall chain caps the rise at Mark IV, clear of niche and cage.
  return Math.max(168, Math.min(626 - GEO.crate.h, S.waterY - 58));
}
export function hotspots(S) {
  const ct = crateTopY(S);
  return [
    { id: 'door-keypad', name: 'DOOR KEYPAD — HEIGHTS', ...GEO.keypad },
    { id: 'cabinet-padlock', name: 'LOCK I · PADLOCK', ...GEO.padlock },
    { id: 'safe-dial', name: 'LOCK II · SAFE DIAL', ...GEO.dial },
    { id: 'counterweight-pin', name: 'COUNTERWEIGHT PIN', ...GEO.pinSlot },
    { id: 'high-valve', name: 'LOCK III · HIGH VALVE', ...GEO.valve },
    { id: 'glass-float', name: 'GLASS FLOAT NICHE', ...GEO.niche },
    { id: 'chain-hook', name: 'CHAIN HOOK', x: GEO.crate.x + 98, y: ct + 6, w: 42, h: 44 },
    { id: 'shelf-logbook', name: 'SHELF · LOGBOOK', ...GEO.shelfLogbook },
    { id: 'shelf-rag', name: 'SHELF · OIL RAG', ...GEO.shelfRag },
    { id: 'shelf-oil', name: 'SHELF · OIL CAN', ...GEO.shelfOil },
    { id: 'shelf-crank', name: 'SHELF · CRANK HANDLE', ...GEO.shelfCrank },
    { id: 'floor-grate', name: 'FLOOR GRATE', ...GEO.grate },
    { id: 'floating-crate', name: 'FLOATING CRATE', x: GEO.crate.x, y: ct, w: GEO.crate.w, h: GEO.crate.h },
    { id: 'sluice-wheel', name: 'SLUICE WHEEL', x: GEO.wheel.cx - GEO.wheel.r, y: GEO.wheel.cy - GEO.wheel.r, w: GEO.wheel.r * 2, h: GEO.wheel.r * 2 },
    { id: 'tide-chart', name: 'TIDE CHART — CLUE', ...GEO.chart },
    { id: 'tide-gauge', name: 'TIDE GAUGE I–IV', ...GEO.gauge },
    { id: 'tool-cabinet', name: 'TOOL CABINET', ...GEO.cabinet },
    { id: 'floor-safe', name: 'FLOOR SAFE', ...GEO.safe },
    { id: 'harrowgate-door', name: 'HARROWGATE DOOR', ...GEO.door },
    { id: 'moon-window', name: 'MOON WINDOW', ...GEO.window },
    { id: 'lantern', name: 'KEEPER LANTERN', ...GEO.lantern },
    { id: 'mode-toggle', name: 'MODE CALM / TIMED (M)', ...GEO.modeBtn },
    { id: 'hint-call', name: 'STALL HINT (H)', ...GEO.hintBtn },
    { id: 'flood-call', name: 'FLOOD — YOUR CALL', ...GEO.floodBtn },
    { id: 'drain-call', name: 'DRAIN — YOUR CALL', ...GEO.drainBtn },
    { id: 'logbook', name: 'LOGBOOK — 6 PAGES (L)', ...GEO.logbookSlot },
  ];
}
export function hotspotAt(S, x, y) {
  return hotspots(S).find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) || null;
}
