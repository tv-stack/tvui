---
title: Slider
description: An unstyled slider for a value or a range, driven by the remote, the mouse and touch.
group: Base
order: 17
---

`Slider` is an unstyled slider: a track with one thumb for a value, or two for a range. It is one focus stop: the arrows along its orientation step the value, the arrows across it move focus on. A pointer press jumps the nearer thumb there and drags it. It draws a plain track, a filled part, ticks and round thumbs from the colors and sizes you pass, or thumbs of your own. `createSlider` is the same state without an element, for a slider of your own look.

## Import

```tsx
import {
  Slider,
  createSlider,
  type SliderState,
  type SliderValue,
} from "@tvui-kit/base";
```

## Usage

<tv-preview name="base/slider/usage"></tv-preview>

```tsx
const [volume, setVolume] = createSignal<SliderValue>(40);

<Slider
  label="Volume"
  defaultValue={40}
  onValueChange={setVolume}
  thumbFocusColor="#3b82f6ff"
/>;
```

### Range

Two values make two thumbs; **OK** switches the one the arrows move:

<tv-preview name="base/slider/range"></tv-preview>

```tsx
<Slider
  label="Year"
  min={1950}
  max={2025}
  defaultValue={[1990, 2010]}
  minGap={5}
  thumbFocusColor="#3b82f6ff"
  length={900}
/>;
```

### Vertical

<tv-preview name="base/slider/vertical"></tv-preview>

```tsx
<List orientation="horizontal" gap={64}>
  <Slider orientation="vertical" label="Left" length={360} defaultValue={70} />
  <Slider orientation="vertical" label="Right" length={360} defaultValue={55} />
</List>;
```

### Marks

<tv-preview name="base/slider/marks"></tv-preview>

```tsx
<Slider
  label="Text size"
  min={1}
  max={5}
  defaultValue={3}
  length={720}
  marks={["XS", "S", "M", "L", "XL"].map((label, i) => ({
    value: i + 1,
    label,
  }))}
/>;
```

### Your own thumb

`thumb` draws each thumb: it gets the thumb's `index`, `value`, `size`, and whether it is `active` (the slider has focus and the remote moves this thumb) or `dragging`:

<tv-preview name="base/slider/thumb"></tv-preview>

```tsx
<Slider
  label="Zoom"
  min={50}
  max={200}
  step={10}
  defaultValue={100}
  length={720}
  thumbSize={56}
  trackThickness={4}
  thumb={(t) => (
    <Box
      width={t.size}
      height={t.size}
      radius={12}
      color={t.active ? "#3b82f6ff" : "#404040ff"}
      direction="row"
      justify="center"
      align="center"
    >
      <Text fontSize={20}>{`${t.value}`}</Text>
    </Box>
  )}
/>;
```

## Props

