---
title: Avatar
description: A round picture of a person, with initials or a placeholder when there is none.
group: Component
order: 62
---

`Avatar` shows who is signed in, who is in a watch party, who sent a message. With a picture it draws it in a circle; without one (or while it loads, or when it fails) it draws the person's initials on a color picked from their name, and without a name a person icon. `AvatarGroup` lays several avatars in an overlapping row. Both are built on the base [Avatar](/base/avatar).

An avatar is not a focus stop: for a profile picker, put each one in a focusable (see [Profile picker](#profile-picker)).

## Import

```tsx
import { Avatar, AvatarGroup } from "@tvui-kit/component";
```

Pictures are drawn with the adapter's opt-in image module (see [Adapters](#adapters)); initials need nothing.

## Usage

<tv-preview name="component/avatar/usage"></tv-preview>

```tsx
<Box direction="row" gap={40}>
  <Avatar name="Ada Lovelace" src="/images/person-1.jpg" />
  <Avatar name="Grace Hopper" src="/images/person-2.jpg" />
</Box>;
```

### Initials

Without `src`, the avatar shows the first letters of the first and last words of `name`. Its color comes from the name: one of 12 hues evenly spaced around the color wheel, all at the same lightness and strength, so every avatar has the same weight and its initials stay readable (a contrast above 4.5:1) in the dark and the light theme. The same name always gets the same color:

<tv-preview name="component/avatar/initials"></tv-preview>

```tsx
<Box direction="row" gap={40}>
  <For
    each={[
      "Ada Lovelace",
      "Grace Hopper",
      "Alan Turing",
      "Nguyễn Văn An",
      "Linus",
      "Katherine Johnson",
    ]}
  >
    {(name) => <Avatar name={name} />}
  </For>
</Box>;
```

`maxInitials` sets how many letters (default 2).

### Placeholder and failed pictures

Without a name, a person icon on `colors.muted` stands in; `placeholder` draws your own (a TV for a device, a building for a company). A picture that cannot load falls back to the initials:

<tv-preview name="component/avatar/placeholder"></tv-preview>

```tsx
<Box direction="row" gap={40}>
  <Avatar />
  <Avatar placeholder={<Icon icon={tv} size={48} tone="muted" />} />
  <Avatar name="Grace Hopper" src="/images/missing.jpg" />
</Box>;
```

### Sizes

`size` is `"sm"` (64), `"md"` (96, the default), `"lg"` (144), `"xl"` (192) or any number of pixels. The initials scale with it:

<tv-preview name="component/avatar/sizes"></tv-preview>

```tsx
<Box direction="row" gap={40} align="center">
  <Avatar name="Ada Lovelace" src={ada} size="sm" />
  <Avatar name="Ada Lovelace" src={ada} size="md" />
  <Avatar name="Ada Lovelace" src={ada} size="lg" />
  <Avatar name="Ada Lovelace" src={ada} size="xl" />
  <Avatar name="Ada Lovelace" size={240} />
</Box>;
```

### Shape and outline

`radius` makes a rounded square (a channel, an app); `border` replaces the 2 px `colors.border` outline:

<tv-preview name="component/avatar/shape"></tv-preview>

```tsx
<Box direction="row" gap={40} align="center">
  <Avatar name="Alan Turing" src={alan} size="lg" radius={theme.radius.lg} />
  <Avatar name="Alan Turing" size="lg" radius={theme.radius.lg} />
  <Avatar
    name="Alan Turing"
    src={alan}
    size="lg"
    border={{ width: 4, color: theme.colors.ring }}
  />
</Box>;
```

### Groups

`AvatarGroup` draws `items` (`{ name?, src? }`) in a row, each overlapping the one before and ringed in the background color. `limit` shows that many and counts the rest in a `+n`; `overlap` sets how far they overlap (default a quarter of the size):

<tv-preview name="component/avatar/group"></tv-preview>

```tsx
<Box direction="column" gap={48}>
  <AvatarGroup items={people} />
  <AvatarGroup items={people} limit={3} size="sm" />
  <AvatarGroup
    items={[
      { name: "Ada Lovelace" },
      { name: "Grace Hopper" },
      { name: "Alan Turing" },
    ]}
    size="lg"
    overlap={48}
  />
</Box>;
```

### Profile picker

The "Who's watching?" screen: each profile is a round focusable that scales and rings on focus, with the avatar inside and the name below. The focusable's `label` is the person's name:

<tv-preview name="component/avatar/profiles"></tv-preview>

```tsx
function Profile(props: { name: string; src?: string; onPress: () => void }) {
  const theme = useTheme();
  return (
    <Box direction="column" gap={24} align="center" width={192}>
      <Focusable
        label={props.name}
        onPress={props.onPress}
        width={192}
        height={192}
        style={{
          radius: 96,
          scale: 1,
          border: { width: 0, color: theme.colors.ring },
          $focus: {
            scale: theme.focus.scale,
            border: { width: theme.focus.ringWidth, color: theme.colors.ring },
          },
        }}
        transition={{ scale: { duration: theme.motion.duration } }}
      >
        <Avatar name={props.name} src={props.src} size="xl" />
      </Focusable>
      <Text>{props.name.split(" ")[0]}</Text>
    </Box>
  );
}

<List autofocus gap={56}>
  <For each={profiles}>
    {(p) => <Profile name={p.name} src={p.src} onPress={() => signIn(p)} />}
  </For>
</List>;
```

### A group in a control

A group says nothing to the announcer. `avatarGroupLabel(names, limit)` from `@tvui-kit/core` makes the words for the control it sits in: `"Ada Lovelace, Grace Hopper, Alan Turing and 2 more"`. Here the ring takes the button's color so the avatars cut out of it:

<tv-preview name="component/avatar/groupLabel"></tv-preview>

```tsx
const names = watching.map((p) => p.name);

<Focusable
  autofocus
  label={`Watch party: ${avatarGroupLabel(names, 3)}`}
  style={row}
>
  <AvatarGroup
    items={watching}
    limit={3}
    size="sm"
    ring={{ width: 4, color: theme.colors.surface }}
  />
  <Text>Watch party</Text>
</Focusable>;
```

## Props

### `Avatar`

Every [base Avatar](/base/avatar) prop except `scheme`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | | The picture. |
| `name` | `string` | | Its initials show without a picture, and pick their colors. |
| `size` | `"sm" \| "md" \| "lg" \| "xl" \| number` | `"md"` | 64, 96, 144 or 192 pixels, or any size. |
| `maxInitials` | `number` | `2` | How many initials. |
| `placeholder` | `Element` | a person icon | Shown with no picture and no name. |
| `radius` | `number` | half the size | Rounds the corners: a circle by default. |
| `border` | `Border` | 2 px `colors.border` | The outline. |
| `color` | `Color` | from the name | The fill behind the initials. |
| `textColor` | `Color` | from the name | The initials' color. |
| `onStatusChange` | `(status: ImageStatus) => void` | | The picture's status. |

### `AvatarGroup`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `AvatarItem[]` | required | `{ name?, src? }` for each avatar. |
| `limit` | `number` | all | Shows at most this many, and a `+n` for the rest. |
| `size` | `"sm" \| "md" \| "lg" \| "xl" \| number` | `"md"` | Each avatar's size. |
| `overlap` | `number` | a quarter of the size | How far each avatar overlaps the one before. |
| `ring` | `Border` | 4 px `colors.background` | Cuts each avatar out of the one behind. |

## States

| State | Look |
| --- | --- |
| picture loaded | The picture in a circle, with the outline. |
| no picture, loading or failed | The initials on the name's color, or the placeholder on `colors.muted`. |

## Focus and remote keys

An avatar takes no focus. In a profile picker, each focusable around an avatar takes OK; a horizontal [List](/components/list) moves between them with Left and Right.

## Mouse and pointer

An avatar takes no pointer input; the focusable around it does: hover focuses it, a click or a tap presses it.

## Accessibility

Avatars are not announced. Name the person in the label of the control that holds the avatar, and use `avatarGroupLabel` for a group. A decorative avatar beside a visible name needs nothing.

## Adapters

Initials and placeholders are boxes and text and work on every adapter. Pictures need the adapter's `Image` host component: under `@tvui-kit/adapter-solidtv`, the `image` module (`createRendererWith([image])`). Without it, every avatar shows its initials.

## Theme tokens

`colors.border` (outline), `muted`, `mutedForeground` (placeholder, `+n`), `background` (group ring; its lightness picks the initials' colors for a dark or a light theme); `typography.fontFamily`.
