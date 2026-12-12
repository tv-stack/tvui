// Stepper: the status of each step, which steps can be chosen, and how a step is announced.
// Plain functions, no Solid.

/** Done, the one in progress, still to come, or one that needs attention. */
export type StepStatus = "complete" | "current" | "upcoming" | "error";

/** A step's status: before `current` it is complete, after it upcoming; `error` wins. */
export function stepStatus(index: number, current: number, error = false): StepStatus {
  if (error) return "error";
  return index < current ? "complete" : index === current ? "current" : "upcoming";
}

export interface StepChoice {
  /** Only the steps already reached can be chosen: the complete ones and the current one. */
  linear?: boolean;
  disabled?: boolean;
}

/** Whether pressing step `index` may make it the current step. */
export function canSelectStep(index: number, current: number, { linear = true, disabled = false }: StepChoice = {}): boolean {
  if (disabled) return false;
  return !linear || index <= current;
}

/** The words a step is announced with. Pass your own to translate them. */
export interface StepWords {
  step: (index: number, count: number) => string;
  status: Record<StepStatus, string>;
}

export const STEP_WORDS: StepWords = {
  step: (index, count) => `Step ${index + 1} of ${count}`,
  status: { complete: "complete", current: "current", upcoming: "not started", error: "needs attention" },
};

/** `"Step 2 of 4, Payment, current"`, then the description when there is one. */
export function stepLabel(
  label: string,
  state: { index: number; count: number; status: StepStatus; description?: string },
  words: StepWords = STEP_WORDS,
): string {
  const parts = [words.step(state.index, state.count), label, words.status[state.status]];
  if (state.description) parts.push(state.description);
  return parts.join(", ");
}
