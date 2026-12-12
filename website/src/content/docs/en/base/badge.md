---
title: Badge
description: An unstyled count, dot or short text pinned to the corner of an icon, an avatar or a poster.
group: Base
order: 43
---

`Badge` pins a small marker to a corner of its child: a count of new things (`3`, `99+`), a dot (online, something new), an icon (verified) or a word (`NEW`, `4K`). It is hidden when there is nothing to show (a count of 0), measures its child to find the corner, and can grow in and shrink out. Without a child it is drawn in line.

## Import

```tsx
import { Badge } from "@tvui-kit/base";
```

## Usage

<tv-preview name="base/badge/usage"></tv-preview>

```tsx
const [count, setCount] = createSignal(3);

<Box direction="row" gap={64}>
  <Badge
    count={count()}
    color="#dc2626ff"
    textColor="#ffffffff"
    border={{ width: 3, color: "#0a0a0aff" }}
    motion={{ duration: 200 }}
  >
    <Box width={96} height={96} radius={16} color="#404040ff" />
  </Badge>
  <Badge
    dot
    color="#22c55eff"
    placement="bottom-end"
    offset={[-12, -12]}
    dotSize={24}
  >
    <Box width={96} height={96} radius={48} color="#404040ff" />
  </Badge>
  <Badge
    content="NEW"
    size={36}
    color="#3b82f6ff"
    textColor="#ffffffff"
    placement="top-start"
    offset={[40, 24]}
  >
    <Box width={160} height={96} radius={16} color="#404040ff" />
  </Badge>
</Box>;
```

The badge is a pill: as high as `size`, as wide as its text, and round when the text is one character. `color` fills it, `border` rings it (in the background's color, it cuts it out of the child).

## Props

Every [Box](/base/host#box) prop except `children`, `width` and `height`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | | A count: hidden at 0, `max+` above `max`. |
| `max` | `number` | `99` | The largest count shown as it is. |
| `dot` | `boolean` | `false` | A dot without a number. |
| `icon` | `Element` | | An icon in the badge. |
| `content` | `string` | | Text of your own. |
| `show` | `boolean` | when it has content | Shows or hides it. |
| `children` | `Element` | | What it sits on. |
| `placement` | `"top-end" \| "top-start" \| "bottom-end" \| "bottom-start"` | `"top-end"` | The corner. |
| `offset` | `[x, y]` | center on the corner | Moves it from the corner, in pixels. |
| `size` | `number` | `32` | Height of a count, icon or text badge. |
| `dotSize` | `number` | `16` | Width and height of a dot. |
| `textColor` | `Color` | | The text's color. |
| `fontFamily` | `string` | | The text's font. |
| `fontSize` | `number` | 60% of `size` | The text's size. |
| `paddingX` | `number` | 25% of `size` | Space on each side of the text. |
| `motion` | `Motion` | at once | How it grows in and shrinks out. |

`badgeText(count, max?)` from `@tvui-kit/core` gives the text a count shows (`""`, `"7"`, `"99+"`).

## Focus and remote keys

None: a badge is not focusable, and it does not change the focus or size of what it sits on.

## Mouse and pointer

None: presses go to what it sits on.

## Accessibility

A badge is drawn, not announced. Add what it says to the label of the control it belongs to: `badgeLabel(count, max?, noun?)` from `@tvui-kit/core` gives `"3 new"` or `"more than 99 new"`, and `""` for none.

## Adapters

Built from boxes and text: it works under every adapter.

## Theme tokens

None. The styled [Badge](/components/badge) reads the theme.
