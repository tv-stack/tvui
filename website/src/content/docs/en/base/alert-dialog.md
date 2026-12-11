---
title: Alert Dialog
description: An unstyled dialog for a question that needs an answer, announced at once, not closed by a press outside.
group: Base
order: 17
---

`AlertDialog` is a [Dialog](/base/dialog) for a question that must be answered before anything else: deleting, signing out, leaving. It differs in two defaults: a press outside does not close it (`closeOnPressOutside` is `false`), and its title and description are spoken at once, interrupting what is being said (`urgent` is `true`). Back still closes it, as a cancel. You give it its look and its buttons; put the safe choice first and give it the focus.

## Import

```tsx
import { AlertDialog, useOverlay, type AlertDialogProps } from "@tvui-kit/base";
```

## Usage

<tv-preview name="base/alert-dialog/usage"></tv-preview>

```tsx
function Answer(props: {
  children: string;
  onPress: () => void;
  autofocus?: boolean;
}) {
  const dialog = useOverlay();
  return (
    <Button
      autofocus={props.autofocus}
      label={props.children}
      onPress={() => (props.onPress(), dialog.close())}
    >
      <Text>{props.children}</Text>
    </Button>
  );
}

<AlertDialog
  title="Delete this profile?"
  description="Its watch history and lists are removed."
  width={760}
  onClose={(reason) => reason !== "close" && setAnswer(`Dismissed (${reason})`)}
  trigger={(dialog) => (
    <Button label="Delete profile" onPress={dialog.open}>
      <Text>Delete profile</Text>
    </Button>
  )}
>
  <Text>Delete this profile?</Text>
  <List gap={24}>
    <Answer autofocus onPress={() => setAnswer("Kept")}>
      Cancel
    </Answer>
    <Answer onPress={() => setAnswer("Deleted")}>Delete</Answer>
  </List>
</AlertDialog>;
```

`onClose(reason)` tells an answer (`"close"`, from a button) from Back (`"back"`).

## Props

Every [Dialog](/base/dialog#props) prop, with these defaults changed:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `closeOnPressOutside` | `boolean` | `false` | A press outside does nothing. |
| `urgent` | `boolean` | `true` | The title and description are spoken at once. |

## States

As [Dialog](/base/dialog#states).

## Focus and remote keys

As [Dialog](/base/dialog#focus-and-remote-keys): the arrows stay inside, Back closes it with `"back"` unless `closeOnBack` is `false`, and focus goes back when it closes. Put `autofocus` on the safe button, so a stray **OK** does no harm.

## Mouse and pointer

Presses and hover reach its content only; a press outside is ignored unless `closeOnPressOutside` is set.

## Touch

A tap inside goes to its content; a tap outside is ignored.

## Accessibility

The title and description are spoken at once, interrupting, then the focused button announces itself. Write the title as the question and the buttons as the answers (`"Delete"`, not `"Yes"`).

## Adapters

As [Dialog](/base/dialog#adapters): `Overlay` and `FocusScope`.

## Theme tokens

None.
