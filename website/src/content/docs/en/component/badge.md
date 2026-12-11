---
title: Badge
description: A count, dot or icon on a corner of an icon, an avatar or a poster.
group: Component
order: 63
---

`Badge` puts a small indicator on a corner of its content: the number of unread messages on a bell, an online dot on an avatar, `NEW` on a poster. A count hides itself at 0 and caps at `99+`; the badge grows in, resizes and shrinks out with the theme's motion. It is built on the base [Badge](/base/badge).

A badge is not focusable and is not announced: say what it says in the label of the control it sits on (see [Accessibility](#accessibility)).

## Import

```tsx
import { Badge } from "@tvui-kit/component";
```

## Usage

Wrap the content; the badge sits centered on its top-end corner:

<tv-preview name="component/badge/usage"></tv-preview>

```tsx
<Box direction="row" gap={64}>
  <Badge count={3}>
    <Icon icon={bell} size="lg" />
  </Badge>
  <Badge count={42}>
    <Icon icon={mail} size="lg" />
  </Badge>
  <Badge count={120}>
    <Icon icon={download} size="lg" />
  </Badge>
  <Badge count={0}>
    <Icon icon={bell} size="lg" />
  </Badge>
</Box>;
```

### Count, dot, icon and text

`count` shows a number; `dot` a dot without one (something is new); `icon` any element, such as an [Icon](/components/icon); `content` a short text of your own:

<tv-preview name="component/badge/kinds"></tv-preview>

```tsx
<Box direction="row" gap={64} align="center">
  <Badge count={7}>
    <Icon icon={bell} size="lg" />
  </Badge>
  <Badge dot>
    <Icon icon={bell} size="lg" />
  </Badge>
  <Badge
    icon={<Icon icon={badgeCheck} size={20} color="#fafafaff" />}
    tone="info"
  >
    <Icon icon={mail} size="lg" />
  </Badge>
  <Badge content="NEW" tone="primary">
    <Icon icon={download} size="lg" />
  </Badge>
</Box>;
```

### Maximum

A count above `max` (default 99) shows as `max+`:

<tv-preview name="component/badge/max"></tv-preview>

```tsx
<Box direction="row" gap={64}>
  <Badge count={99}>
    <Icon icon={mail} size="lg" />
  </Badge>
  <Badge count={100}>
    <Icon icon={mail} size="lg" />
  </Badge>
  <Badge count={1500} max={999}>
    <Icon icon={mail} size="lg" />
  </Badge>
</Box>;
```

### Tones

`tone` picks the color: `"danger"` (the default: notifications), `"primary"`, `"secondary"`, `"success"`, `"warning"` or `"info"`. `color` and `textColor` set any colors:

<tv-preview name="component/badge/tones"></tv-preview>

```tsx
<Box direction="row" gap={32} align="center">
  <Badge content="danger" tone="danger" />
  <Badge content="primary" tone="primary" />
  <Badge content="secondary" tone="secondary" />
  <Badge content="success" tone="success" />
  <Badge content="warning" tone="warning" />
  <Badge content="info" tone="info" />
</Box>;
```

### Sizes

`size` is `"sm"` (24 pixels high), `"md"` (32, the default) or `"lg"` (40). A dot is half the height:

<tv-preview name="component/badge/sizes"></tv-preview>

```tsx
<Box direction="row" gap={64} align="center">
  <Badge count={5} size="sm">
    <Icon icon={bell} size="md" />
  </Badge>
  <Badge count={5}>
    <Icon icon={bell} size="lg" />
  </Badge>
  <Badge count={5} size="lg">
    <Icon icon={bell} size={64} />
  </Badge>
</Box>;
```

### On avatars

`placement` picks the corner (`"top-end"`, `"top-start"`, `"bottom-end"`, `"bottom-start"`) and `offset` moves the badge from it, in pixels. On a round avatar, move it in toward the circle:

<tv-preview name="component/badge/onAvatar"></tv-preview>

```tsx
<Box direction="row" gap={64}>
  <Badge
    dot
    tone="success"
    placement="bottom-end"
    offset={[-14, -14]}
    size="lg"
  >
    <Avatar name="Ada Lovelace" src={ada} size="lg" />
  </Badge>
  <Badge count={4} offset={[-20, 20]}>
    <Avatar name="Grace Hopper" src={grace} size="lg" />
  </Badge>
  <Badge
    icon={<Icon icon={badgeCheck} size={24} color="#fafafaff" />}
    tone="info"
    placement="bottom-end"
    offset={[-20, -20]}
    size="lg"
  >
    <Avatar name="Alan Turing" size="lg" />
  </Badge>
</Box>;
```

### On a poster

<tv-preview name="component/badge/onPoster"></tv-preview>

```tsx
<Badge
  content="NEW"
  tone="danger"
  size="lg"
  placement="top-start"
  offset={[48, 36]}
>
  <Image
    src="/images/city-tall.jpg"
    alt="Night City"
    width={240}
    height={360}
  />
</Badge>;
```

### In a row

Without content, the badge is drawn in line, such as a count at the end of a menu row. The row's label carries the count:

<tv-preview name="component/badge/inline"></tv-preview>

```tsx
const row = (label: string, count: number) => (
  <Focusable
    label={count ? `${label}, ${badgeLabel(count)}` : label}
    width={480}
    style={rowLook}
  >
    <Text>{label}</Text>
    <Badge count={count} tone="secondary" />
  </Focusable>
);

<List orientation="vertical" autofocus gap={8}>
  {row("Downloads", 3)}
  {row("Watchlist", 12)}
  {row("Messages", 0)}
</List>;
```

### A count that changes

The badge animates as its count appears, grows wider and goes. The control's label follows it:

<tv-preview name="component/badge/live"></tv-preview>

```tsx
const [count, setCount] = createSignal(1);
const label = () =>
  count()
    ? `Notifications, ${badgeLabel(count(), 99, "unread")}`
    : "Notifications";

<Badge count={count()}>
  <Icon icon={bell} size="lg" />
</Badge>;
```

## Props

Every [base Badge](/base/badge) prop, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | | A count: hidden at 0, `max+` above `max`. |
| `max` | `number` | `99` | The highest count shown in full. |
| `dot` | `boolean` | `false` | A dot without a number. |
| `icon` | `Element` | | An icon in the badge. |
| `content` | `string` | | Text of your own in place of a count. |
| `show` | `boolean` | when there is something to show | Shows or hides it whatever its content. |
| `children` | `Element` | | What it sits on. Without it, the badge is drawn in line. |
| `placement` | `"top-end" \| "top-start" \| "bottom-end" \| "bottom-start"` | `"top-end"` | The corner. |
| `offset` | `[x: number, y: number]` | `[0, 0]` | Moves it from the corner, in pixels. |
| `tone` | `Tone` | `"danger"` | The color. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 24, 32 or 40 pixels high. |
| `color`, `textColor` | `Color` | the tone's | Any colors. |
| `border` | `Border` | 3 px `colors.background` (2 px at `sm`) | The ring that cuts it out of its content. |
| `motion` | `Motion` | the theme's | How it grows in, resizes and goes. |

`end` and `start` are right and left in a left-to-right layout.

## States

| State | Look |
| --- | --- |
| shown | The tone's fill, ringed in the background color, its center on the corner. |
| hidden (count 0, `show={false}`) | Scaled to 0 and transparent, with the motion. |

## Focus and remote keys

A badge takes no focus and handles no keys.

## Mouse and pointer

A badge takes no pointer input: hover and clicks reach the control around or under it.

## Accessibility

A badge is drawn, not announced. Add what it says to the label of the control it belongs to: `badgeLabel(count, max?, noun?)` from `@tvui-kit/core` gives `"3 new"`, `"12 unread"` or `"more than 99 new"`, and `""` for none, so a label reads `"Messages, " + badgeLabel(3, 99, "unread")`. A dot means something only if the label says so (`"Ada Lovelace, online"`).

## Adapters

Works on every adapter: boxes, text and the adapter's measurement of text. An icon inside it needs whatever that icon needs (an [Icon](/components/icon) needs the image module).

## Theme tokens

`colors.destructive`, `destructiveForeground` (default tone), the other tones' colors; `colors.background` (ring); `typography.fontFamily`; `motion.duration`, `motion.easing`.
