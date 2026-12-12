---
title: Pagination
description: Unstyled page buttons with Previous and Next, and the page state to build your own.
group: Base
order: 33
---

`Pagination` is an unstyled set of page buttons: Previous, the pages around the current one with gaps (`…`) for the hidden ones, and Next. It is for results, a catalog or a long list split into pages, and for the dots under a carousel. The arrows move between the buttons, OK or a click goes to a page, and Page Up and Page Down (a remote's Channel keys) turn the page from any button. After a page change, focus stays on the page the user chose, even though the buttons around it are renumbered. You give it its look; [Pagination](/components/pagination) in `@tvui-kit/component` is the same control in the theme's look.

`createPagination` is the page state alone. Which pages to show (`paginationItems`), the keys (`paginationKey`) and the announcement (`pageLabel`) are plain functions in `@tvui-kit/core`.

## Import

```tsx
import {
  Pagination,
  createPagination,
  type PaginationButtonState,
  type PaginationControl,
  type PaginationProps,
} from "@tvui-kit/base";
```

## Usage

The examples give the buttons one look: the current page filled (`$pressed`), the focused button ringed.

<tv-preview name="base/pagination/usage"></tv-preview>

```tsx
const button = {
  direction: "row",
  align: "center",
  height: 64,
  padding: [0, 22],
  radius: 12,
  color: "#00000000",
  border: { width: 0, color: "#3b82f6ff" },
  $pressed: { color: "#3b82f6ff" },
  $focus: { border: { width: 4, color: "#3b82f6ff" } },
  $disabled: { alpha: 0.4 },
} satisfies BoxStyleSheet;

<Pagination
  autofocus
  total={20}
  gap={8}
  buttonStyle={button}
  textColor="#fafafaff"
/>;
```

A button without a width fits its text: give `buttonStyle` a row `direction` and leave `justify` at its start, or give it a `width` (the style function gets the button's `page`, to size it).

The number of buttons never changes while the page does (one at each end, the current page with one sibling on each side, and the gaps), so the row does not jump. `siblings` and `boundaries` show more.

### Controlled

<tv-preview name="base/pagination/controlled"></tv-preview>

```tsx
const [page, setPage] = createSignal(5);

<List orientation="vertical" gap={32}>
  <Pagination
    autofocus
    total={50}
    page={page()}
    onPageChange={setPage}
    siblings={2}
    buttonStyle={button}
  />
  <Text fontSize={30}>
    {`Results ${(page() - 1) * 24 + 1} to ${page() * 24}`}
  </Text>
</List>;
```

### Compact, with First and Last

`pages={false}` leaves the controls and a status between them (`renderStatus`, default `"3 / 12"`), for a narrow space. `firstLast` adds First and Last.

<tv-preview name="base/pagination/compact"></tv-preview>

```tsx
<Pagination
  autofocus
  total={12}
  defaultPage={3}
  pages={false}
  firstLast
  buttonStyle={button}
/>;
```

The controls show their words (`"Previous page"`…) unless `renderControl` draws them.

### Dots

With every page shown (`siblings` at least `total`), no controls and `renderPage` drawing a dot, it is a carousel's position. Keep `total` small.

<tv-preview name="base/pagination/dots"></tv-preview>

```tsx
<Pagination
  autofocus
  total={5}
  siblings={5}
  previousNext={false}
  gap={4}
  buttonStyle={{ ...look, width: 48, height: 48 }}
  renderPage={(_, s) => (
    <Box
      width={s().current ? 28 : 14}
      height={14}
      radius={7}
      color={s().current ? "#fafafaff" : "#737373ff"}
    />
  )}
/>;
```

### Your own control on `createPagination`

```tsx
const pages = createPagination({ total: 10, defaultPage: 1 });

pages.page(); // 1
pages.go(4); // clamped to 1–10, calls onPageChange
paginationItems({ page: 4, total: 10 });
// [page 1, page 2, page 3, page 4, page 5, ellipsis, page 10]
```

## Props

Every [List](/base/list) prop except `children`, `selected`, `onSelectedChange` and `wrap` is accepted, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `total` | `number` | required | How many pages there are. |
| `page` | `number` | | Controlled current page, from 1. |
| `defaultPage` | `number` | `1` | Initial page when uncontrolled. |
| `onPageChange` | `(page: number) => void` | | Called with the page to show. |
| `siblings` | `number` | `1` | Pages shown on each side of the current one. |
| `boundaries` | `number` | `1` | Pages always shown at each end. |
| `pages` | `boolean` | `true` | `false`: the controls and the status only. |
| `previousNext` | `boolean` | `true` | Shows Previous and Next. |
| `firstLast` | `boolean` | `false` | Shows First and Last. |
| `disabled` | `boolean` | `false` | Every button ignores OK and the pointer. |
| `buttonStyle` | `BoxStyleSheet \| (state: PaginationButtonState) => BoxStyleSheet` | a row that fits its text | Each button's box; `$pressed` is the current page. |
| `buttonTransition` | `BoxProps["transition"]` | | Each button's transitions. |
| `renderPage` | `(page, state) => Element` | the number | A page button's content. |
| `renderControl` | `(control, state) => Element` | its word | A control's content. |
| `renderEllipsis` | `() => Element` | `"…"` | A gap of hidden pages. |
| `renderStatus` | `(page, total) => Element` | `"3 / 10"` | With `pages={false}`, between the controls. |
| `words` | `PaginationWords` | English | The controls' words and the announcements. |
| `fontFamily`, `fontSize`, `textColor`, `currentTextColor` | | `fontSize` 30 | The default content's text. |

`PaginationButtonState`: `page` (0 for a control or a gap), `control` (`"first"`, `"previous"`, `"next"`, `"last"`), `current`, `focused`, `disabled`.

### `createPagination(props)`

Takes `total`, `page`, `defaultPage` and `onPageChange`; returns `page()` (always within 1 and `total`) and `go(page)`.

## States

| State | When |
| --- | --- |
| `$pressed` | The current page's button. |
| `$focus` | The focused button. |
| `$disabled` | Previous and First on the first page, Next and Last on the last, the gaps, and every button with `disabled`. |

## Focus and remote keys

| Key | Does |
| --- | --- |
| **Left** / **Right** | The previous or next button; gaps and disabled controls are skipped. |
| **OK** / **Enter** | Goes to the page, or to the control's page. |
| **Page Up** / **Channel Up** | The previous page, from any button. |
| **Page Down** / **Channel Down** | The next page, from any button. |
| **Home** / **End** | The first or last page. |

After a page change, focus goes to the new current page; a control keeps it unless the change disabled it (Next on the last page), and then it moves to the current page.

While the pointer is in use under an adapter that hides the focus look (`focusVisible` under `@tvui-kit/adapter-solidtv`), the `focused` state of each control is not drawn either. The focus stays where it is, and the next key draws it again (see [Host components](/base/host#the-focus-look-under-the-pointer)).

## Mouse and pointer

With [`usePointer`](/base/pointer) running:

- **Hover** gives a button `$hover`; the focus stays where it is.
- **Click** goes to the page, the same path as OK.
- **Wheel** over the buttons moves between them.
- **Disabled:** disabled controls and gaps ignore hover and click.

## Touch

A **tap** works as a click.

## Accessibility

A page button announces `"Page 3 of 10"`, and `"Page 3 of 10, current"` on the current page. The controls announce `"Previous page"`, `"Next page"`, `"First page"` and `"Last page"`. Pass `words` (`previous`, `next`, `first`, `last`, `page(page, total)`, `current`, `more`) for another language.

## Adapters

Works on every adapter: it is built only from [host components](/base/host) (`List`, `Focusable`, `Text`) and `useFocus`.

## Theme tokens

None: the look comes from the props.
