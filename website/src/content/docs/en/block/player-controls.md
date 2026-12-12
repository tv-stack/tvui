---
title: PlayerControls
description: "The overlay over a playing video: title, timeline and transport buttons."
group: Block
order: 49
---

`PlayerControls` draws the controls over a video: the title at the top, and a timeline with the elapsed and remaining time and the transport buttons at the bottom. It holds no player: the app passes the playing state, the position and the duration, and acts on the callbacks. That keeps it usable with any video element or native player.

## Import

```tsx
import { PlayerControls, formatTime } from "@tvui-kit/block/player-controls";
```

## Usage

<tv-preview name="block/player-controls/usage"></tv-preview>

```tsx
<PlayerControls
  title="Harbor Lights"
  subtitle="S1 · E2 · The Signal"
  playing={playing()}
  position={position()}
  duration={duration()}
  onPlayPause={() => (video.paused ? video.play() : video.pause())}
  onSeek={(t) => (video.currentTime = t)}
  onBack={() => history.back()}
  onActivity={showControls}
  visible={controlsShown()}
  actions={<Button variant="ghost">Subtitles</Button>}
/>;
```

To hide the controls after a few seconds, pass `visible={false}` from a timer that `onActivity` restarts: the overlay fades out but stays mounted, so the focus stays where it was.

`formatTime(seconds)` gives `m:ss`, or `h:mm:ss` from an hour.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | required | |
| `subtitle` | `string` | | A second line: episode, chapter. |
| `playing` | `boolean` | required | Shows Pause while playing, Play otherwise. |
| `position` | `number` | required | Current time, in seconds. |
| `duration` | `number` | required | Length, in seconds. |
| `onPlayPause` | `() => void` | | Enter on Play/Pause or on the timeline. |
| `onSeek` | `(position: number) => void` | | A seek, clamped to `0…duration`. |
| `onBack` | `() => void` | | Back or Escape on a built-in control. |
| `onActivity` | `() => void` | | Any key on a built-in control. |
| `step` | `number` | `10` | Seconds a skip moves. |
| `actions` | `Element` | | More buttons after the transport ones. |
| `visible` | `boolean` | `true` | Fades the overlay out when `false`. |
| `width` | `number` | the stage's width | `useViewport()`: 1920 on a TV, the window's on a desktop app that grows its stage. |
| `height` | `number` | the stage's height | `useViewport()`: 1080 on a TV. |
| `timelineExtensions` | `TimelineExtension[]` | | Opt-in behaviour for the timeline, such as `pointerSeek()` below. |

## Focus and remote keys

- The overlay starts on **Play/Pause**.
- On the buttons: **Left / Right** move between −10s, Play/Pause, +10s and `actions`; **Enter** presses.
- **Up** goes to the timeline. There, **Left / Right** seek by `step`, **Enter** plays or pauses, **Down** goes back to the buttons.
- **Back / Escape** on a built-in control calls `onBack`. Buttons in `actions` handle their own keys.

## Mouse and pointer

With [`usePointer`](/base/pointer) running, hovering a control shows its hover look and a click focuses and presses it. Moving the mouse is not a key, so call `onActivity` from a `mousemove` listener too if the controls hide on a timer.

Clicking or dragging on the timeline to seek is opt-in, so an app driven only by a remote does not ship it. Import `pointerSeek` from its own subpath and pass it in `timelineExtensions`:

```tsx
import { pointerSeek } from "@tvui-kit/block/player-controls/pointer-seek";

<PlayerControls {...props} timelineExtensions={[pointerSeek()]} />;
```

A press on the timeline seeks to that point and a drag follows the pointer. `pointerSeek({ live: false })` seeks only when the drag ends, for players that are slow to seek. A `TimelineExtension` is a function of `{ width, duration, seek, activity }` that returns props for the timeline's Focusable, so an app can add its own behaviour (thumbnails on hover, chapter marks) the same way.

## Accessibility

The timeline announces the time: "Timeline, 12:34 of 44:00". The skip buttons announce "Back 10 seconds" and "Forward 10 seconds", Play/Pause its current action.

## Theme tokens

`colors.background` (scrims at 70%), `foreground` (thumb, track at 30%), `mutedForeground` (times), `ring` (played part, focus ring), and the [Button](/components/button) tokens; `typography.lg`, `sm`; `spacing.xs`, `md`, `lg`, `xl`; `radius.sm`, `full`; `focus.ringWidth`; `motion.duration`, `motion.easing` (fade).
