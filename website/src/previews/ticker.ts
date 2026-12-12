// A value that climbs on a timer, for the previews that show progress moving.
import { createSignal, onCleanup, type Accessor } from "solid-js";

export interface Ticker {
  value: Accessor<number>;
  running: Accessor<boolean>;
  /** Pauses, resumes, or starts again from 0 once it has reached the end. */
  toggle(): void;
  restart(): void;
}

/** Adds `step` every `every` milliseconds, up to `max`. */
export function createTicker(step = 2, every = 120, max = 100, from = 0): Ticker {
  const [value, setValue] = createSignal(from);
  const [running, setRunning] = createSignal(true);
  const timer = setInterval(() => {
    if (!running()) return;
    setValue((v) => Math.min(max, v + step));
    if (value() >= max) setRunning(false);
  }, every);
  onCleanup(() => clearInterval(timer));
  return {
    value,
    running,
    toggle() {
      if (value() >= max) setValue(0);
      setRunning((r) => !r);
    },
    restart() {
      setValue(0);
      setRunning(true);
    },
  };
}
