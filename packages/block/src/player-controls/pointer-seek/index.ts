// Opt-in: seek by clicking or dragging the player's timeline with a mouse, a pointer remote or a
// finger. Its own module, so an app that drives the player with the remote alone pays nothing for it.
import type { HostPointerEvent } from "@tvui-kit/component";
import type { TimelineContext, TimelineExtension } from "../PlayerControls";

export interface PointerSeekOptions {
  /** Seeks while dragging, not only on release. Default `true`. */
  live?: boolean;
}

/**
 * A {@link TimelineExtension} for `PlayerControls`: a press on the timeline seeks to the point
 * pressed, and a drag scrubs along it (seeking as it moves, or once on release with `live: false`).
 *
 * ```tsx
 * <PlayerControls timelineExtensions={[pointerSeek()]} … />
 * ```
 */
export function pointerSeek(options: PointerSeekOptions = {}): TimelineExtension {
  const live = options.live ?? true;
  return (timeline: TimelineContext) => {
    const at = (e: HostPointerEvent) => (Math.max(0, Math.min(timeline.width(), e.x)) / Math.max(1, timeline.width())) * timeline.duration();
    return {
      onPointerDown(e) {
        timeline.activity();
        if (live) timeline.seek(at(e));
        // Take the press: the drag and the release follow, and Enter's play/pause is not called.
        return true;
      },
      onPointerMove(e) {
        timeline.activity();
        if (live) timeline.seek(at(e));
        return true;
      },
      onPointerUp(e) {
        if (e.canceled) return;
        timeline.seek(at(e));
      },
    };
  };
}
