// config-room: every composition number of LOWWATER lives here first —
// 3 locks x 4 tide heights = 12 room states, 18 hotspots, 5 tools, 9 stall hints.
export const ROOM = {
  width: 1280, height: 720,
  bannerH: 56, floorY: 626, hudY: 626,
  locks: 3, tideHeights: 4, roomStates: 12,
  hotspots: 18, tools: 5, stallHints: 9,
  stallSeconds: 24,
};
// Water surface Y for each tide mark; Mark I is the drained floor state.
export const TIDE_Y = { 1: 604, 2: 452, 3: 338, 4: 196 };
export const MARK_ROMAN = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };
// The three locks open at these waterlines; the door code is these heights.
export const LOCK_HEIGHTS = [1, 1, 4];
export const ENUMERATION = '3 LOCKS × 4 TIDE HEIGHTS = 12 ROOM STATES · 18 HOTSPOTS · 5 TOOLS · 9 STALL HINTS · 1 DOOR';
export const TITLE_LINE = 'LOWWATER — THE TIDE IS THE KEY';
