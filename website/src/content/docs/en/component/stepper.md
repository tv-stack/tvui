---
title: Stepper
description: The styled steps of a flow, in a row or a column.
group: Component
order: 54
---

`Stepper` is the [base Stepper](/base/stepper) in the theme's look: a round indicator per step (`secondary` once complete, `primary` on the current step, outlined ahead, `destructive` on an error), the label and description beside or under it, and lines that fill in with `primary` as the user moves on. By default it only shows progress; with `interactive` the steps are focus stops that go back to a step already done.

## Import

```tsx
import { Stepper, type StepItem } from "@tvui-kit/component";
```

## Usage

<tv-preview name="component/stepper/usage"></tv-preview>

```tsx
const steps: StepItem[] = [
  { label: "Account" },
  { label: "Plan" },
  { label: "Payment" },
  { label: "Done" },
];

<Stepper steps={steps} current={step()} />;
```

### A wizard

The flow's own buttons move it on; with `interactive`, the user can also go back to a step already reached with the arrows and OK, or a click.

<tv-preview name="component/stepper/wizard"></tv-preview>

```tsx
const [current, setCurrent] = createSignal(1);

<List orientation="vertical" gap={48}>
  <Stepper
    interactive
    steps={steps}
    current={current()}
    onCurrentChange={setCurrent}
  />
  <List>
    <Button
      variant="secondary"
      disabled={current() === 0}
      onPress={() => setCurrent((c) => c - 1)}
    >
      Back
    </Button>
    <Button
      autofocus
      disabled={current() === steps.length - 1}
      onPress={() => setCurrent((c) => c + 1)}
    >
      Next
    </Button>
  </List>
</List>;
```

### Descriptions, vertical

<tv-preview name="component/stepper/descriptions"></tv-preview>

```tsx
<Stepper
  orientation="vertical"
  defaultCurrent={2}
  connectorLength={32}
  steps={[
    {
      label: "Pair the remote",
      description: "Hold OK and Back for 3 seconds",
    },
    { label: "Connect to Wi-Fi", description: "Home network" },
    { label: "Sign in", description: "Scan the code with your phone" },
    { label: "Pick your apps", description: "You can change them later" },
  ]}
/>;
```

### Labels below, and an error

`labelPlacement="bottom"` centers each label under its indicator. A step with `error` is drawn in `destructive` with `"!"` and announced as needing attention.

<tv-preview name="component/stepper/labelsBelow"></tv-preview>

```tsx
<Stepper
  labelPlacement="bottom"
  defaultCurrent={2}
  steps={[
    { label: "Cart" },
    { label: "Delivery", description: "Tomorrow" },
    { label: "Payment", error: true, description: "Card declined" },
    { label: "Confirm" },
  ]}
/>;
```

### Sizes

<tv-preview name="component/stepper/sizes"></tv-preview>

```tsx
<List orientation="vertical" gap={40}>
  <Stepper size="sm" steps={steps} defaultCurrent={2} />
  <Stepper size="md" steps={steps} defaultCurrent={2} />
  <Stepper size="lg" steps={steps.slice(0, 3)} defaultCurrent={1} />
</List>;
```

### Steps in any order

`linear={false}` lets the user choose any enabled step, for a profile set up in any order. A disabled step is skipped.

<tv-preview name="component/stepper/nonLinear"></tv-preview>

```tsx
<Stepper
  autofocus
  interactive
  linear={false}
  steps={[
    { label: "Profile" },
    { label: "Avatar" },
    { label: "Parental controls", disabled: true },
    { label: "Language" },
  ]}
/>;
```

## Props

Every [base Stepper](/base/stepper#props) prop except `stepStyle`, `stepTransition`, `fontFamily`, `fontSize`, `textColor`, `descriptionColor`, `connectorColor` and `completeConnectorColor` is accepted (`steps`, `current`, `defaultCurrent`, `onCurrentChange`, `linear`, `orientation`, `interactive`, `autofocus`, `disabled`, `labelPlacement`, `indicator`, `content`, `connector`, `connectorLength`, `stepGap`, `stepWidth`, `connectorInset`, `words`), plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | The type scale and the indicators' size. |

## States

| State | Look |
| --- | --- |
| complete | Indicator on `colors.secondary` with its number; the line after it in `colors.primary`. |
| current | Indicator on `colors.primary` with `primaryForeground`; label in `colors.foreground`. |
| upcoming | Outlined indicator (2 px `colors.border`), label in `colors.mutedForeground`; the line in `colors.border`. |
| error | Indicator on `colors.destructive` with `"!"`; label in `colors.destructive`. |
| `$focus` (interactive) | `colors.surface` fill, the `focus.ringWidth` ring in `colors.ring`. No scale: the size stays the same, so nothing around it moves. A theme with `focus.scale` above 1 makes it grow ([Theme](/components/theme)). |
| `$disabled` | 40% opacity with `disabled`. |

## Focus and remote keys

Without `interactive` the stepper takes no focus. With it:

- **Left** / **Right** (Up / Down when vertical) move between the steps that can be chosen.
- **OK** makes the focused step current.
- Focus comes in on the current step.

While the pointer is in use under an adapter that hides the focus look (`focusVisible` under `@tvui-kit/adapter-solidtv`), the focused step's look is not drawn either. The focus stays where it is, and the next key draws it again (see [Host components](/base/host#the-focus-look-under-the-pointer)).

## Mouse and pointer

With [`usePointer`](/base/pointer) running and `interactive`: **hover** marks a step that can be chosen and a **click** focuses it and makes it current.

## Touch

A **tap** works as a click.

## Accessibility

A step announces `"Step 2 of 4, Plan, current"`, then its description; statuses read `complete`, `current`, `not started` and `needs attention`. When the flow moves on, announce the new step with [`useAnnounce`](/base/host#services), since a stepper that is not interactive is not focused. `words` translates the announcement.

## Adapters

Works on every adapter: it is built only from [host components](/base/host) and theme tokens, and sizes the labels with `measureText`. Under `@tvui-kit/adapter-solidtv`, round indicators draw through @solidtv/solid's default shaders (`registerDefaultShaders`).

## Theme tokens

`colors.primary`, `primaryForeground`, `secondary`, `secondaryForeground`, `destructive`, `destructiveForeground`, `foreground`, `mutedForeground`, `border`, `surface`, `ring`; `typography.fontFamily`, `sm` (numbers, descriptions), `sm`, `md`, `lg` (labels by `size`); `spacing.xs`, `sm`, `xl` (the lines); `radius.md`, `full`; `focus.ringWidth`, `focus.scale`; `motion.duration`, `motion.easing`.
