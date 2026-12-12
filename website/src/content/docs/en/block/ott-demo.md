---
title: OTT app
description: A runnable streaming app built from the blocks.
group: Block
order: 60
---

`apps/ott` in the repository is a small streaming app made from the blocks and the kit components, to see them together and to start an app from. It runs in a browser at 1920×1080 (scaled to the window) and is driven by the keyboard's arrows, Enter and Escape (or Backspace) as a remote's Back, or by the mouse.

Try it on this site: the [OTT page](/apps/ott) shows the screens and the controls, and [the live preview](/apps/ott/preview/) runs the app.

## Run it

```sh
pnpm install
# http://localhost:5174
pnpm --filter ott dev
# static files in apps/ott/dist
pnpm --filter ott build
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

- **Routes**: the app routes with `@solidjs/router` 2 (`createRouter` in `apps/ott/src/router.tsx`), one route per screen under the build's base: `/`, `/home`, `/movies`, `/series`, `/search`, `/settings`, `/title/:id`, `/watch/:id/:episode?` and `/message/:kind`. The browser's Back and Forward work, and a link to a screen can be shared or reloaded. The stage is a canvas with no links in it, so screens move with the router's `navigate`, through three helpers: `push` opens a screen over this one (a new history entry), `showSection` shows a top-bar section in its place, and `back` goes back.
- **Back**: a key handler at the root of the app turns Escape and Backspace into Back, unless a block handled it first. While the app has added history entries, Back is the browser's Back. On the entry the app was opened at (a shared link or a bookmark), it opens the screen's parent in its place, named by the route's `info.parent`: the player leads to the title, the title to Home. On Home and on the profiles, Back does nothing.
- **Focus**: each screen mounts with `autofocus` on its first control; the top bar and the content sit in a vertical `List`, so Up and Down move between them. Going back to a screen gives the focus back to the control that had it, such as the card you opened in a rail (`apps/ott/src/focus-memory.ts`).
- **Data** is made up: titles, synopses and people's names are invented, and the pictures are placeholder photos from Lorem Picsum, free to use under the Unsplash License. There are no real brands or logos.
- **Player**: the video is a placeholder; the controls hide after three seconds without a key and come back on any key.

## Mouse and desktop

- **Pointer and keys** stay in step: moving the mouse puts the app in pointer mode, where hovering focuses and a click presses; an arrow key puts it back in key mode and hides the cursor. The mode is on `<html data-input="pointer|key">`.
- **Scrolling**: the stage is scaled to the window's width, so a short window shows a normal scrollbar and the page scrolls like any website. The wheel scrolls the page first; once the page cannot scroll further that way, it steps through the rails. In key mode, moving the focus scrolls the page to keep it in view.
- **Player**: clicking or dragging on the timeline seeks, through the opt-in [`pointerSeek`](/blocks/player-controls#mouse-and-pointer); moving the mouse shows the controls.
- Resizing the window to a new width reloads the page, to lay the stage out at the new scale.

## Publishing

The docs site publishes the app with it: the site's [apps gallery](/apps) lists it, the intro page is at `/apps/ott`, and the built app at `/apps/ott/preview/`. The site is served at `tv-stack.github.io/tvui`, so the app is at https://tv-stack.github.io/tvui/apps/ott/preview/. The org's homepage at `tv-stack.github.io` lists every tv-stack project, and its gallery at https://tv-stack.github.io/apps lists their apps; it sends the older `/apps/ott` and `/apps/ott/preview/` addresses to the app here. One build does both, as the Pages workflow runs it:

```sh
# The site and the app, built
BASE_PATH=/tvui \
  pnpm --filter "website..." build
```

- The website depends on the `ott` package, so the build makes the app first. `apps/ott/vite.config.js` reads the same `BASE_PATH` and builds the app for `<base>/apps/ott/preview/`. `OTT_BASE` sets another path. Without either, the app uses relative URLs and runs from any folder.
- The site's build copies `apps/ott/dist` into `website/dist/apps/ott/preview/`. It stops if the app was built for another path.
- A static host has no file at a screen's URL, such as `/apps/ott/preview/title/northern-line`. GitHub Pages serves the site's `404.html` there, and that page sends the browser back to the app with `?route=title/northern-line`. The app puts the URL back before the router reads it, so the router opens that screen.
