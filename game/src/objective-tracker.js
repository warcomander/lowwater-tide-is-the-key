// objective-tracker: the objective is the next chained step, derived
// live from state — and it is waterline-aware: if the step is worked at
// another mark, it says so with the current mark, never stale advice.
import { nextStep, stepIndex, STEP_TOTAL } from './chained-steps.js';
import { MARK_ROMAN } from './config-room.js';
export function deriveObjective(S) {
  if (S.escaped) return 'You are out. The tide keeps the room.';
  const step = nextStep(S);
  if (!step) return 'Dawn. The room is behind you.';
  const head = `Step ${stepIndex(S)}/${STEP_TOTAL}: ${step.label}`;
  if (step.needMark !== null && S.mark !== step.needMark) {
    const verb = S.mark < step.needMark ? 'FLOOD' : 'DRAIN';
    return `${verb} to Mark ${MARK_ROMAN[step.needMark]} (now ${MARK_ROMAN[S.mark]}) — ${step.label}`;
  }
  return head;
}