Every [Focusable](/base/host#focusable) prop except `children`, `onPress`, `onKeyDown` and the pointer handlers, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| [number, number]` | | Controlled value; two numbers make a range. |
| `defaultValue` | `number \| [number, number]` | `min` | Initial value when uncontrolled. |
| `onValueChange` | `(value: SliderValue) => void` | | Every new value: each key step, continuously while dragging. |
| `onValueCommit` | `(value: SliderValue) => void` | | A change is done: a release, a key, a held key let go (250 ms after its last repeat). |
| `min`, `max` | `number` | `0`, `100` | The range. |
| `step` | `number` | `1` | Distance between values, from `min`; `0` allows any value. |
| `largeStep` | `number` | `10` | Steps per Page Up / Page Down, and the most a held key moves at once. |
| `minGap` | `number` | `0` | A range's ends stay this far apart. |
| `scale` | `"linear" \| "log"` | `"linear"` | `log` gives small values more of the track (needs `min > 0`). |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Read once. Vertical: maximum at the top. |
| `disabled` | `boolean` | `false` | No focus, no keys, no pointer. |
| `label` | `string` | | Announced with the value. |
| `formatValue` | `(value: number) => string` | `String` | How a value is spoken. |
| `length` | `number` | `600` | Length along the orientation, thumbs included. |
| `trackThickness` | `number` | `8` | |
| `thumbSize` | `number` | `32` | |
| `trackColor`, `rangeColor` | `Color` | `#404040ff`, `#3b82f6ff` | The track, and its filled part (from `min` to the value, or between a range's thumbs). |
| `thumbColor`, `thumbFocusColor` | `Color` | `#fafafaff`, `thumbColor` | A thumb, and the active one while the slider has focus. |
| `marks` | `SliderMark[]` | | `{ value, label? }`: a tick, and a label under it. |
| `markColor`, `labelColor`, `fontFamily`, `fontSize` | | `#a3a3a3ff`, `markColor`, the adapter's, `24` | The ticks and their labels. |
| `thumb` | `(props: SliderThumbProps) => Element` | | Draws a thumb your own way. |
| `sliderRef` | `(slider: SliderState) => void` | | Receives the state. |

### `createSlider(props, announce?)`

Takes the state props (`value`, `defaultValue`, `onValueChange`, `onValueCommit`, `min`, `max`, `step`, `largeStep`, `minGap`, `scale`, `orientation`, `disabled`) and returns a `SliderState`:

| Member | Description |
| --- | --- |
| `value()`, `thumbs()`, `ratios()` | The value, each thumb's value, and each thumb's place along the track (0 to 1). |
| `active()`, `setActive(thumb)` | The thumb the remote moves and a press drags. |
| `dragging()` | A pointer is dragging a thumb. |
| `setValue(value)` | Sets it as a key would: snapped, `onValueChange`, then `onValueCommit`. |
| `onKeyDown(event)` | The arrows along the orientation, Page Up / Down, Home, End; true when it took the key. |
| `press(ratio)`, `drag(ratio)`, `release(canceled?)` | A pointer at a place along the track (0 to 1). |
| `switchThumb()` | A range's OK. |

`announce` is called with the new value after each key step. The value logic (snapping, steps, ranges that never cross, the log scale, key repeat) is in `@tvui-kit/core`: `snapToStep`, `stepBy`, `valueToRatio`, `ratioToValue`, `rangeKeySteps`, `repeatSteps`, `moveThumb`, `nearestThumb`, `sliderLabel`. It has no Solid in it.

## States

| State | When |
| --- | --- |
| `$focus` | The slider has focus. |
| `$disabled` | `disabled` is true. |

The thumb the remote moves, and a thumb being dragged, are passed to `thumb` as `active` and `dragging`.

## Focus and remote keys

| Key | Action |
| --- | --- |
| **Right** / **Left** (horizontal), **Up** / **Down** (vertical) | One step up or down. Held, it speeds up to `largeStep` steps at a time. Taken at the ends too. |
| The other two arrows | Not consumed: they move focus. |
| **Page Up** / **Page Down** | `largeStep` steps. |
| **Home** / **End** | To `min` / `max`. |
| **Enter** / OK | A range: switches the active thumb. |

While the pointer is in use under an adapter that hides the focus look (`focusVisible` under `@tvui-kit/adapter-solidtv`), the active thumb's `thumbFocusColor` (and `active` in `thumb`) is not drawn either. The focus stays where it is, and the next key draws it again (see [Host components](/base/host#the-focus-look-under-the-pointer)).

## Mouse and pointer

With [`usePointer`](/base/pointer) running, hover marks the slider. A press focuses it, takes the nearer thumb (between two on the same spot, the one that can move that way), jumps it there and follows the drag beyond the slider's bounds; the release calls `onValueCommit`. A touch drag keeps the page from scrolling. A press the platform cancels restores the value it started from.

## Accessibility

On focus the announcer reads `"<label>, slider, <value>"`, or `"<label>, range slider, <from> to <to>, adjusting maximum"`, then `"disabled"`. Each key step speaks the new value of the active thumb, interrupting.

## Adapters

Needs `Focusable`'s `onKeyDown` (with `repeat` for held keys) and its pointer handlers, and `measureText` to center mark labels. Every adapter of the kit has them.

## Theme tokens

None.
