// keeper-pages: the keeper's logbook has 6 pages, each written for the
// phase you have just unlocked — clues, combine recipes and, on the last
// page, the three heights the door will ask for. A page counts as read
// when you actually view it in the logbook overlay.
export const PAGES = [
  { title: 'PAGE 1 — LOCKS REMEMBER HEIGHTS',
    unlock: (S) => S.found.logbook,
    lockedHint: 'The logbook is still in the cabinet.',
    lines: ['“Locks remember heights. I write down',
            'the waterline of every lock I open,',
            'and the Harrowgate door asks them',
            'back to me, in order, at the end.',
            'Flood lifts what floats. Drain',
            'reveals what hides. — Keeper”'] },
  { title: 'PAGE 2 — THE WHEEL',
    unlock: (S) => S.cabinetOpen,
    lockedHint: 'Written once the cabinet stands open.',
    lines: ['“The sluice wheel rusts stiff.',
            'Oil alone slides off the rust —',
            'work it in with the rag first:',
            'OIL + RAG, then wipe the wheel.',
            'Fit the crank, and the tide',
            'answers your call: FLOOD / DRAIN.”'] },
  { title: 'PAGE 3 — THE FLOAT',
    unlock: (S) => S.found.glassFloat,
    lockedHint: 'Written once the glass float is in hand.',
    lines: ['“At Mark III the crate is a step',
            'to the float niche. Take the glass',
            'float — then CHAIN it: FLOAT + CHAIN.',
            'Unchained, the tide carries it past',
            'the high valve cage. Chained,',
            'it rises straight and presses true.”'] },
  { title: 'PAGE 4 — THE PIN',
    unlock: (S) => S.locks[1],
    lockedHint: 'Written once the floor safe is open.',
    lines: ['“The safe keeps the counterweight',
            'pin. The wheel stops at Mark III',
            'without it. Combine CRANK + PIN,',
            'refit the pinned crank to the hub,',
            'and the wheel can haul the whole',
            'room up to Mark IV.”'] },
  { title: 'PAGE 5 — THE VALVE',
    unlock: (S) => S.pinFitted,
    lockedHint: 'Written once the pinned crank is refitted.',
    lines: ['“Flood to Mark IV. Give the chained',
            'float to the high valve cage and',
            'Lock III opens at the top waterline.',
            'Then DRAIN to Mark II — the great',
            'door will not swing against',
            'deep water, whatever code you know.”'] },
  { title: 'PAGE 6 — THE HEIGHTS',
    unlock: (S) => S.locks[2],
    lockedHint: 'Written once all three locks are open.',
    lines: ['“Three locks, three waterlines:',
            'Lock I at Mark I. Lock II at Mark I.',
            'Lock III at Mark IV.',
            'The keypad wants the heights,',
            'in lock order: 1 — 1 — 4.',
            'Dawn is on the other side. — Keeper”'] },
];
export function pageUnlocked(S, i) { return PAGES[i].unlock(S); }
export function latestUnlockedPage(S) {
  let latest = 0;
  PAGES.forEach((p, i) => { if (p.unlock(S)) latest = i; });
  return latest;
}
export function firstUnreadPage(S) {
  for (let i = 0; i < PAGES.length; i++) {
    if (PAGES[i].unlock(S) && !S.pagesRead[i]) return i;
  }
  return latestUnlockedPage(S);
}
export function pagesReadCount(S) { return S.pagesRead.filter(Boolean).length; }
