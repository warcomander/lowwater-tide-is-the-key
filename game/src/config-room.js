// config-room: the room's constants. One tide-gauge room, locks that
// remember their heights, a keeper's logbook and stall hints — depth
// the player discovers by playing, never a list of numbers sold on
// the cover. (System counts live here for the maker's tests only.)
export const ROOM = {
  width: 1280, height: 720,
  bannerH: 72, crisisY: 46, floorY: 626, hudY: 626, enumY: 698,
  locks: 3, tideHeights: 4, roomStates: 12,
  hotspots: 18, tools: 5, stallHints: 9,
  stallSeconds: 24,
};
// Water surface Y for each tide mark; Mark I is the drained floor state.
export const TIDE_Y = { 1: 604, 2: 452, 3: 338, 4: 196 };
export const MARK_ROMAN = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };
// The three locks open at these waterlines; the door code is these heights.
export const LOCK_HEIGHTS = [1, 1, 4];
export const PLAQUE_LINE =
  'HARROWGATE TIDE ROOM · the keeper’s rule — every lock remembers its height';
export const TITLE_LINE = 'LOWWATER — THE TIDE IS THE KEY';
export const CRISIS_LINE = '▲ FLOOD OR DRAIN ▼ — every lock remembers its height';
