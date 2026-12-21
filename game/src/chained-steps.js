// chained-steps: the 36 chained steps of the escape, in chain order —
// each step unlocks the next phase of the room, the HUD counts them
// (STEPS n/36) and the objective line always names the next one.
// needMark: the waterline the step is worked at (objective warns when
// the tide is wrong, so the objective is always state-aware).
export const STEPS = [
  { id: 'chart-read',        label: 'Read the tide chart',                 needMark: null },
  { id: 'grate-open',        label: 'Open the floor grate',                needMark: 1 },
  { id: 'key-taken',         label: 'Take the brass key',                  needMark: 1 },
  { id: 'lock1-open',        label: 'Unlock the padlock — LOCK I',         needMark: 1 },
  { id: 'cabinet-open',      label: 'Open the tool cabinet',               needMark: 1 },
  { id: 'oil-taken',         label: 'Take the oil can',                    needMark: null },
  { id: 'crank-taken',       label: 'Take the crank handle',               needMark: null },
  { id: 'logbook-taken',     label: 'Take the keeper logbook (page 1/6)',  needMark: null },
  { id: 'rag-taken',         label: 'Take the oil rag',                    needMark: null },
  { id: 'combine-oil-rag',   label: 'Combine OIL + RAG in inventory',      needMark: null },
  { id: 'wheel-oiled',       label: 'Work the oiled rag into the wheel',   needMark: null },
  { id: 'crank-fitted',      label: 'Fit the crank to the wheel',          needMark: null },
  { id: 'page2-read',        label: 'Read keeper page 2/6 (L)',            needMark: null },
  { id: 'flood-mark2',       label: 'FLOOD to Mark II — crate afloat',     needMark: null },
  { id: 'chain-taken',       label: 'Take the chain hook off the crate',   needMark: 2 },
  { id: 'flood-mark3',       label: 'FLOOD to Mark III — crate to niche',  needMark: null },
  { id: 'float-taken',       label: 'Take the glass float',                needMark: 3 },
  { id: 'combine-float-chain', label: 'Combine FLOAT + CHAIN',             needMark: null },
  { id: 'page3-read',        label: 'Read keeper page 3/6 (L)',            needMark: null },
  { id: 'drain-mark1',       label: 'DRAIN back to Mark I — dial dry',     needMark: null },
  { id: 'dial-opened',       label: 'Open the floor-safe dial',            needMark: 1 },
  { id: 'dial-wheel1',       label: 'Turn dial wheel 1 to II',             needMark: 1 },
  { id: 'dial-wheel2',       label: 'Turn dial wheel 2 to IV',             needMark: 1 },
  { id: 'dial-wheel3',       label: 'Turn dial wheel 3 to I',              needMark: 1 },
  { id: 'lock2-open',        label: 'Open the safe — LOCK II',             needMark: 1 },
  { id: 'pin-taken',         label: 'Take the counterweight pin',          needMark: null },
  { id: 'page4-read',        label: 'Read keeper page 4/6 (L)',            needMark: null },
  { id: 'combine-crank-pin', label: 'Combine CRANK + PIN',                 needMark: null },
  { id: 'pinned-crank-fitted', label: 'Refit the pinned crank',            needMark: null },
  { id: 'page5-read',        label: 'Read keeper page 5/6 (L)',            needMark: null },
  { id: 'flood-mark4',       label: 'FLOOD to Mark IV',                    needMark: null },
  { id: 'lock3-open',        label: 'Chained float to valve — LOCK III',   needMark: 4 },
  { id: 'page6-read',        label: 'Read keeper page 6/6 — the heights',  needMark: null },
  { id: 'drain-final',       label: 'DRAIN to Mark II — door can swing',   needMark: null },
  { id: 'keypad-entered',    label: 'Keypad: the heights 1-1-4',           needMark: null },
  { id: 'escaped',           label: 'Escape at dawn',                      needMark: null },
];
export const STEP_TOTAL = STEPS.length; // 36
export function completeStep(S, id) {
  if (S.stepsDone[id]) return false;
  S.stepsDone[id] = true;
  return true;
}
export function stepsDoneCount(S) {
  return STEPS.filter((s) => S.stepsDone[s.id]).length;
}
export function nextStep(S) {
  return STEPS.find((s) => !S.stepsDone[s.id]) || null;
}
export function stepIndex(S) {
  const n = nextStep(S);
  return n ? STEPS.indexOf(n) + 1 : STEP_TOTAL;
}
