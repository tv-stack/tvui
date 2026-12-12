---
title: OTP Input
description: "A styled one-time-code field: a row of cells for sign-in codes, PINs and TV pairing codes."
group: Component
order: 31
---

`OtpInput` takes a short code one character per cell: the code sent to a phone to sign in, a parental-control PIN, a code to pair a TV with an account. It is the theme's cells with a label above and help or an error below; the cell with the caret shows the focus ring. It is built on the base [OTP Input](/base/otp-input).

On a TV the field is one focus stop. The remote's digit keys fill the cells in order, Backspace goes back and OK opens the on-screen keyboard. On a phone a tap opens the digit keyboard, and a code pasted (or offered by the keyboard from an SMS) fills every cell at once. `onComplete` hears the code once the last cell is filled, so it can be checked with no extra button.

## Import

```tsx
import { OtpInput } from "@tvui-kit/component";
```

## Usage

<tv-preview name="component/otp-input/usage"></tv-preview>

```tsx
<OtpInput label="Verification code" />;
```

### Controlled and length

`length` sets the number of cells (6 by default). `value` and `onValueChange` hold the code in your state:

<tv-preview name="component/otp-input/controlled"></tv-preview>

```tsx
const [code, setCode] = createSignal("");

<OtpInput label="Code" length={4} value={code()} onValueChange={setCode} />;
```

### Masked

`masked` shows a dot in each filled cell, for a PIN; the announcer does not read it out:

<tv-preview name="component/otp-input/masked"></tv-preview>

```tsx
<OtpInput label="PIN" length={4} masked defaultValue="12" />;
```

### Groups and letters

`groups` splits the cells (`3` makes 6 cells 3 and 3; `[4, 4]` names each group), with a wider gap between groups and `separator` drawn in it. `mode="alphanumeric"` takes letters and digits, upper-cased, for a pairing or activation code:

<tv-preview name="component/otp-input/groups"></tv-preview>

```tsx
<List orientation="vertical" gap={32}>
  <OtpInput label="Code" length={6} groups={3} />
  <OtpInput
    label="Activation code"
    length={8}
    groups={4}
    mode="alphanumeric"
    separator="-"
  />
</List>;
```

### Sizes

`size` takes the cells and the type from the theme's `sm`, `md` (default) and `lg` scale:

<tv-preview name="component/otp-input/sizes"></tv-preview>

```tsx
<List orientation="vertical" gap={24}>
  <OtpInput size="sm" label="Small" length={4} />
  <OtpInput label="Medium (default)" length={4} />
  <OtpInput size="lg" label="Large" length={4} />
</List>;
```

### Help, error and disabled

`description` is help below the cells. `error` turns the cell borders red and shows its message in place of the help. `disabled` dims the field and takes no focus:

<tv-preview name="component/otp-input/states"></tv-preview>

```tsx
<List orientation="vertical" gap={24}>
  <OtpInput label="Code" length={4} description="Sent to +84 ••• 123" />
  <OtpInput
    label="Code"
    length={4}
    defaultValue="1234"
    error="That code is not right"
  />
  <OtpInput label="Code" length={4} defaultValue="12" disabled />
</List>;
```

### Verify and resend

Check the code in `onComplete`. `clearOnFocus` empties the field each time it takes focus, so after a wrong code the person comes back to empty cells. A resend button with a countdown is app state:

<tv-preview name="component/otp-input/verify"></tv-preview>

```tsx
const [status, setStatus] = createSignal("Enter the code we sent");
const [wrong, setWrong] = createSignal(false);
const [left, setLeft] = createSignal(30);
const timer = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
onCleanup(() => clearInterval(timer));

const check = async (code: string) => {
  const ok = await api.verify(code);
  setWrong(!ok);
  setStatus(ok ? "Verified" : "Wrong code, try again");
};

<List orientation="vertical" gap={24}>
  <OtpInput label="Code" clearOnFocus error={wrong()} onComplete={check} />
  <Box direction="row" gap={24} align="center">
    <Button disabled={left() > 0} onPress={() => (setLeft(30), api.resend())}>
      {left() > 0 ? `Resend in ${left()} s` : "Resend code"}
    </Button>
    <Text>{status()}</Text>
  </Box>
</List>;
```

