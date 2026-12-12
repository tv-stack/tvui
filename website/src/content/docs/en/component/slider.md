---
title: Slider
description: A styled slider for a value or a range, for volume, seeking, settings and filters.
group: Component
order: 27
---

`Slider` picks a number on a range by moving a thumb along a track: a volume, a seek position, a brightness, a price range. A label and the value sit above the track, which fills up to the value in `colors.primary`. With two values it is a range slider with two thumbs. It is built on the base [Slider](/base/slider).

On a TV the slider is one focus stop. The arrows along it change the value (held, they speed up), and the arrows across it move focus on, so a column of sliders is browsed with Up and Down and each one is set with Left and Right.

## Import

```tsx
import { Slider } from "@tvui-kit/component";
```

## Usage

<tv-preview name="component/slider/usage"></tv-preview>

```tsx
<Slider label="Volume" defaultValue={40} />;
```

### Change and commit

`onValueChange` is called with every new value: each key step, and all the way through a drag. `onValueCommit` is called once a change is done: a pointer released, a key pressed, or a held key let go. Show the position from the first and seek the video from the second. `largeStep` sets how many steps Page Up and Page Down take, and how fast a held key can go:

<tv-preview name="component/slider/events"></tv-preview>

```tsx
const [position, setPosition] = createSignal(754);
const time = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

<Slider
  label="Episode 4"
  width={1200}
  max={2580}
  value={position()}
  formatValue={time}
  largeStep={30}
  onValueChange={(v) => setPosition(v as number)}
  onValueCommit={(v) => player.seek(v as number)}
/>;
```

### Range

Give two values to get two thumbs. **OK** switches the thumb the arrows move, and the announcer says which. A pointer press takes the nearer thumb. `minGap` keeps the ends apart; the thumbs never cross:

<tv-preview name="component/slider/range"></tv-preview>

```tsx
const [price, setPrice] = createSignal<SliderValue>([20, 80]);

<Slider
  label="Price"
  defaultValue={[20, 80]}
  minGap={10}
  formatValue={(v) => `$${v}`}
  onValueChange={setPrice}
/>;
```

### Vertical

`orientation="vertical"` puts the maximum at the top; Up and Down change it, and Left and Right move focus, so a row of them reads like an equalizer:

<tv-preview name="component/slider/vertical"></tv-preview>

```tsx
<List orientation="horizontal" gap={48}>
  {["60", "230", "910", "3.6k", "14k"].map((band, i) => (
    <Slider
      orientation="vertical"
      height={360}
      label={band}
      min={-12}
      max={12}
      defaultValue={[2, 4, 0, -3, 5][i]}
      formatValue={(v) => `${v} dB`}
    />
  ))}
</List>;
```

### Steps, decimals and negative ranges

`step` sets the distance between values, counted from `min`; values are kept free of float noise (`0.1 + 0.2` is `0.3`). `min` and `max` may be negative. `step={0}` allows any value:

<tv-preview name="component/slider/steps"></tv-preview>

```tsx
<List orientation="vertical" gap={40}>
  <Slider
    label="Opacity"
    min={0}
    max={1}
    step={0.05}
    defaultValue={0.8}
    formatValue={(v) => `${Math.round(v * 100)}%`}
  />
  <Slider
    label="Temperature"
    min={-10}
    max={40}
    step={0.5}
    defaultValue={21.5}
    formatValue={(v) => `${v} °C`}
  />
</List>;
```

### Marks

`marks` draws a tick at each value, with a label under it:

<tv-preview name="component/slider/marks"></tv-preview>

```tsx
<Slider
  label="Playback speed"
  min={0.5}
  max={2}
  step={0.25}
  defaultValue={1}
  width={720}
  formatValue={(v) => `${v}x`}
  marks={[0.5, 1, 1.5, 2].map((v) => ({ value: v, label: `${v}x` }))}
/>;
```

### Logarithmic scale

`scale="log"` gives small values more of the track, for ranges that span orders of magnitude. `min` must be above 0:

<tv-preview name="component/slider/scale"></tv-preview>

```tsx
<Slider
  label="Bitrate"
  scale="log"
  min={100}
  max={50000}
  step={100}
  defaultValue={4000}
  formatValue={(v) => `${v} kbps`}
/>;
```

### Sizes

`size` sets the track's thickness and the thumb's size: 6 and 24, 8 and 32 (default), 12 and 40 pixels:

<tv-preview name="component/slider/sizes"></tv-preview>

```tsx
<List orientation="vertical" gap={40}>
  <Slider size="sm" label="Small" defaultValue={30} />
  <Slider size="md" label="Medium (default)" defaultValue={50} />
  <Slider size="lg" label="Large" defaultValue={70} />
</List>;
```

### Color

`color` paints the filled part and the thumb's outline:

<tv-preview name="component/slider/color"></tv-preview>

```tsx
<List orientation="vertical" gap={40}>
  <Slider label="Brightness" color="#facc15ff" defaultValue={65} />
  <Slider label="Bass" color="#22c55eff" defaultValue={[30, 70]} />
</List>;
```

### Disabled

