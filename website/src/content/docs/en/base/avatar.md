---
title: Avatar
description: An unstyled picture of a person or a thing, with initials from the name when there is no picture, and a group of avatars.
group: Base
order: 42
---

`Avatar` draws a round picture of a person (a profile, a cast member, a contact) or a thing (a channel, a team). Without a picture, while it loads, and when it fails, it shows the initials of `name` on a color picked from the name, so a person keeps the same color everywhere; with no name either, the `placeholder`. `AvatarGroup` lays several out overlapping, with the rest as one `+n` avatar. The picture draws through [Image](/base/image).

## Import

```tsx
import { Avatar, AvatarGroup } from "@tvui-kit/base";
```

## Usage

<tv-preview name="base/avatar/usage"></tv-preview>

```tsx
<Box direction="row" gap={40} align="center">
  <Avatar name="Ada Lovelace" src="/images/person-1.jpg" size={120} />
  <Avatar name="Grace Hopper" size={120} />
  <Avatar name="Alan Turing" size={120} radius={24} fontSize={44} />
  <Avatar
    size={120}
    color="#404040ff"
    placeholder={<Text fontSize={48}>?</Text>}
  />
</Box>;
```

The avatar is round by default (`radius` half its size); a `radius` of your own makes it square with rounded corners. `color` and `textColor` replace the colors picked from the name.

### A group

<tv-preview name="base/avatar/group"></tv-preview>

```tsx
<AvatarGroup
  items={people}
  limit={4}
  size={96}
  ring={{ width: 4, color: "#0a0a0aff" }}
/>;
```

`items` is a list of `{ name?, src? }`. `ring` draws a border in the background's color around each avatar so the overlaps read; `renderAvatar` and `renderMore` draw the avatars yourself.

## Props

### Avatar

Every [Box](/base/host#box) prop except `children`, `width` and `height`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | | The picture's address. |
| `name` | `string` | | The name: its initials show without a picture, and pick the colors. |
| `size` | `number` | `96` | Width and height, in pixels. |
| `maxInitials` | `number` | `2` | How many initials. |
| `placeholder` | `Element` | | Shown with no picture and no name. |
| `textColor` | `Color` | from the name | The initials' color. |
| `fontFamily` | `string` | | The initials' font. |
| `fontSize` | `number` | 40% of `size` | The initials' size. |
| `scheme` | `"dark" \| "light"` | `"dark"` | Picks colors from the name for a dark or a light background. |
| `onStatusChange` | `(status: ImageStatus) => void` | | The picture's status, `"empty"` without `src`. |

### AvatarGroup

Every [Box](/base/host#box) prop except `children`, `width` and `height`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ name?, src? }[]` | | The avatars, in order. |
| `limit` | `number` | all | Shows at most this many; the rest become one `+n` avatar. |
| `size` | `number` | `96` | Each avatar's size. |
| `overlap` | `number` | a quarter of `size` | How far each avatar covers the one before. |
| `ring` | `{ width, color }` | | A border around each avatar. |
| `renderAvatar` | `(item, size) => Element` | | Draws one avatar. |
| `renderMore` | `(more, size) => Element` | | Draws the `+n` avatar. |
| `scheme` | `"dark" \| "light"` | `"dark"` | As on `Avatar`. |

### Helpers

`@tvui-kit/core` has the logic, for your own avatars:

| Function | Returns |
| --- | --- |
| `initials(name, max?)` | `"AL"` for `"Ada Lovelace"`; letters of every script. |
| `avatarColors(name, dark?)` | `{ background, foreground }`, the same for the same name. |
| `avatarGroupLabel(names, limit?)` | `"Ada, Grace and 3 more"`, for a label. |

## Focus and remote keys

None: an avatar is not focusable. Put it in a [Button](/base/button) to make a profile picker.

## Mouse and pointer

None of its own.

## Accessibility

Avatars are not announced. Name the person in the label of the control that holds the avatar; for a group, `avatarGroupLabel` gives the words.

## Adapters

The picture draws through the host contract's optional `Image` component (see [Image](/base/image#adapters)); without it, the initials show.

## Theme tokens

None. The styled [Avatar](/components/avatar) reads the theme.
