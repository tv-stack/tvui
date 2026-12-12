---
title: Notification
description: Styled toasts that report what happened in a corner of the screen, then go by themselves.
group: Component
order: 31
---

A notification, or toast, is a short message in a corner of the screen that says something happened (a download finished, a profile was removed, the connection dropped) and goes away by itself after a few seconds. It never takes the focus from what the user is doing, unless you ask. A toast can carry an action (Undo, Retry), a progress bar, a title and a type with its color: info, success, warning or error. It is built on the base [Notification](/base/notification).

You make a **toaster** once, put one `Toaster` in the app to draw it, and call `toaster.show(...)` from anywhere: a key handler, a fetch's callback, a timer.

## Import

```tsx
import { Toaster, createToaster } from "@tvui-kit/component";
```

## Usage

<tv-preview name="component/notification/usage"></tv-preview>

```tsx
// Once, shared by the app:
export const toaster = createToaster();

// Once, in the app's root:
<Toaster toaster={toaster} />;

// Anywhere:
<Button onPress={() => toaster.show("Added to My list")}>
  Add to My list
</Button>;
```

### Types

`info`, `success`, `warning` and `error` show a toast with that type: a bar in its color before the text. Errors and warnings are spoken at once, interrupting:

<tv-preview name="component/notification/types"></tv-preview>

```tsx
<List gap={24}>
  <Button onPress={() => toaster.info("A new episode is out.")}>info</Button>
  <Button onPress={() => toaster.success("Download complete.")}>success</Button>
  <Button onPress={() => toaster.warning("The connection is slow.")}>
    warning
  </Button>
  <Button onPress={() => toaster.error("Playback failed. Try again.")}>
    error
  </Button>
</List>;
```

### Title

A `title` goes above the message, larger:

<tv-preview name="component/notification/title"></tv-preview>

```tsx
toaster.success("Season 2 is ready to watch offline.", {
  title: "Download complete",
});
```

### Duration

A toast goes after 5 seconds; `duration` sets another time, `false` keeps it until it is closed. The countdown waits while the focus or the pointer is on the toast. The toaster's own `duration` sets the default for all of them:

<tv-preview name="component/notification/duration"></tv-preview>

```tsx
toaster.show({ message: "Two seconds", duration: 2000 });
toaster.show({ message: "Five seconds (default)" });
toaster.warning("Stays until closed", { duration: false });
```

### Placement

A toast shows top right by default. `placement` puts it in another corner or in the middle of the top or bottom edge, per toast or for the toaster. At most `max` toasts (3) show in each place; the newest go on top and the others wait:

<tv-preview name="component/notification/placement"></tv-preview>

```tsx
const toaster = createToaster({ placement: "bottom-center", max: 2 });

toaster.show({ message: "Top left", placement: "top-left" });
```

`"top-left"`, `"top-center"`, `"top-right"`, `"bottom-left"`, `"bottom-center"` and `"bottom-right"`. On a TV, keep away from where the video's subtitles are drawn.

### Action

`action` adds a button: Undo, Retry, View. Pressing it runs `onPress` and closes the toast, unless `onPress` returns `false`:

<tv-preview name="component/notification/action"></tv-preview>

```tsx
toaster.show({
  message: "Removed from Continue watching",
  action: { label: "Undo", onPress: () => restore(title) },
});
```

A toast does not take the focus, so with the remote alone its action is out of reach. Use an action as a shortcut, never as the only way to do something, or give the toast the focus (next).

### Asking for an answer

`focus: true` moves the focus into the toast when it shows, for a question the user may want to answer right away. **Back** closes it and gives the focus back; it goes by itself after its duration like any other:

<tv-preview name="component/notification/focus"></tv-preview>

```tsx
toaster.show({
  title: "Continue on this TV?",
  message: "You were watching on your phone.",
  duration: 10000,
  focus: true,
  action: { label: "Continue", onPress: () => resume() },
  onDismiss: (reason) => log(reason),
});
```

`onDismiss(reason)` says how it went: `"timeout"`, `"user"` (Back, the ×, its action) or `"app"` (`toaster.dismiss`).

### Pressing the toast

`onPress` makes the whole toast a button, for a mouse or a touch: a click on it opens what it is about:

<tv-preview name="component/notification/clickable"></tv-preview>

```tsx
toaster.info("Tap or click to open it.", {
  title: "New episode",
  onPress: () => openEpisode(),
});
```

### Progress and updates

`update(id, changes)` changes a toast on screen: its message, its type, its `progress` (0 to 1, drawn as a bar), its duration. Give the toast an `id` to update it, and `dismissible: false` to hide its × while the work runs:

<tv-preview name="component/notification/progress"></tv-preview>

```tsx
const id = toaster.show({
  id: "download",
  title: "Downloading Episode 4",
  progress: 0,
  duration: false,
  dismissible: false,
});

download.onProgress = (p) =>
  toaster.update(id, { progress: p, message: `${Math.round(p * 100)}%` });
download.onDone = () =>
  toaster.update(id, {
    type: "success",
    title: "Episode 4 downloaded",
    progress: undefined,
    duration: 4000,
    dismissible: true,
  });
```

Showing a toast with the `id` of one on screen replaces it rather than adding another.

### Your own look

