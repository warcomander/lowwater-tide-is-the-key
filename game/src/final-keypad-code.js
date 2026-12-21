// final-keypad-code: the Harrowgate door asks the only question the room
// has been teaching — at what heights did its three locks open? 1-1-4,
// written on keeper page 6 for whoever read the logbook to the end.
import { LOCK_HEIGHTS } from './config-room.js';
export const DOOR_CODE = LOCK_HEIGHTS.join('');
export function pressKeypad(S, digit) {
  if (S.keypadEntry.length >= 3) S.keypadEntry = '';
  S.keypadEntry += String(digit);
  return S.keypadEntry;
}
export function judgeKeypad(S) {
  if (S.keypadEntry === DOOR_CODE) return { ok: true, why: 'Three lamps. Three heights. The Harrowgate door sighs open.' };
  const hits = [...S.keypadEntry].filter((d, i) => d === DOOR_CODE[i]).length;
  S.keypadEntry = '';
  if (hits === 2) return { ok: false, why: 'Two lamps hold, one dies. Check the logbook heights again.' };
  return { ok: false, why: 'The door refuses. It wants the heights its locks remember — see the logbook.' };
}
