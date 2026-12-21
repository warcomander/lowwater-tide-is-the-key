// logbook-records: the keeper's logbook writes down the waterline of every
// lock you open — the door code assembles itself for a careful reader.
import { MARK_ROMAN } from './config-room.js';
export function logbookLines(S) {
  const names = ['Lock I — tool cabinet', 'Lock II — floor safe', 'Lock III — high valve'];
  const lines = ['HARROWGATE TIDE-GAUGE HOUSE', '“Locks remember heights.”', ''];
  names.forEach((name, i) => {
    const h = S.logbookHeights[i];
    lines.push(h ? `${name}: opened at Mark ${MARK_ROMAN[h]}  (${h})` : `${name}: still shut…`);
  });
  lines.push('', 'The door asks the heights, in order.');
  return lines;
}
export function recordedCode(S) {
  return S.logbookHeights.map((h) => (h ? String(h) : '·')).join('-');
}