<tv-preview name="component/slider/disabled"></tv-preview>

```tsx
<List orientation="vertical" gap={40}>
  <Slider label="Volume" defaultValue={40} />
  <Slider label="Balance (disabled)" disabled defaultValue={50} />
</List>;
```

## Props

Every [base Slider](/base/slider) prop except its look props, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | | Text above the track, also announced. |
| `value` | `number \| [number, number]` | | Controlled value; two numbers make a range. |
| `defaultValue` | `number \| [number, number]` | `min` | Initial value when uncontrolled. |
| `onValueChange` | `(value: SliderValue) => void` | | Every new value: each key step, continuously while dragging. |
| `onValueCommit` | `(value: SliderValue) => void` | | A change is done: a release, a key, a held key let go. |
| `min`, `max` | `number` | `0`, `100` | The range. |
| `step` | `number` | `1` | Distance between values, from `min`; `0` allows any. |
| `largeStep` | `number` | `10` | Steps per Page Up / Page Down, and the most a held key moves at once. |
| `minGap` | `number` | `0` | A range's ends stay this far apart. |
| `scale` | `"linear" \| "log"` | `"linear"` | How values spread along the track. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Read once. |
| `marks` | `{ value: number; label?: string }[]` | | Ticks on the track, with labels. |
| `formatValue` | `(value: number) => string` | `String` | How a value is shown and spoken. |
| `showValue` | `boolean` | `true` with a `label` | The value at the end of the label row. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Track thickness and thumb size. |
| `width` | `number` | `640` | Width of a horizontal slider. |
| `height` | `number` | `320` | Track length of a vertical slider. |
| `color` | `Color` | `colors.primary` | The filled part. |
| `disabled` | `boolean` | `false` | 40% opacity, no focus, no keys, no pointer. |
| `sliderRef` | `(slider: SliderState) => void` | | The slider's state and actions; see [`createSlider`](/base/slider#createsliderprops-announce). |

## States

| State | Look |
| --- | --- |
| idle | Track `colors.muted`, filled part `colors.primary`, thumbs `colors.primaryForeground` with a 3 px `colors.primary` outline. Label `colors.mutedForeground`. |
| focused | The active thumb keeps its size (it grows only with a theme `focus.scale` above 1), its outline becomes the `focus.ringWidth` ring in `colors.ring` and its center fills; the label turns `colors.foreground`. |
| dragging | The dragged thumb looks focused. |
| disabled | 40% opacity. |

## Focus and remote keys

| Key | Horizontal | Vertical |
| --- | --- | --- |
| **Right** / **Up** | Right: one step up. Up: moves focus. | Up: one step up. Right: moves focus. |
| **Left** / **Down** | Left: one step down. Down: moves focus. | Down: one step down. Left: moves focus. |
| **Page Up** / **Page Down** | `largeStep` steps. | The same. |
| **Home** / **End** | To `min` / `max`. | The same. |
| **Enter** / OK | Range: switches the thumb the keys move. | The same. |
| **Back** | Not consumed. | The same. |

Held, an arrow speeds up: one step at a time for its first repeats, then 2, then 5, then `largeStep` steps at a time. The arrows along the slider are taken even at an end, so a held key does not carry focus off it. Each step calls `onValueChange`; a single press calls `onValueCommit` at once, and a held key calls it a quarter of a second after it is let go.

While the pointer is in use under an adapter that hides the focus look (`focusVisible` under `@tvui-kit/adapter-solidtv`), the active thumb's look and the label's brighter color is not drawn either. The focus stays where it is, and the next key draws it again (see [Host components](/base/host#the-focus-look-under-the-pointer)).

## Mouse and pointer

With [`usePointer`](/base/pointer) running:

- **Hover** shows the slider's hover look; the focus stays where it is. A press focuses it.
- **Press** anywhere on the track jumps the nearer thumb there; **drag** moves it, past the ends too (it stops at `min` and `max`). **Release** calls `onValueCommit`.
- While a drag is held, hover does not mark other components.
- **Disabled:** a disabled slider ignores hover and presses.

## Touch

- **Tap** on the track moves the nearer thumb there; **drag** moves it, and the page does not scroll while the finger is on the slider.
- A press the platform cancels (a system gesture) puts the value back where it was.

## Accessibility

On focus the announcer reads the label, the role and the value through `formatValue`: `"Volume, slider, 40"`, or for a range `"Price, range slider, $20 to $80, adjusting maximum"`. Each key step speaks the new value at once (interrupting), so holding a key reads where it is.

## Adapters

Works on every adapter that has `Focusable`'s `onKeyDown` and pointer handlers (`onPointerDown`, `onPointerMove`, `onPointerUp`). Under `@tvui-kit/adapter-solidtv`, mouse and touch drags go to the slider and a touch drag does not scroll the page; key repeat comes from the platform.

## Theme tokens

`colors.foreground`, `mutedForeground`, `muted`, `primary`, `primaryForeground`, `ring`; `typography.fontFamily`, `sm` (label, value, mark labels); `spacing.xs`; `focus.ringWidth`, `scale`; `motion.duration`, `easing` (the thumb's growth).
