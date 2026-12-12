---
title: Empty
description: An unstyled empty state that says why there is nothing to show and what to do next.
group: Base
order: 21
---

`Empty` is an unstyled empty state: why there is nothing to show (no results, an empty list, a first visit) and what to do next. Its parts sit in a column in a fixed order (media, title, description, actions, then anything else), centered unless you set `align`. It takes no focus itself; its actions sit in a focus list, so the remote moves between them.

## Import

```tsx
import { Empty } from "@tvui-kit/base";
```

## Usage

Pass each part as an element. `autofocus` focuses the first action when the empty state appears:

<tv-preview name="base/empty/usage"></tv-preview>

```tsx
<Empty
  autofocus
  gap={20}
  media={<Box width={96} height={96} radius={48} color="#262626ff" />}
  title={<Text fontSize={40}>No results</Text>}
  description={
    <Text fontSize={28} color="#a3a3a3ff">
      Try another word, or browse the categories.
    </Text>
  }
  actions={
    <>
      <Button label="Search again" onPress={retry} style={look}>
        …
      </Button>
      <Button label="Browse" onPress={browse} style={look}>
        …
      </Button>
    </>
  }
/>;
```

### Aligned to the start, actions in a column

`align="start"` lines the parts up on the left, for a panel beside a menu. `actionsOrientation="vertical"` stacks the actions, which Up and Down then move between:

<tv-preview name="base/empty/vertical"></tv-preview>

```tsx
<Empty
  autofocus
  align="start"
  gap={20}
  title={<Text fontSize={40}>Your list is empty</Text>}
  description={
    <Text fontSize={28}>Add shows and films to watch them later.</Text>
  }
  actionsOrientation="vertical"
  actions={
    <>
      <Button label="Browse films" style={look}>
        …
      </Button>
      <Button label="Browse shows" style={look}>
        …
      </Button>
    </>
  }
/>;
```

### Spoken when it appears

When the empty state replaces the content the user was waiting for (a search with no results), `speak` reads `label` as it appears:

```tsx
<Empty
  speak
  label="No results. Try another word."
  title={<Text fontSize={40}>No results</Text>}
/>;
```

## Props

Every [`Box`](/base/host#box) prop except `children`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `media` | `Element` | | An icon, an image or an avatar, first. |
| `title` | `Element` | | What is missing. |
| `description` | `Element` | | Why, and what to do next. |
| `actions` | `Element` | | Buttons for what to do next, in a focus list. |
| `actionsOrientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The actions' line. Read once. |
| `actionsGap` | `number` | `16` | Space between the actions. |
| `autofocus` | `boolean` | `false` | Focuses the first action when it appears. |
| `children` | `Element` | | Anything after the actions: an input, a help line. |
| `label` | `string` | | What `speak` reads. |
| `speak` | `boolean` | `false` | Speaks `label` when it appears. |

The column is `direction="column"` and `align="center"` by default; both can be overridden.

## States

An empty state has no states of its own; its actions have theirs.

## Focus and remote keys

- The empty state takes no focus. Its actions are a [List](/base/list): Left and Right (Up and Down when vertical) move between them, OK presses one.
- Use `autofocus` when the empty state is the whole screen; leave it out when it sits beside a menu that keeps focus.
- With no actions, nothing on it takes focus: keep focus on the control that led here (the search field, the menu).

## Mouse and pointer

With [`usePointer`](/base/pointer), its actions work like any Button: hover marks, a click or a tap focuses and presses. The rest ignores the pointer.

## Accessibility

- Say what is missing and what to do, in plain words: "No results" and "Try another word".
- Use `speak` when the empty state appears in place of content the user is waiting for, so a screen reader user knows the search is done.
- Name actions by what they do (`"Browse"`), not `"OK"`.

## Adapters

Works on every adapter: boxes, a list and the announcer.

## Theme tokens

None: pass the look as props. The [styled Empty](/components/empty) uses the theme.
