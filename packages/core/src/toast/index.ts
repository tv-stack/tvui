// The notification queue: which toasts show, in what order, and how long each has left. Plain
// functions over arrays and numbers, no Solid, no timers of their own: the caller passes the time.
// Opt-in: `@tvui-kit/core/toast`.

/** What kind of message it is: its color and icon, and how urgently it is announced. */
export type ToastType = "neutral" | "info" | "success" | "warning" | "error";

/** Where a stack of toasts sits on the screen. */
export type ToastPlacement = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";

/** The parts of a toast the queue reads. */
export interface ToastEntry {
  id: string;
  placement: ToastPlacement;
}

/** Default time a toast shows, in milliseconds. */
export const TOAST_DURATION = 5000;

/**
 * Adds `toast` to `list`, or replaces the toast with the same id in place (a message updated while
 * it shows keeps its spot). Newest last.
 */
export function upsertToast<T extends ToastEntry>(list: readonly T[], toast: T): T[] {
  const at = list.findIndex((t) => t.id === toast.id);
  if (at < 0) return [...list, toast];
  const next = list.slice();
  next[at] = toast;
  return next;
}

/** `list` without the toast `id`. */
export function removeToast<T extends ToastEntry>(list: readonly T[], id: string): T[] {
  return list.filter((t) => t.id !== id);
}

/**
 * The toasts on screen at `placement`: at most `max`, oldest first. Later ones wait their turn and
 * show as earlier ones leave.
 */
export function visibleToasts<T extends ToastEntry>(list: readonly T[], placement: ToastPlacement, max: number): T[] {
  return list.filter((t) => t.placement === placement).slice(0, Math.max(0, max));
}

/** The placements that hold at least one toast, in a stable order. */
export function toastPlacements(list: readonly ToastEntry[]): ToastPlacement[] {
  const order: ToastPlacement[] = ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"];
  return order.filter((p) => list.some((t) => t.placement === p));
}

/**
 * A toast's countdown, paused while the user is reading or using it (focus or the pointer on it).
 * Times are the caller's clock, in milliseconds.
 */
export interface ToastClock {
  /** Milliseconds left when it last paused or started. */
  left: number;
  /** When it last started running, or `null` while paused. */
  since: number | null;
}

/** A countdown of `duration` that starts running at `now`. */
export const startClock = (duration: number, now: number): ToastClock => ({ left: duration, since: now });

/** Milliseconds left at `now`. */
export const clockLeft = (clock: ToastClock, now: number): number =>
  clock.since === null ? clock.left : Math.max(0, clock.left - (now - clock.since));

/** Stops the countdown at `now`; nothing when it is paused already. */
export const pauseClock = (clock: ToastClock, now: number): ToastClock =>
  clock.since === null ? clock : { left: clockLeft(clock, now), since: null };

/** Runs the countdown on from `now`; nothing when it runs already. */
export const resumeClock = (clock: ToastClock, now: number): ToastClock => (clock.since === null ? { ...clock, since: now } : clock);

/** Whether a toast of `type` interrupts what the screen reader is saying: errors and warnings do. */
export const toastUrgent = (type: ToastType | undefined): boolean => type === "error" || type === "warning";

/** What the screen reader says for a toast: its title, then its message. */
export function toastAnnouncement(toast: { title?: string; message?: string; type?: ToastType }): string {
  const kind = toast.type === "error" ? "Error" : toast.type === "warning" ? "Warning" : undefined;
  return [kind, toast.title, toast.message].filter((p) => !!p).join(", ");
}
