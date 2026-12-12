---
title: Popover
description: A styled panel that opens next to the button that opened it, for quick choices and details.
group: Component
order: 29
---

`Popover` is a small panel that opens next to what opened it, over the app, without dimming it: a list of audio tracks under the Audio button, quick picture settings, a menu of actions for a poster, a few lines of explanation. It places itself on the side you ask for and flips to the other side when the screen has no room. It is built on the base [Popover](/base/popover).

On a TV the remote moves into the popover when it opens and stays there; **Back** closes it and focus returns to its button. A mouse or a touch outside it closes it too.

## Import

```tsx
import { Popover, useOverlay } from "@tvui-kit/component";
```

## Usage

`trigger` draws its button and gets `open`, `close`, `toggle`, `openAt` and `opened`. A choice inside closes it with `useOverlay()`:

<tv-preview name="component/popover/usage"></tv-preview>

```tsx
const [audio, setAudio] = createSignal("English");

function Choice(props: { children: string }) {
  const popover = useOverlay();
  return (
    <Button
      variant="ghost"
      width={392}
      onPress={() => (setAudio(props.children), popover.close())}
    >
      {props.children}
    </Button>
  );
}

<Popover
  title="Audio"
  trigger={(p) => <Button onPress={p.toggle}>Audio</Button>}
>
  <List orientation="vertical" gap={8}>
    {["English", "French", "Spanish", "Audio description"].map((a) => (
      <Choice>{a}</Choice>
    ))}
  </List>
</Popover>;
```

### Placement

`side` puts it below (the default), above, left or right of its button, and `align` lines up its start, center or end with the button's (default `"start"`). Without room on that side, it flips to the other one, then is kept on the screen:

<tv-preview name="component/popover/placement"></tv-preview>

```tsx
<List gap={24}>
  <Popover
    side="bottom"
    align="start"
    trigger={(p) => <Button onPress={p.toggle}>bottom start</Button>}
  >
    <Text>Below, start edges lined up</Text>
  </Popover>
  <Popover
    side="top"
    align="end"
    trigger={(p) => <Button onPress={p.toggle}>top end</Button>}
  >
    <Text>Above, end edges lined up</Text>
  </Popover>
  <Popover
    side="right"
    align="center"
    trigger={(p) => <Button onPress={p.toggle}>right center</Button>}
  >
    <Text>To the right, centered</Text>
  </Popover>
</List>;
```

`offset` is the gap to the button (12), `margin` the space it keeps from the screen's edges (24), and `flip={false}` keeps the side you asked for.

### Quick settings

Any content works: switches, sliders, a short form. `closeButton` adds a × next to the title:

<tv-preview name="component/popover/quickSettings"></tv-preview>

```tsx
<Popover
  title="Picture"
  closeButton
  trigger={(p) => <Button onPress={p.toggle}>Picture</Button>}
>
  <List orientation="vertical" gap={8}>
    <Switch label="HDR" defaultPressed />
    <Switch label="Motion smoothing" />
  </List>
</Popover>;
```

### Context menu

`openAt(x, y)` opens it at a point on the stage rather than next to the trigger: the place a right click (or a long press of a menu key) happened. With the remote, **OK** opens the same menu beside the poster:

<tv-preview name="component/popover/contextMenu"></tv-preview>

```tsx
<Popover
  width={360}
  trigger={(p) => (
    <Focusable
      label="The Expanse poster"
      width={240}
      height={340}
      onPress={() => p.open()}
      onContextMenu={(e) => (p.openAt(e.x, e.y), true)}
    >
      <Poster />
    </Focusable>
  )}
>
  <List orientation="vertical" gap={8}>
    <Choice>Play</Choice>
    <Choice>Add to my list</Choice>
    <Choice>Details</Choice>
  </List>
</Popover>;
```

Right clicks need the adapter's `rightClick` module.

### Information

A popover can hold text only. Its content still takes the focus, so **Back** closes it:

<tv-preview name="component/popover/info"></tv-preview>

```tsx
<Popover
  title="About HDR"
  width={560}
  trigger={(p) => <Button onPress={p.toggle}>What is HDR?</Button>}
>
  <Text width={512}>
    High dynamic range shows brighter highlights and deeper shadows on TVs that
    support it.
  </Text>
</Popover>;
```

### Controlled

`open` and `onOpenChange(open, reason)` put the app in charge:

<tv-preview name="component/popover/controlled"></tv-preview>

```tsx
const [open, setOpen] = createSignal(false);

<Popover
  open={open()}
  onOpenChange={setOpen}
  title="Controlled"
  trigger={(p) => (
    <Button onPress={p.toggle}>{open() ? "Close" : "Open"}</Button>
  )}
>
  <Done />
</Popover>;
```

