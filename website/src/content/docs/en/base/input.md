---
title: Input
description: An unstyled text field, and the text-field state to build your own.
group: Base
order: 15
---

`Input` is an unstyled text field: a focus stop that edits text when the user presses Enter or clicks it. It draws the value, the placeholder, a blinking caret and the selection, scrolls to keep the caret in view, and takes text from the remote, a keyboard, the platform's on-screen keyboard, the mouse and touch: a tap edits, a drag or a long press selects. You give it its look. `createTextField` is the same state and behavior without any element, for a field drawn your own way.

The editing rules themselves (moving by character and word, deleting, filters, formats, undo, line wrapping) are plain functions in `@tvui-kit/core` with no Solid in them: `editText`, `textKeyAction`, `filterEdit`, `applyFormat`, `wrapLines` and the history helpers.

## Import

```tsx
import {
  Input,
  createTextField,
  type InputProps,
  type TextField,
  type TextFieldProps,
} from "@tvui-kit/base";
```

## Usage

The examples give the field one look so its frame and focus show:

<tv-preview name="base/input/usage"></tv-preview>

```tsx
<Input
  label="Name"
  placeholder="Enter your name"
  fontSize={30}
  textColor="#fafafaff"
  placeholderColor="#a3a3a3ff"
  caretColor="#3b82f6ff"
  style={{
    width: 720,
    padding: [12, 20],
    color: "#262626ff",
    radius: 12,
    border: { width: 2, color: "#404040ff" },
    $focus: { border: { width: 4, color: "#3b82f6ff" } },
  }}
/>;
```

Controlled, the owner holds the value (`field` below stands for the look above):

<tv-preview name="base/input/controlled"></tv-preview>

```tsx
const [name, setName] = createSignal("Grace");

<List orientation="vertical" gap={24}>
  <Input label="Name" value={name()} onValueChange={setName} style={field} />
  <Text>{`${name().length} characters`}</Text>
</List>;
```

Masked, for a password: every character is drawn as `maskChar`, and copy and cut are refused. Click anywhere in it to place the caret:

<tv-preview name="base/input/masked"></tv-preview>

```tsx
<Input label="Password" masked defaultValue="password123" style={field} />;
```

Several lines: Enter breaks the line and the text wraps at the field's width. The field shows `rows` lines and grows to `maxRows`, then scrolls:

<tv-preview name="base/input/multiline"></tv-preview>

```tsx
<Input
  label="Notes"
  multiline
  rows={2}
  maxRows={5}
  defaultValue="Enter breaks the line; the field grows up to five lines."
  style={{ ...field, width: 900 }}
/>;
```

### Your own field on `createTextField`

A four-digit PIN drawn as boxes. The field state handles the keys, the platform keyboard, the filter and the value; the view only draws:

<tv-preview name="base/input/custom"></tv-preview>

```tsx
function Pin(props: TextFieldProps & { label: string }) {
  const measure = useMeasureText();
  const pin = createTextField(
    merge(props, { maxLength: 4, pattern: /^\d*$/, inputMode: "numeric" }),
    {
      measure: (t) => measure(t, { fontSize: 40 }),
      width: () => 0,
      lineHeight: () => 52,
      rows: () => 1,
      maskChar: () => "•",
    },
  );
  return (
    <Focusable
      label={`${props.label}, ${pin.value().length} of 4 digits`}
      direction="row"
      gap={16}
      onPress={() => pin.startEditing()}
      onKeyDown={pin.onKeyDown}
      onPointerDown={() => (pin.startEditing(), true)}
      onFocusChange={pin.onFocusChange}
    >
      <Repeat count={4}>
        {(i) => (
          <Box width={72} height={88} justify="center" align="center">
            <Text fontSize={40}>{pin.value()[i] ?? ""}</Text>
          </Box>
        )}
      </Repeat>
    </Focusable>
  );
}
```

## Props

