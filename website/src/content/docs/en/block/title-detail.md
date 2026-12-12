---
title: TitleDetail
description: "A title's page: backdrop, poster, facts, synopsis, actions and more sections."
group: Block
order: 47
---

`TitleDetail` is the page a viewer reaches from a card: a dimmed backdrop, a poster, the title, facts, tags, synopsis and credits, the main actions, and further sections below them such as an [EpisodeList](/blocks/episodes) or a rail of related titles. The header and each section are rows of a vertical `List`, so Up and Down move between them and the page scrolls to keep the focused row in view.

## Import

```tsx
import { TitleDetail } from "@tvui-kit/block/title-detail";
```

## Usage

<tv-preview name="block/title-detail/usage"></tv-preview>

```tsx
<TitleDetail
  title="Northern Line"
  meta={["2023", "TV-14", "2 seasons"]}
  tags={["Drama", "Mystery"]}
  description="Strangers on the last train north…"
  credits="Starring A. Example, B. Sample"
  poster={posterUrl}
  backdrop={backdropUrl}
  actions={
    <>
      <Button onPress={play}>Play S1 E1</Button>
      <Button variant="secondary">My list</Button>
    </>
  }
>
  <EpisodeList seasons={seasons} onSelect={playEpisode} />
  <ContentRail title="More like this" items={related} />
</TitleDetail>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | required | Up to two lines. |
| `backdrop` | `string` | | Backdrop URL, drawn dimmed behind the page. |
| `poster` | `string` | | Poster URL (2:3), beside the text: 320 wide, or a quarter of the width on a narrower stage (a phone's). Without it the text takes the full width. |
| `meta` | `readonly string[]` | | Facts, joined by " · ". |
| `tags` | `readonly string[]` | | Genres or moods, joined by commas. |
| `description` | `string` | | Up to four lines. |
| `credits` | `string` | | Up to two lines. |
| `actions` | `Element` | | The main buttons, in a horizontal `List`. |
| `autofocus` | `boolean` | `true` | The actions take focus on mount. |
| `children` | `Element` | | Sections below the header; each is one stop for Up and Down. |
| `width` | `number` | the stage's width | `useViewport()`: 1920 on a TV, the window's on a desktop app that grows its stage. |
| `height` | `number` | the stage's height | `useViewport()`: 1080 on a TV. |

## Focus and remote keys

- The page starts on the first action.
- **Left / Right** move between the actions, or within a section.
- **Down / Up** move from the actions to each section and back; the page scrolls with the focus.
- **Back** is the app's: see [the OTT app](/blocks/ott-demo) for a screen stack.

## Mouse and pointer

With [`usePointer`](/base/pointer) running, hovering an action shows its hover look and a click focuses and presses it. The vertical wheel moves between the actions and the rows below them, as Up and Down would.

## Accessibility

The actions and the sections' items announce themselves. The title is not announced on its own: name it in the main action's label when that helps (`label="Play Northern Line"`).

## Theme tokens

`colors.background` (page and the 78% scrim over the backdrop), `foreground`, `mutedForeground`, `muted` (poster placeholder); `typography.lg` (×1.6 for the title), `md`, `sm`; `spacing.sm`, `lg`, `xl`; `radius.md`.
