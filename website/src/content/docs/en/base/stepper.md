---
title: Stepper
description: The unstyled steps of a flow, joined by lines, and the step state to build your own.
group: Base
order: 34
---

`Stepper` shows where the user is in a flow of several steps (sign-up, setting up a TV, checking out): each step an indicator and a label, the steps before the current one complete, joined by lines that fill in as the user moves on. By default it only shows progress and takes no focus. With `interactive`, the steps become focus stops and OK or a click goes back to one already done (or to any, with `linear={false}`). A step can be marked as needing attention. You give it its look; [Stepper](/components/stepper) in `@tvui-kit/component` is the same steps in the theme's look.

`createStepper` is the step state alone. The statuses (`stepStatus`), the rule for which steps can be chosen (`canSelectStep`) and the announcement (`stepLabel`) are plain functions in `@tvui-kit/core`.

## Import

```tsx
import {
  Stepper,
  createStepper,
  type StepItem,
  type StepState,
  type StepperProps,
} from "@tvui-kit/base";
```

## Usage

<tv-preview name="base/stepper/usage"></tv-preview>

```tsx
const steps: StepItem[] = [
  { label: "Account" },
  { label: "Plan" },
  { label: "Payment" },
  { label: "Done" },
];

<Stepper
  steps={steps}
  defaultCurrent={1}
  textColor="#fafafaff"
  connectorColor="#404040ff"
  completeConnectorColor="#3b82f6ff"
/>;
```

The indicator shows the step's number (or its `icon`), and `"!"` on a step with `error`. `indicator`, `content` and `connector` draw your own.

### Going back to a step

With `interactive`, the steps are focus stops in a row. A linear stepper (the default) lets the user go back to a step already reached, not jump ahead; steps that cannot be chosen are skipped by the arrows. Controlled, the app's own buttons move it on:

<tv-preview name="base/stepper/interactive"></tv-preview>

```tsx
const [current, setCurrent] = createSignal(2);

<List orientation="vertical" gap={40}>
  <Stepper
    autofocus
    interactive
    steps={steps}
    current={current()}
    onCurrentChange={setCurrent}
    stepStyle={{
      direction: "row",
      align: "center",
      padding: [12, 20],
      radius: 12,
      border: { width: 0, color: "#3b82f6ff" },
      $focus: { border: { width: 4, color: "#3b82f6ff" } },
    }}
  />
  <List gap={24}>
    <Button label="Back" onPress={() => setCurrent((c) => c - 1)}>
      <Text fontSize={30}>Back</Text>
    </Button>
    <Button label="Next" onPress={() => setCurrent((c) => c + 1)}>
      <Text fontSize={30}>Next</Text>
    </Button>
  </List>
</List>;
```

`linear={false}` lets any enabled step be chosen, for a flow whose steps do not depend on each other.

### Vertical, with descriptions and an error

`orientation="vertical"` stacks the steps, with the lines between them under the indicators. A `description` is a second line; `error` marks a step that needs attention, whatever the current step.

<tv-preview name="base/stepper/vertical"></tv-preview>

```tsx
<Stepper
  orientation="vertical"
  defaultCurrent={2}
  connectorLength={40}
  descriptionColor="#a3a3a3ff"
  steps={[
    {
      label: "Pair the remote",
      description: "Hold OK and Back for 3 seconds",
    },
    { label: "Connect to Wi-Fi", description: "Home network" },
    {
      label: "Sign in",
      description: "Scan the code with your phone",
      error: true,
    },
    { label: "Pick your apps" },
  ]}
/>;
```

