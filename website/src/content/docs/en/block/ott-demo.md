---
title: OTT demo app
description: A runnable streaming app built from the blocks.
group: Block
order: 60
---

`apps/ott` in the repository is a small streaming app made from the blocks and the kit components, to see them together and to start an app from. It runs in a browser at 1920×1080 (scaled to the window) and is driven by the keyboard's arrows, Enter and Escape (or Backspace) as a remote's Back, or by the mouse.

## Run it

```sh
pnpm install
pnpm --filter ott dev    # http://localhost:5174
pnpm --filter ott build  # static files in apps/ott/dist
```

## Screens

| Screen | Blocks |
| --- | --- |
| Profiles | `ProfilePicker` |
| Home | `TopNav`, `HeroBanner`, `ContinueWatchingRail`, `ContentRail` |
| Movies, Series | `TopNav`, `CardGrid`, `LoadingState` |
| Title | `TitleDetail`, `EpisodeList`, `ContentRail` |
| Player | `PlayerControls` over a placeholder video (a backdrop and a clock) |
| Search | `SearchPanel` |
| Settings | `SettingsList`, `EmptyState` |

## How it is put together

- **Screens** are a stack in a signal: opening a title pushes it, Back pops it. A key handler at the root of the app turns Escape and Backspace into Back, unless a block handled it first.
- **Focus**: each screen mounts with `autofocus` on its first control; the top bar and the content sit in a vertical `List`, so Up and Down move between them.
- **Data** is made up: titles, synopses and people's names are invented, and the pictures are placeholder photos from Lorem Picsum, free to use under the Unsplash License. There are no real brands or logos.
- **Player**: the video is a placeholder; the controls hide after three seconds without a key and come back on any key.

## Mouse and desktop

- **Pointer and keys** stay in step: moving the mouse puts the app in pointer mode, where hovering focuses and a click presses; an arrow key puts it back in key mode and hides the cursor. The mode is on `<html data-input="pointer|key">`.
- **Scrolling**: the stage is scaled to the window's width, so a short window shows a normal scrollbar and the page scrolls like any website. The wheel scrolls the page first; once the page cannot scroll further that way, it steps through the rails. In key mode, moving the focus scrolls the page to keep it in view.
- **Player**: clicking or dragging on the timeline seeks, through the opt-in [`pointerSeek`](/blocks/player-controls#mouse-and-pointer); moving the mouse shows the controls.
- Resizing the window to a new width reloads the page, to lay the stage out at the new scale.
