---
title: OTP Input
description: "An unstyled one-time-code field: a row of cells, one character each, for sign-in and pairing codes."
group: Base
order: 21
---

`OtpInput` is an unstyled one-time-code field: a row of cells that take one character each, for a sign-in code, a PIN or a TV pairing code. It is one focus stop. Typing fills the cells and moves on, Backspace goes back, and Left and Right move the caret, then focus once at an end. OK, a click or a tap opens the platform's keyboard (digits for a numeric code), and a paste fills the cells from the caret. `onComplete` hears the code once the last cell is filled.

The cells are drawn from `look`; `renderCell` draws your own.

## Import

```tsx
import { OtpInput, type OtpInputLook, type OtpCellState } from "@tvui-kit/base";
```

## Usage

<tv-preview name="base/otp-input/usage"></tv-preview>

```tsx
<OtpInput label="Code" length={6} />;
```

### Look

`look` sets the cells' size, gap, colors, borders and font. With `groups`, `groupGap` widens the gap between groups and `separator` draws a character in it:

<tv-preview name="base/otp-input/look"></tv-preview>

```tsx
<OtpInput
  label="Code"
  length={6}
  groups={3}
  look={{
    cellWidth: 64,
    cellHeight: 80,
    radius: 40,
    cellColor: "#1e1b4bff",
    borderColor: "#312e81ff",
    activeColor: "#a855f7ff",
    separator: "-",
    fontSize: 40,
  }}
/>;
```

### Your own cells

`renderCell` draws inside each cell, from its `index`, `char`, whether it has the caret (`active`) and whether the field has focus. Here a PIN shows dots and a bar under the caret:

<tv-preview name="base/otp-input/cells"></tv-preview>

```tsx
<OtpInput
  label="PIN"
  length={4}
  masked
  look={{
    cellColor: "#00000000",
    borderWidth: 0,
    activeBorderWidth: 0,
    gap: 24,
    cellWidth: 40,
  }}
  renderCell={(cell) => (
    <Box direction="column" align="center" gap={8}>
      <Box
        width={20}
        height={20}
        radius={10}
        color={cell.char ? "#fafafaff" : "#404040ff"}
      />
      <Box
        width={32}
        height={4}
        radius={2}
        color={cell.active ? "#3b82f6ff" : "#00000000"}
      />
    </Box>
  )}
/>;
```

### A label of your own

The base field draws no label: `label` is only announced. Put a `Text` above it:

<tv-preview name="base/otp-input/label"></tv-preview>

```tsx
<Box direction="column" gap={16}>
  <Text fontSize={26} color="#a3a3a3ff">
    Enter the 4-digit code
  </Text>
  <OtpInput label="Code" length={4} onComplete={(code) => verify(code)} />
</Box>;
```

## Props

Every [Focusable](/base/host#focusable) prop except `children`, `onKeyDown` and `onPointerDown`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `length` | `number` | `6` | The number of cells. |
| `value` | `string` | | Controlled code. |
| `defaultValue` | `string` | `""` | Initial code when uncontrolled. |
| `onValueChange` | `(code: string) => void` | | Each change. |
| `onComplete` | `(code: string) => void` | | The last cell is filled. |
| `mode` | `"numeric" \| "alphanumeric"` | `"numeric"` | What a cell takes. Letters are upper-cased. |
| `masked` | `boolean` | `false` | Cells show `maskChar`; the code is not read out. |
| `groups` | `number \| number[]` | | Cells per group: `3` splits 6 cells 3 and 3, `[4, 4]` is two groups of 4. |
| `clearOnFocus` | `boolean` | `false` | The code is cleared each time the field takes focus, for a code to type again. |
| `readOnly` | `boolean` | `false` | Shows the code; no typing. |
| `invalid` | `boolean` | `false` | Cell borders in `invalidColor`. |
| `look` | `OtpInputLook` | | The cells' look, below. |
| `renderCell` | `(cell: OtpCellState) => Element` | | Draws inside a cell: gets `index`, `char`, `active` and `focused`. |

### `OtpInputLook`

| Key | Default | Description |
| --- | --- | --- |
| `cellWidth`, `cellHeight` | `56`, `72` | A cell's size. |
| `gap`, `groupGap` | `12`, `gap * 3` | Space between cells, between groups. |
| `fontFamily`, `fontSize` | the default font, `36` | The characters. |
| `textColor`, `cellColor` | `#fafafaff`, `#262626ff` | The characters, the cells. |
| `borderColor`, `activeColor`, `invalidColor` | `#525252ff`, `#3b82f6ff`, `#ef4444ff` | A cell's border, the cell with the caret (and the caret), an invalid code. |
| `borderWidth`, `activeBorderWidth` | `2`, `3` | Border widths. |
| `radius` | `12` | Cell corners. |
| `separator` | | Drawn between groups. |
| `maskChar` | `"•"` | A masked character. |

The code logic is in `@tvui-kit/core`, with no Solid in it: `otpInsert`, `otpBackspace`, `otpDelete`, `otpMove`, `otpChars`, `otpAccepts`, `otpGroups` and `otpLabel`.

## States

| State | When |
| --- | --- |
| `$focus` | The field has focus (on `style`); the cell with the caret also gets `activeColor`. |
| `$disabled` | `disabled` is true. |
| invalid | `invalid`: borders in `invalidColor`. |

## Focus and remote keys

| Key | Action |
| --- | --- |
| **Enter** / OK | Opens the platform's keyboard. |
| **Back** / **Escape** | Closes the keyboard when open; otherwise not consumed. |
| A digit (a letter too when alphanumeric) | Fills the cell at the caret and moves on; on the last cell it stays. |
| **Backspace** | Clears the cell at the caret, or when it is empty the cell before, and goes back. |
| **Delete** | Clears the cell at the caret; the cells after it move up. |
| **Left** / **Right** | Moves the caret; at the first or the last cell, moves focus. |
| **Home** / **End** | The first cell, the first empty one. |
| **Up** / **Down** | Not consumed: they move focus. |

The caret never goes past the first empty cell, so a code is always typed in order. On focus the caret goes to the first empty cell; with `clearOnFocus` the code is cleared.

While the pointer is in use under an adapter that hides the focus look (`focusVisible` under `@tvui-kit/adapter-solidtv`), the active cell's border and caret (and `active` and `focused` in `renderCell`) is not drawn either. The focus stays where it is, and the next key draws it again (see [Host components](/base/host#the-focus-look-under-the-pointer)).

## Mouse and pointer

With [`usePointer`](/base/pointer) running, hover marks the field. A press focuses it, puts the caret on the cell under the pointer (or the first empty one, if that is earlier) and opens the keyboard.

## Touch

A tap does what a press does, and the keyboard shows digits for a numeric code. A code pasted from a message, or offered by the phone's keyboard from an SMS, fills the cells from the caret: `"123 456"` and `"１２３４５６"` paste as `123456`, and other characters are dropped.

## Accessibility

On focus the announcer reads `"<label>, one-time code, 4 of 6 entered, 1 2 3 4"`, or `"6 characters"` when it is empty. A masked code is not read out, only how much of it is entered.

## Adapters

Needs `Focusable`'s `onKeyDown` and `onPointerDown`, and the text entry from `useTextInput` for the on-screen keyboard and paste. Under `@tvui-kit/adapter-solidtv` the platform keyboard is a hidden input, so phones and the browser's paste work.

## Theme tokens

None.