`labelPlacement="bottom"` puts each label under its indicator in a horizontal stepper. With your own `content` or `indicator`, pass `stepWidth` (each step's width then) and `connectorInset` (where the line meets the indicators).

### Your own steps on `createStepper`

```tsx
const flow = createStepper({ steps, defaultCurrent: 1 });

flow.current(); // 1
flow.status(0); // "complete"
flow.selectable(3); // false: not reached yet
flow.select(0); // back to the first step
```

## Props

Box props except `children` and `direction` are accepted (position, size, `align`, `gap`), plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `StepItem[]` | required | The steps: `label`, `description`, `icon`, `disabled`, `error`. |
| `current` | `number` | | Controlled current step, from 0. |
| `defaultCurrent` | `number` | `0` | Initial step when uncontrolled. |
| `onCurrentChange` | `(index: number) => void` | | Called with the step a press chose. |
| `linear` | `boolean` | `true` | Only steps already reached can be chosen. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | A row or a column of steps. |
| `interactive` | `boolean` | `false` | The steps are focus stops that OK or a click makes current. |
| `autofocus` | `boolean` | `false` | With `interactive`, takes focus on the current step. |
| `disabled` | `boolean` | `false` | Every step ignores OK and the pointer. |
| `stepStyle` | `BoxStyleSheet \| (state: StepState) => BoxStyleSheet` | | Each step's box; `$pressed` is the current step. |
| `stepTransition` | `BoxProps["transition"]` | | Each step's transitions. |
| `indicator` | `(step, state: Accessor<StepState>) => Element` | number, `icon` or `"!"` | Draws a step's indicator. |
| `content` | `(step, state) => Element` | label and description | Draws a step's content. |
| `connector` | `(complete: boolean) => Element` | a 2 px line | The line between two steps. |
| `connectorLength` | `number` | `48` | The default line's length. |
| `connectorColor`, `completeConnectorColor` | `Color` | | The line, and the line after a complete step. |
| `stepGap` | `number` | `12` | Space between the indicator and the content, and between steps and lines. |
| `labelPlacement` | `"end" \| "bottom"` | `"end"` | The content beside or under the indicator. |
| `stepWidth` | `number \| (step) => number` | the widest text | With labels below, each step's width. |
| `connectorInset` | `number` | half the font size | Where the line meets the indicators: from the start edge (vertical) or the top (labels below). |
| `words` | `StepWords` | English | The words a step is announced with. |
| `fontFamily`, `fontSize`, `textColor`, `descriptionColor` | | `fontSize` 30 | The default content's text. |

`StepState`: `index`, `count`, `status` (`"complete"`, `"current"`, `"upcoming"`, `"error"`), `focused`, `selectable`.

### `createStepper(props)`

Takes `steps`, `current`, `defaultCurrent`, `onCurrentChange` and `linear`; returns `current()`, `status(index)`, `selectable(index)` and `select(index)`.

## States

| State | When |
| --- | --- |
| `$pressed` | The current step (with `interactive`). |
| `$focus` | The focused step. |
| `$disabled` | A step that cannot be chosen: ahead of the current one when linear, `disabled`, or every step with `disabled`. |

## Focus and remote keys

Without `interactive`, the stepper takes no focus.

| Key | Does |
| --- | --- |
| **Left** / **Right** (vertical: **Up** / **Down**) | The previous or next step that can be chosen. |
| **OK** / **Enter** | Makes the focused step current. |

Focus comes in on the current step. The stepper does not scroll: keep it short enough to fit.

While the pointer is in use under an adapter that hides the focus look (`focusVisible` under `@tvui-kit/adapter-solidtv`), the `focused` state of each step is not drawn either. The focus stays where it is, and the next key draws it again (see [Host components](/base/host#the-focus-look-under-the-pointer)).

## Mouse and pointer

With [`usePointer`](/base/pointer) running and `interactive`:

- **Hover** gives a step that can be chosen `$hover`; the focus stays where it is.
- **Click** makes it current, the same path as OK.
- **Disabled:** steps that cannot be chosen ignore hover and click.

## Touch

A **tap** works as a click.

## Accessibility

A step announces its position, label and status, then its description: `"Step 2 of 4, Plan, current"`, `"Step 3 of 4, Sign in, needs attention, Scan the code with your phone"`. The statuses read `complete`, `current`, `not started` and `needs attention`; pass `words` (`step(index, count)`, `status`) for another language. A stepper that is not interactive is not read by itself: announce the step with [`useAnnounce`](/base/host#services) when the flow moves on.

## Adapters

Works on every adapter: it is built only from [host components](/base/host) (`Box`, `List`, `Focusable`, `Text`) and `measureText`.

## Theme tokens

None: the look comes from the props.
