// How far a task has gone: the fraction a value covers between a minimum and a maximum, the
// segments of a stepped bar, the moving segment of a bar whose progress is unknown, and what an
// announcer reads. Plain numbers: no renderer.

export interface ProgressRange {
  /** Default 0. */
  min?: number;
  /** Default 100. */
  max?: number;
}

/**
 * The share of the range `value` covers, from 0 to 1: clamped, and 0 for a value that is not a
 * number or a range that is empty (`max <= min`).
 */
export function progressFraction(value: number | undefined, range: ProgressRange = {}): number {
  const min = range.min ?? 0;
  const max = range.max ?? 100;
  if (value === undefined || !Number.isFinite(value) || !(max > min)) return 0;
  return Math.max(0, Math.min(1, (value - min) / (max - min)));
}

/** A fraction as a whole percentage, `0.456` → `46`. */
export function progressPercent(fraction: number): number {
  return Math.round(Math.max(0, Math.min(1, fraction)) * 100);
}

/**
 * How full each of `steps` equal segments is (each from 0 to 1) at `fraction`: a stepped bar, as a
 * story or an onboarding flow shows. `steps` below 1 counts as 1.
 */
export function progressSegments(fraction: number, steps: number): number[] {
  const n = Math.max(1, Math.floor(steps));
  const filled = Math.max(0, Math.min(1, fraction)) * n;
  return Array.from({ length: n }, (_, i) => Math.max(0, Math.min(1, filled - i)));
}

/**
 * The moving segment of a bar whose progress is unknown, at `phase` (0 to 1) of its loop, in a
 * track `width` wide: it enters at the left, grows to `size` of the track (default 0.4) and leaves
 * at the right. Parts outside the track are cut off, so `x + width` never passes the track.
 */
export function indeterminateSegment(phase: number, width: number, size = 0.4): { x: number; width: number } {
  const p = ((phase % 1) + 1) % 1;
  const length = width * Math.max(0.05, Math.min(1, size));
  // Travel from fully left of the track to fully right of it, easing in and out.
  const eased = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
  const start = -length + eased * (width + length);
  const x = Math.max(0, start);
  const end = Math.min(width, start + length);
  return { x, width: Math.max(0, end - x) };
}

export interface ProgressLabelState {
  /** From 0 to 1. Ignored while `indeterminate`. */
  fraction: number;
  indeterminate?: boolean;
  /** Read in place of the percentage, e.g. `"3 of 10 files"`. */
  valueText?: string;
}

/**
 * The text an announcer reads for a progress indicator: `"Downloading, 45 percent"`,
 * `"Installing, 3 of 10 files"`, or `"Loading, busy"` while the progress is unknown. Without a
 * label, the value alone.
 */
export function progressLabel(label: string | undefined, state: ProgressLabelState): string {
  const value = state.indeterminate ? "busy" : (state.valueText ?? `${progressPercent(state.fraction)} percent`);
  return label ? `${label}, ${value}` : value;
}

/**
 * The milestone `next` reached when progress moved from `previous`, in steps of `step` (a fraction,
 * e.g. 0.25 for every quarter), or `null` when it crossed none: when to announce progress without
 * reading every change. Reaching 1 always counts; moving back never does.
 */
export function progressMilestone(previous: number, next: number, step: number): number | null {
  if (!(next > previous)) return null;
  if (next >= 1) return previous < 1 ? 1 : null;
  if (!(step > 0)) return null;
  const crossed = Math.floor(next / step + 1e-9);
  return crossed > Math.floor(previous / step + 1e-9) ? Math.min(1, crossed * step) : null;
}
