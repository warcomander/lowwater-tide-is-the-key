// dawn-grades: 4 dawn grades S/A/B/C, judged on moves + time + hints
// used — a clean, quick, hintless escape earns the keeper's S.
export const GRADE_BANDS = [
  { grade: 'S', maxMoves: 62, maxSeconds: 420, maxHints: 0, title: 'KEEPER OF THE TIDE' },
  { grade: 'A', maxMoves: 84, maxSeconds: 600, maxHints: 2, title: 'TIDE-WISE' },
  { grade: 'B', maxMoves: 118, maxSeconds: 900, maxHints: 5, title: 'OUT, IF WET' },
  { grade: 'C', maxMoves: Infinity, maxSeconds: Infinity, maxHints: Infinity, title: 'DAWN, BARELY' },
];
export function judgeDawn(S) {
  const band = GRADE_BANDS.find((b) =>
    S.moves <= b.maxMoves && S.elapsed <= b.maxSeconds && S.hintsUsed <= b.maxHints);
  return { grade: band.grade, title: band.title, mode: S.mode,
           moves: S.moves, seconds: Math.floor(S.elapsed), hints: S.hintsUsed };
}
export function gradeLine(S) {
  if (!S.grade) return '';
  return `GRADE ${S.grade.grade} — ${S.grade.title} · ${S.grade.moves} moves · ` +
         `${Math.floor(S.grade.seconds / 60)}:${String(S.grade.seconds % 60).padStart(2, '0')} · ` +
         `${S.grade.hints} hints · ${S.grade.mode}`;
}
