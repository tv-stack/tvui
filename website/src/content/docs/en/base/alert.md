---
title: Alert
description: An unstyled alert that is spoken when it appears, closes with Back, and can close by itself.
group: Base
order: 20
---

`Alert` is an unstyled alert: a message that needs the user's attention (an update is ready, a payment failed, an item was saved), shown in the layout rather than over it. It is spoken when it appears. `AlertAction` is a Button inside it: Back on one closes the alert, and `closes` makes a press close it too. With `duration` it closes by itself, and the countdown waits while the user is on one of its actions. `createAlert` is the state without any element, for an alert of your own.

## Import

```tsx
import {
  Alert,
  AlertAction,
  createAlert,
  useAlert,
  type AlertCloseReason,
} from "@tvui-kit/base";
```

## Usage

An alert is a [Box](/base/host#box): lay out its message and actions as you like. Put the actions in a [List](/base/list) so the remote moves between them. Press OK on Restart or Later, or Back on either, then Show again:

<tv-preview name="base/alert/usage"></tv-preview>

```tsx
const [open, setOpen] = createSignal(true);

<Alert
  open={open()}
  onOpenChange={setOpen}
  label="Update ready. Restart to install version 2.4."
  direction="column"
  align="start"
  gap={20}
  padding={28}
  color="#171717ff"
  border={{ width: 2, color: "#404040ff" }}
  radius={12}
>
  <Text fontSize={28}>Update ready. Restart to install version 2.4.</Text>
  <List gap={16} autofocus>
    <AlertAction label="Restart" closes onPress={restart} style={look}>
      <Text fontSize={28}>Restart</Text>
    </AlertAction>
    <AlertAction label="Later" closes style={look}>
      <Text fontSize={28}>Later</Text>
    </AlertAction>
  </List>
</Alert>;
```

Without `open`, an alert is uncontrolled: it shows from the start (`defaultOpen`) and hides itself when it closes. With `open`, it only reports through `onOpenChange` and `onClose`, and you decide. Nothing is drawn while it is closed, so the space it took goes back to the layout; keep a fixed height around it if the layout must not move.

### Closing by itself

With `duration`, an alert closes after that many milliseconds on screen, for a passing message like "Saved". The countdown pauses while one of its actions has focus or the pointer, so the user can still reach Undo, and resumes when they leave. Press Save, then move to Undo or away:

<tv-preview name="base/alert/duration"></tv-preview>

```tsx
<Alert
  open={open()}
  onOpenChange={setOpen}
  duration={4000}
  label="Saved to your list"
  direction="row"
  align="center"
  gap={24}
>
  <Text fontSize={28}>Saved to your list</Text>
  <AlertAction label="Undo" closes onPress={undo} style={look}>
    <Text fontSize={28}>Undo</Text>
  </AlertAction>
</Alert>;
```

### Why it closed

`onClose` receives the reason: `"action"` (an action with `closes`), `"back"` (Back or Escape on an action), `"timeout"` (`duration` ran out) or `"close"` (`close()` from `useAlert`):

```tsx
<Alert
  duration={5000}
  onClose={(reason) => reason === "timeout" && log("missed")}
>
  …
</Alert>;
```

### An alert of your own

`createAlert(props)` gives the state of an alert without drawing anything: `open()`, `close(reason)`, `hold(key, on)` to pause the countdown and `dismissible()`. Inside an `Alert`, `useAlert()` returns the same state, so any control of yours can close it:

```tsx
function CloseLink() {
  const alert = useAlert();
  return <Button onPress={() => alert?.close()}>…</Button>;
}
```

## Props

### Alert

Every [`Box`](/base/host#box) prop, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | | Controlled visibility. When set, the alert closes only through `onOpenChange`. |
| `defaultOpen` | `boolean` | `true` | Initial visibility when uncontrolled. Read once. |
| `onOpenChange` | `(open: boolean) => void` | | Called with `false` when the alert asks to close. |
| `onClose` | `(reason: AlertCloseReason) => void` | | Called with the reason when it asks to close. |
| `duration` | `number` | | Closes by itself after this many milliseconds on screen. Paused while an action has focus or the pointer. |
| `dismissible` | `boolean` | `true` | Back or Escape on an action closes it. |
| `label` | `string` | | Spoken each time the alert appears. |
| `assertive` | `boolean` | `false` | Interrupts what the screen reader is saying, for an urgent alert. |

### AlertAction

Every [Button](/base/button#props) prop, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `closes` | `boolean` | `false` | Closes the alert after `onPress`, with the reason `"action"`. |

Outside an alert, `AlertAction` is a plain Button.

### createAlert and useAlert

| Name | Type | Description |
| --- | --- | --- |
| `createAlert(props)` | `(props: AlertStateProps) => AlertState` | The state of an alert, for one of your own. Call it during setup. |
| `useAlert()` | `() => AlertState \| null` | The alert around the caller, or `null`. |
| `state.open` | `() => boolean` | Whether it shows. |
| `state.close` | `(reason?: AlertCloseReason) => void` | Asks it to close (`"close"` by default). |
| `state.hold` | `(key: object, on: boolean) => void` | Pauses the countdown while any key holds it. |
| `state.dismissible` | `() => boolean` | Whether Back closes it. |

## States

| State | Look |
| --- | --- |
| open | Drawn, and spoken as `label`. |
| closed | Nothing drawn. |
| counting down | Unchanged; the countdown has no look of its own. |
| paused | While an action has focus or the pointer. |

## Focus and remote keys

- The alert itself takes no focus; its actions do. Give the actions' List `autofocus` for an alert the user must answer, and leave it out for a passing one, so focus stays where the user is.
- Left and Right (or Up and Down) move between actions, as in any [List](/base/list).
- OK presses the focused action. With `closes`, the alert closes after `onPress`.
- Back or Escape on an action closes the alert (`"back"`), unless `dismissible={false}`. Back elsewhere goes on to the screen as usual.
- When an alert with focus closes, move focus somewhere that makes sense (the control that opened it, or the next item).

## Mouse and pointer

With [`usePointer`](/base/pointer), an action works like any Button: hovering it marks it and, with the adapter's `hover`, pauses the countdown, and a click focuses and presses it. Touch taps press it too.

## Accessibility

- `label` is spoken each time the alert opens, queued after what is being read. Set `assertive` for an error that must interrupt.
- Name each action by what it does (`"Restart"`, `"Undo"`), not `"OK"`.
- Give a closing alert time to be read: 4 seconds or more, and longer for long text. The countdown waits while the user is on it.
- Do not use an alert for a question that blocks the screen; use a dialog.

## Adapters

Works on every adapter: a box, buttons, the announcer and timers.

## Theme tokens

None: pass the look as props. The [styled Alert](/components/alert) uses the theme.