### Boundary

`boundary` is the rectangle it must stay in (the whole stage by default): a pane, a part of the screen. Here a popover asked for the right side stays in the left pane:

<tv-preview name="component/popover/boundary"></tv-preview>

```tsx
<Popover
  side="right"
  boundary={{ x: 160, y: 120, width: 600, height: 840 }}
  margin={16}
  width={520}
  trigger={(p) => <Button onPress={p.toggle}>Kept in the pane</Button>}
>
  <Text width={472}>
    Without room on the right, it stays inside the left pane.
  </Text>
</Popover>;
```

`onPlacement({ x, y, side, arrow })` reports where it went: the side after a flip and where along its edge the button's center is, to draw an arrow.

### Styling

Box props on the popover style its panel; `animated={false}` shows it without fading:

<tv-preview name="component/popover/styling"></tv-preview>

```tsx
const theme = useTheme();

<Popover
  color={theme.colors.primary}
  border={{ width: 0, color: theme.colors.primary }}
  radius={theme.radius.sm}
  animated={false}
  trigger={(p) => <Button onPress={p.toggle}>Styled</Button>}
>
  <Text color={theme.colors.primaryForeground}>
    Primary fill, small corners.
  </Text>
</Popover>;
```

## Props

Every [base Popover](/base/popover#props) prop is accepted, with these additions:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `(control: PopoverTriggerControl) => Element` | | Draws what opens it; `control` has `open()`, `close()`, `toggle()`, `openAt(x, y)` and `opened()`. |
| `title` | `string` | | A heading at the top. |
| `closeButton` | `boolean` | `false` | A × button beside the title. |
| `side` | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` | The side of the button it opens on. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | How it lines up with the button along that side. |
| `offset` | `number` | `12` | The gap between it and the button. |
| `flip` | `boolean` | `true` | Goes to the other side when this one has no room. |
| `boundary` | `{ x, y, width, height }` | the stage | The rectangle it stays in. |
| `margin` | `number` | `24` | Space kept from the boundary's edges. |
| `width` | `number` | `480` | Its width; the height follows the content. |
| `anchor` | `HostNode` | the focused node | What it opens next to. |
| `open`, `defaultOpen`, `onOpenChange` | | | Controlled or uncontrolled open state. |
| `closeOnBack`, `closeOnPressOutside` | `boolean` | `true` | What closes it. |
| `onBeforeClose`, `onClose` | `(reason) => …` | | As for [Dialog](/components/dialog#unsaved-changes). |
| `onPlacement` | `(placement) => void` | | Where it went: `{ x, y, side, arrow }`. |
| `animated` | `boolean` | `true` | Fades in and out with the theme's motion. |

## States

| State | Look |
| --- | --- |
| open | A panel filled `colors.surface`, 2px `colors.border` border, `radius.lg` corners, `spacing.md` padding, no scrim. |
| opening, closing | Fades over the theme's `motion.duration`. |

## Focus and remote keys

| Key | Action |
| --- | --- |
| **OK** / **Enter** | On the trigger: opens it (or closes it, with `toggle`). Inside: presses the focused item. |
| **Up** / **Down** / **Left** / **Right** | Move within the popover; they never leave it. |
| **Back** / **Escape** | Closes it; focus returns to the trigger. |

## Mouse and pointer

With [`usePointer`](/base/pointer) running, hover marks what is under the pointer inside it, a click focuses and presses, and a click anywhere outside closes it (unless `closeOnPressOutside` is `false`). A click on the trigger while it is open closes it rather than opening it again. A right click with `openAt` opens it at the pointer.

## Touch

A tap presses an item; a tap outside closes it.

## Accessibility

Focus moves into the popover when it opens: its `title` is announced (or `announce`, for one without a title), then the focused item announces itself. When it closes, focus returns to the trigger, which announces itself again.

## Adapters

It needs `Overlay`, `FocusScope` and `bounds` (where the button is on the stage) from the adapter: the `overlay` and `focusScope` modules of `@tvui-kit/adapter-solidtv` (bounds are built in). `rightClick` adds right clicks for `openAt`, `hover` reports the pointer passing over a focusable (`onHover`).

## Theme tokens

`colors.surface`, `surfaceForeground`, `mutedForeground`, `border`, `ring`, `muted`; `typography.fontFamily`, `sm`, `md`, `lg`; `spacing.xs`, `sm`, `md`; `radius.sm`, `lg`, `full`; `focus.ringWidth`, `scale`; `motion.duration`, `easing`.