`render(toast, control)` draws each toast your own way; `control` has `dismiss()`, `act()`, `left()` (milliseconds left) and `shown()`:

<tv-preview name="component/notification/custom"></tv-preview>

```tsx
const toaster = createToaster({ placement: "bottom-center" });

<Toaster
  toaster={toaster}
  width={360}
  render={(toast) => (
    <Box
      direction="row"
      justify="center"
      align="center"
      width={360}
      padding={[16, 24]}
      radius={999}
      color={theme.colors.foreground}
    >
      <Text color={theme.colors.background}>{toast.message ?? ""}</Text>
    </Box>
  )}
/>;
```

The default look is `ToastCard`, exported to reuse inside a `render` of your own.

## API

### `createToaster(options?)`

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `placement` | `ToastPlacement` | `"top-right"` | Where its toasts show. |
| `max` | `number` | `3` | Toasts shown at once in each place; the rest wait. |
| `duration` | `number \| false` | `5000` | Milliseconds a toast stays. |

It returns a store:

| Member | Description |
| --- | --- |
| `show(toast \| message)` | Shows a toast and returns its id. |
| `info`, `success`, `warning`, `error` | `(message, options?) => id`: a toast of that type. |
| `update(id, changes)` | Changes a toast on screen. |
| `dismiss(id?, reason?)` | Takes a toast away, or all of them. |
| `toasts()` | Every toast, shown and waiting. |

### A toast

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `message` | `string` | | The text. |
| `title` | `string` | | Above the message. |
| `type` | `"neutral" \| "info" \| "success" \| "warning" \| "error"` | `"neutral"` | Its color and how urgently it is spoken. |
| `content` | `Element` | | More content under the message. |
| `duration` | `number \| false` | the toaster's | Milliseconds it stays; `false` until closed. |
| `placement` | `ToastPlacement` | the toaster's | Where it shows. |
| `action` | `{ label, onPress }` | | A button; `onPress` returning `false` keeps the toast. |
| `onPress` | `() => void` | | A press on the toast itself. |
| `onDismiss` | `(reason) => void` | | It went: `"timeout"`, `"user"` or `"app"`. |
| `dismissible` | `boolean` | `true` | Shows a × button. |
| `progress` | `number` | | 0 to 1: a progress bar. |
| `focus` | `boolean` | `false` | Takes the focus when it shows. |
| `id` | `string` | generated | To update it, or replace it by showing it again. |

### `Toaster` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `toaster` | `ToasterStore` | | Required: what to draw. |
| `render` | `(toast, control) => Element` | `ToastCard` | Draws a toast. |
| `width` | `number` | `560` | Width of a toast. |
| `gap` | `number` | `spacing.sm` | Space between toasts. |
| `margin` | `number` | `spacing.xl` | Space from the screen's edges. |
| `layer` | `number` | `20` | Its layer: above dialogs, below nothing of the kit's. |

## States

| State | Look |
| --- | --- |
| shown | A card filled `colors.surface`, `radius.lg`, a 2px `colors.border` border, a bar in the type's color before the text (`colors.info`, `success`, `warning`, else blue, green and amber; `destructive` for errors; none for neutral). It fades in over `motion.duration`. |
| focus inside | The focused button (or the text, with `onPress`) shows the `colors.ring` ring; the countdown waits. |
| progress | A bar under the message, `colors.muted` filled with the type's color (`colors.primary` for neutral). |

## Focus and remote keys

Toasts take no focus unless `focus` is set; the remote keeps moving through the app as if they were not there.

| Key | With focus in a toast |
| --- | --- |
| **OK** / **Enter** | Presses the focused part: the text (with `onPress`), the action or the ×. |
| **Left** / **Right** | Moves between them. |
| **Back** / **Escape** | Closes the toast and gives the focus back to where it was. |

## Mouse and pointer

With [`usePointer`](/base/pointer) running, a toast's action and × take hover and clicks; a toast with `onPress` takes a click anywhere on it. While the focus is on a toast (after a click) its countdown waits, and it gives the focus back when it closes. Toasts take only the space they cover: the app around them takes the pointer as usual.

## Touch

A tap presses the action, the × or a toast with `onPress`.

## Accessibility

Every toast is spoken when it shows: `"Error"` or `"Warning"` for those types, then its title and its message, such as `"Error, Playback failed. Try again."`. Errors and warnings interrupt what is being said; the others wait their turn. An update is not spoken again, so a progress bar does not chatter: show a new toast for a result that matters. A toast with an action reads its label when the action takes focus.

A message that the user must act on should be a [Dialog](/components/dialog) or an [Alert Dialog](/components/alert-dialog), not a toast that goes by itself.

## Adapters

It needs `Overlay` and `FocusScope` from the adapter: the `overlay` and `focusScope` modules of `@tvui-kit/adapter-solidtv`.

## Theme tokens

`colors.surface`, `surfaceForeground`, `mutedForeground`, `border`, `ring`, `muted`, `primary`, `destructive`, and the optional `info`, `success`, `warning`; `typography.fontFamily`, `sm`, `md`; `spacing.xs`, `sm`, `md`, `xl`; `radius.sm`, `lg`, `full`; `focus.ringWidth`; `motion.duration`, `easing`.
