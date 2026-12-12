---
title: Skeleton
description: Unstyled loading placeholders that pulse or shimmer, and can hold focus while content loads.
group: Base
order: 18
---

`Skeleton` is an unstyled loading placeholder: a block in the shape of the content to come (a line of text, a poster, an avatar) that pulses or shimmers until the content replaces it. It keeps the layout steady while data loads. On a TV it can also take focus, so the remote can move along a row of placeholders before the posters arrive.

## Import

```tsx
import { Skeleton, type SkeletonAnimation } from "@tvui-kit/base";
```

## Usage

Give each placeholder the size and the corners of what it stands for, and a fill:

<tv-preview name="base/skeleton/usage"></tv-preview>

```tsx
<Box direction="row" gap={40} align="center">
  <Skeleton width={120} height={120} radius={60} color="#262626ff" />
  <Box direction="column" gap={20}>
    <Skeleton width={520} height={32} radius={8} color="#262626ff" />
    <Skeleton width={380} height={32} radius={8} color="#262626ff" />
  </Box>
</Box>;
```

### Animations

`pulse` (the default) breathes the block's opacity down to half and back every 2 seconds. `shimmer` sweeps a lighter band (`highlight`) across it every 1.6 seconds. `none` holds it still. Every placeholder on screen runs in step with the others:

<tv-preview name="base/skeleton/animations"></tv-preview>

```tsx
<Skeleton
  animation="pulse"
  width={360}
  height={200}
  radius={12}
  color="#262626ff"
/>
<Skeleton
  animation="shimmer"
  highlight="#ffffff1a"
  width={360}
  height={200}
  radius={12}
  color="#262626ff"
/>
<Skeleton
  animation="none"
  width={360}
  height={200}
  radius={12}
  color="#262626ff"
/>
```

### Placeholders that take focus

With `focusable`, a placeholder takes focus like a control and is announced as its `label` (default `"Loading"`). In a [List](/base/list), the remote moves along the placeholders while the row loads; when the posters arrive, the one in the focused placeholder's place takes the focus over. Press Reload to see it again:

<tv-preview name="base/skeleton/rail"></tv-preview>

```tsx
const [focused, setFocused] = createSignal(-1);

<List gap={24}>
  <For each={titles}>
    {(title, i) => (
      <Show
        when={loaded()}
        fallback={
          <Skeleton
            focusable
            label={`Loading ${title}`}
            onFocusChange={(on) => on && setFocused(i())}
            width={200}
            height={300}
            style={{
              color: "#262626ff",
              radius: 12,
              border: { width: 0, color: "#3b82f6ff" },
              $focus: { border: { width: 4, color: "#3b82f6ff" } },
            }}
          />
        }
      >
        <Poster title={title} autofocus={focused() === i()} />
      </Show>
    )}
  </For>
</List>;
```

## Props

Every [`Focusable`](/base/host#focusable) prop (which includes every `Box` prop), plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `"pulse" \| "shimmer" \| "none"` | `"pulse"` | How it shows that content is loading. While motion is reduced, `shimmer` pulses. |
| `highlight` | `Color` | `"#ffffff33"` | The shimmer band's color. |
| `period` | `number` | 2000 (pulse), 1600 (shimmer) | One cycle, in milliseconds. |
| `focusable` | `boolean` | `false` | Takes focus and is announced as `label`. Read once. Without it, the focus props are ignored. |
| `label` | `string` | `"Loading"` | With `focusable`, what the announcer reads. |
| `children` | `Element` | | Drawn inside; they pulse with it. |

A shimmer clips its children to the block (`clip`).

## States

| State | Look |
| --- | --- |
| pulse | Opacity from 100% to 50% and back. |
| shimmer | A band, lighter in the middle, crosses the block from left to right. |
| reduced motion | A shimmer pulses instead; a pulse stays. |
| `$focus` (with `focusable`) | Your `style.$focus` look. |

## Focus and remote keys

- Without `focusable`, a skeleton takes no focus; lists skip it.
- With `focusable`, it is a focus target like a [Button](/base/button): the arrows of its [List](/base/list) move onto and past it. Enter does nothing unless you pass `onPress`.
- When the content arrives, give the item that replaces the focused placeholder `autofocus`, so focus stays where the user was.

## Mouse and pointer

With [`usePointer`](/base/pointer), hovering a focusable placeholder gives it `$hover`, as for any control; a click focuses it and calls `onPress` if set. A placeholder that is not focusable ignores the pointer.

## Accessibility

- A focusable placeholder reads its `label`; name the item when you can (`"Loading Dune"`).
- Announce the end of loading for a whole screen with `useAnnounce()`, rather than per placeholder.
- The pulse changes only opacity, so it is kept while motion is reduced; the moving shimmer is not.

## Adapters

Works on every adapter: a box, a clip and the shared loop clock (see [Host components](/base/host#motion)).

## Theme tokens

None: pass the look as props. The [styled Skeleton](/components/skeleton) uses the theme.
