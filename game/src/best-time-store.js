// best-time-store: your fastest dawn, kept locally per mode
// (CALM/TIMED) — guarded so the game still runs where storage is off.
import { formatClock } from './tide-modes.js';
const KEY = (mode) => `lowwater-best-${mode.toLowerCase()}`;
export function loadBestTime(mode) {
  try {
    const v = Number(localStorage.getItem(KEY(mode)));
    return Number.isFinite(v) && v > 0 ? v : null;
  } catch { return null; }
}
export function saveBestTime(mode, seconds) {
  const prev = loadBestTime(mode);
  if (prev !== null && prev <= seconds) return prev;
  try { localStorage.setItem(KEY(mode), String(Math.floor(seconds))); } catch { /* offline-safe */ }
  return Math.floor(seconds);
}
export function bestTimeLabel(mode, best) {
  return best ? `BEST ${mode} ${formatClock(best)}` : `BEST ${mode} —:--`;
}