## Props

Every [base OTP Input](/base/otp-input#props) prop except `invalid`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | | Text above the cells, also announced. |
| `description` | `string` | | Help below the cells. |
| `error` | `string \| boolean` | | Red cell borders, and the message below in place of `description`. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Cell and type size from the theme's scale. |
| `separator` | `string` | | Drawn between groups. |
| `length` | `number` | `6` | The number of cells. |
| `value`, `defaultValue` | `string` | | The code, controlled or initial. |
| `onValueChange` | `(code: string) => void` | | Each change. |
| `onComplete` | `(code: string) => void` | | The last cell is filled. |
| `mode` | `"numeric" \| "alphanumeric"` | `"numeric"` | What a cell takes. |
| `masked` | `boolean` | `false` | Dots in place of the characters. |
| `groups` | `number \| number[]` | | Cells per group. |
| `clearOnFocus` | `boolean` | `false` | Empties the code on each focus. |
| `disabled`, `readOnly` | `boolean` | `false` | |
| `look` | `OtpInputLook` | from the theme | Overrides the cells' look. |
| `renderCell` | `(cell: OtpCellState) => Element` | | Draws inside a cell. |

`otpInputLook(theme, size)` returns the look the field uses, to start a look of your own from.

## States

| State | Look |
| --- | --- |
| idle | Cells in `colors.surface` with a 2 px `colors.border`. |
| focused | The cell with the caret gets the `focus.ringWidth` ring in `colors.ring`; an empty one shows a caret bar. |
| error | Cell borders `colors.destructive`, the message in `colors.destructive`. |
| disabled | 40% opacity. |

## Focus and remote keys

| Key | Action |
| --- | --- |
| **0**–**9** (letters when alphanumeric) | Fills the cell at the caret and moves on. |
| **Backspace** | Clears the cell at the caret, or the one before, and goes back. |
| **Left** / **Right** | Moves the caret; at the first or last cell, moves focus. |
| **Enter** / OK | Opens the on-screen keyboard. |
| **Back** | Closes the keyboard when open; otherwise not consumed. |
| **Up** / **Down** | Move focus. |
| **Home** / **End**, **Delete** | The first cell, the first empty one; clears the cell at the caret. |

The caret never goes past the first empty cell. Focus puts it there (or empties the code with `clearOnFocus`).

While the pointer is in use under an adapter that hides the focus look (`focusVisible` under `@tvui-kit/adapter-solidtv`), the active cell's ring and caret is not drawn either. The focus stays where it is, and the next key draws it again (see [Host components](/base/host#the-focus-look-under-the-pointer)).

## Mouse and pointer

With [`usePointer`](/base/pointer) running, hover marks the field, and a press focuses it, puts the caret on the cell under the pointer and opens the keyboard.

## Touch

A tap opens the digit keyboard (a text keyboard when alphanumeric). A pasted code fills the cells from the caret, digits from any script read as 0–9 and other characters dropped, so `"123 456"` pastes whole.

## Accessibility

On focus the announcer reads `"Code, one-time code, 4 of 6 entered, 1 2 3 4"`, or `"Code, one-time code, 6 characters"` when it is empty; a masked code reads only how much is entered.

## Adapters

Works on every adapter that has `Focusable`'s `onKeyDown` and `onPointerDown`; the on-screen keyboard and paste need the adapter's text entry, which `@tvui-kit/adapter-solidtv` provides.

## Theme tokens

`colors.surface`, `border`, `ring`, `foreground`, `mutedForeground`, `destructive`; `typography.fontFamily`, `sm` (label, help), `sm`/`md`/`lg` (cells, at 1.25× the font size); `spacing.sm` (cell height), `xs` (gap), `lg` (group gap); `radius.md`; `focus.ringWidth`.