`Input` accepts every [Focusable](/base/host#focusable) prop except `children`, `onPress`, `onKeyDown`, `onPointerDown`, `onPointerMove` and `onPointerUp` (`label`, `disabled`, `autofocus`, `onFocusChange`, `style`, `width`, `padding` and the rest), every `createTextField` prop below, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `prefix`, `suffix` | `Element` | | Drawn inside the field, before and after the text. |
| `fontFamily` | `string` | adapter's | The text's font. |
| `fontSize` | `number` | `30` | The text's size. |
| `lineHeight` | `number` | `fontSize * 4 / 3` | Height of a line, and of a one-line field's text area. |
| `textColor` | `Color` | adapter's | The value's color. |
| `placeholderColor` | `Color` | | The placeholder's color. |
| `caretColor` | `Color` | | The caret's color. |
| `selectionColor` | `Color` | | The selection's highlight, behind the text. |
| `handleColor` | `Color` | `caretColor` | The selection handles a touch selection shows below the text. |
| `caretWidth` | `number` | `3` | The caret's width. |
| `caretBlink` | `number \| false` | `500` | Milliseconds per blink phase, or `false` for a steady caret. |
| `maskChar` | `string` | `"•"` | What a masked value is drawn with. |
| `rows` | `number` | `3` | Lines a multi-line field shows. |
| `maxRows` | `number` | `rows` | A multi-line field grows with its text up to this many lines, then scrolls. |
| `invalid` | `boolean` | `false` | Announces the value as invalid. |
| `description` | `string` | | Announced after the value: a hint, or what is wrong. |
| `fieldRef` | `(field: TextField) => void` | | Receives the field's state and actions. |

Without `height`, a field is as tall as its lines plus its vertical padding.

### `createTextField(props, view, options?)`

The state and behavior of a text field, without any element. Call it inside a component. `props` (`TextFieldProps`, which `Input` takes too):

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `string` | Controlled value. The field changes only when you update it from `onValueChange`. |
| `defaultValue` | `string` | Initial value when uncontrolled. |
| `onValueChange` | `(value, unformatted) => void` | Every edit; with a `format`, the second argument is the value without it. |
| `placeholder` | `string` | Shown while the value is empty. |
| `disabled` | `boolean` | No focus, no edits. |
| `readOnly` | `boolean` | Caret and selection, can be copied from, refuses edits. |
| `masked` | `boolean` | A password: drawn masked, copy and cut refused, a password keyboard. |
| `maxLength` | `number` | Typed and pasted text is cut to fit. Counts characters as people see them, so an emoji is one. |
| `pattern` | `RegExp` | Every value must match it (test the whole value: `/^\d*$/`); an edit that breaks it is refused. |
| `allow` | `(value) => boolean` | An edit that makes it false is refused. |
| `format` | `string \| NumberFormat` | Shapes the value as it is typed: `9` a digit, `A` a letter, `*` a letter or digit, `\` makes the next character literal, the rest is inserted for you; or `{ type: "number", separator?, decimal?, decimals?, negative? }`. |
| `inputMode` | `"text" \| "numeric" \| "decimal" \| "email" \| "tel" \| "url" \| "search"` | The on-screen keyboard to ask for. Default: from `format`, else `"text"`. |
| `multiline` | `boolean` | Several lines: Enter breaks the line, Up and Down move between lines. |
| `clearOnEscape` | `boolean` | Back or Escape clears a value before it ends editing. |
| `onSubmit` | `(value) => void` | Enter while editing one line (Ctrl+Enter with several); editing then ends. |
| `onEditingChange` | `(editing) => void` | Editing starts or ends. |
| `onPaste` | `(text) => boolean \| void` | Pasted text before it is inserted; return `true` to insert nothing. |

`view` (`TextFieldView`) tells the field how its text is laid out: `measure(text)` the width of a run of text in the field's font (from [`useMeasureText`](/base/host#services)), `width()` the width of the text area (0 when it never scrolls), `lineHeight()`, `rows()` lines shown at once, `maskChar()` and an optional `margin()` kept between the caret and the edge when it scrolls. `options.caretBlink` is an accessor for the blink phase in milliseconds, or `false`.

It returns a `TextField`:

| Member | Description |
| --- | --- |
| `value()`, `selection()`, `editing()` | The value, the selection (`{ anchor, focus }`, string indexes) and whether it is editing. |
| `display()`, `lines()` | The value as drawn (masked or not), and in lines (`{ start, end, text }`). |
| `rows()` | Lines to show: a multi-line field's height in lines. |
| `caret()`, `selectionRects()` | The caret's rectangle and the selection's, one per line, in content coordinates. |
| `scroll()` | `{ x, y }` to move the content by, to keep the caret in view. |
| `caretOn()` | Whether a blinking caret is in its visible phase. |
| `startEditing(selection?)`, `stopEditing()` | Starts editing (the caret at the end, or the selection) and ends it. |
| `setValue(value)`, `select(selection?)` | Sets the value as an undoable edit (a clear button), and selects a range or everything. |
| `handles()` | `{ start, end }`, the caret's rectangle at each end of a selection made by touch, in content coordinates, or `null`: where to draw the selection handles. |
| `onKeyDown`, `onPointerDown`, `onPointerMove`, `onPointerUp`, `onFocusChange` | Handlers for the `Focusable` that holds the field. The pointer handlers take the point in the text area's coordinates (subtract the padding and the prefix). |

## States

| State | When |
| --- | --- |
| `$focus` | The field has focus, editing or not. |
| `$disabled` | `disabled` is true. |

Editing has no state of its own: style it from `onEditingChange`, or read `editing()` through `fieldRef`.

## Focus and remote keys

When the field has focus but is not editing, the arrow keys move focus, and the field is a stop like a button.

| Key | Not editing | Editing |
| --- | --- | --- |
| **Enter** / OK | Starts editing, the caret at the end. | One line: `onSubmit`, then ends editing. Several lines: breaks the line; Ctrl+Enter submits. |
| **Back** / **Escape** | Not consumed: the app gets it. | Ends editing, keeping the value (with `clearOnEscape`, clears it first). |
| **Left** / **Right** | Moves focus. | Moves the caret. |
| **Up** / **Down** | Moves focus. | One line: moves focus, and editing ends. Several lines: moves between lines, keeping the caret's column; past the first or last line moves focus. |
| A character | Starts editing and types it. | Replaces the selection with it. |
| **Backspace**, **Delete** | | Deletes the character (or the selection) before or after the caret. |

With a keyboard: Shift+arrows, Shift+Home and Shift+End select; Ctrl or Alt with the arrows, Backspace and Delete works by word; Home and End go to the line's edges, Ctrl+Home and Ctrl+End to the value's; Ctrl+A selects all; Ctrl+Z, Ctrl+Y and Ctrl+Shift+Z undo and redo (typing is undone a run at a time); Ctrl+C, Ctrl+X and Ctrl+V use the clipboard. Cmd stands in for Ctrl on a Mac, where Cmd with the arrows goes to the edges. Tab is left to the app.

## Mouse and pointer

With [`usePointer`](/base/pointer) running:

- **Hover** moves focus to the field.
- **Press** focuses it, starts editing and places the caret at the character under the pointer, scrolled or wrapped.
- **Drag** selects from where the press started to the pointer, either way; past the field's edge it selects to the start or the end, and a one-line field scrolls with it.
- **Shift+click** extends the selection from its anchor.
- **Double click** selects a word (all of a masked value), and dragging on from it extends the selection a whole word at a time. **Triple click** selects all.
- **Disabled:** a disabled field ignores hover, presses and touches.

While a drag is held, hover does not move focus to other components.

## Touch and selection

On a phone or a touch screen, with [`usePointer`](/base/pointer) running:

- **Tap** focuses the field, starts editing with the caret under the finger, and opens the on-screen keyboard. The field opens the platform's text entry while the tap is being handled, which is when iOS Safari and Android Chrome allow a keyboard to come up. A tap on a field that is already editing moves the caret.
- **Double tap** selects a word; **triple tap** selects all.
- **Long press** (half a second, `LONG_PRESS` in milliseconds) selects the word under the finger, the whole value in a masked field, and shows a **selection handle** at each end. Keep the finger down and drag to extend the selection; lifting it starts editing with that selection.
- **Handles:** drag one to move that end of the selection; the other end stays. A key, typed text or a mouse press hides them. Draw them with `handleColor`, or from `handles()` in a field of your own.
- **Scrolling:** a finger that moves before the long press is a scroll. The page scrolls and the field changes nothing.

The selection is kept in step with the platform's text entry, so the on-screen keyboard's and the system's copy, cut and paste act on it, and the field's own clipboard keys work as before.

## Accessibility

On focus the announcer reads the label, the kind of field, the state and the value, then `invalid` and the `description`: `"Name, text field, Ada"`, `"Password, password field, 11 characters"` (a masked value is never read), `"Notes, text area, read only, empty"`. An empty field reads its placeholder. Starting to edit announces `"Editing"`.

## Adapters

`Input` needs three things from the adapter beyond the host components: `Focusable`'s `onKeyDown` and pointer handlers (`onPointerDown`, then `onPointerMove` and `onPointerUp` for a press it takes), a `Box`'s `onLayout` (to fit the text between a prefix and a suffix), and `measureText`. With `openTextInput` as well, editing opens the platform's text entry: the field hands it the value and selection, and takes back what the on-screen keyboard, an input method (composing text, such as Vietnamese or Korean) or a paste puts in it. An adapter returns `null` where there is no such thing, and the field takes keys alone, with a clipboard of its own.

`@tvui-kit/adapter-solidtv` measures with the renderer's font metrics and opens a hidden, transparent DOM `<input>` (a `<textarea>` for several lines) with the asked-for `inputmode`, which brings up the on-screen keyboard on TVs and phones. It maps the remote's Back keys (webOS `GoBack` 461, Tizen `XF86Back` 10009) to `"Back"`. Its pointer hands mouse and touch presses, moves and releases to the field, keeps a selection drag from scrolling the page, and stops the app's canvas from zooming on a double tap or showing the browser's long-press menu.

## Theme tokens

None.
