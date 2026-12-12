---
title: Tabs
description: An unstyled tab bar, and the selection state to build your own.
group: Base
order: 30
---

`Tabs` is an unstyled tab bar: one row (or column) of tabs with one of them selected, for a page's top navigation or for the sections of a details screen. The arrows move along the bar and skip disabled tabs, OK or a click selects the focused tab, and focus comes into the bar on the selected tab, so Up from the content always lands where the user left. You give it its look; [Tabs](/components/tabs) in `@tvui-kit/component` is the same bar in the theme's look.

`createTabs` is the selection alone, for a tab bar drawn your own way. The announcement (`tabLabel`) and the Home and End rules (`edgeIndex`, `edgeKey`) are plain functions in `@tvui-kit/core`.

## Import

```tsx
import {
  Tabs,
  createTabs,
  type TabItem,
  type TabState,
  type TabsProps,
} from "@tvui-kit/base";
```

## Usage

The examples give the tabs one look: a fill on the selected tab (`$pressed`) and a ring on the focused one.

<tv-preview name="base/tabs/usage"></tv-preview>

```tsx
const items: TabItem[] = [
  { value: "home", label: "Home" },
  { value: "movies", label: "Movies" },
  { value: "shows", label: "Shows" },
  { value: "kids", label: "Kids", disabled: true },
  { value: "live", label: "Live TV" },
];

const tab = {
  direction: "row",
  align: "center",
  height: 64,
  padding: [0, 28],
  radius: 12,
  color: "#00000000",
  border: { width: 0, color: "#3b82f6ff" },
  $pressed: { color: "#3b82f6ff" },
  $focus: { border: { width: 4, color: "#3b82f6ff" } },
} satisfies BoxStyleSheet;

<Tabs autofocus items={items} gap={8} tabStyle={tab} textColor="#fafafaff" />;
```

A tab without a width fits its label: give `tabStyle` a row `direction` and leave `justify` at its start, or give it a `width`.

### Tabs with panels

The bar holds the selection; the panel under it is yours. Controlled, the selected `value` drives what the panel shows. Down goes from the bar to the panel, and Up comes back to the selected tab, not to the last one focused:

<tv-preview name="base/tabs/panels"></tv-preview>

```tsx
const [value, setValue] = createSignal("home");

<List orientation="vertical" gap={40}>
  <Tabs
    autofocus
    items={items}
    value={value()}
    onValueChange={setValue}
    tabStyle={tab}
  />
  <List gap={24}>
    <For each={rowFor(value())}>{(card) => <Card {...card} />}</For>
  </List>
</List>;
```

### Selection follows focus

With `activation="automatic"`, moving onto a tab selects it, as on a TV home screen whose rows change while the user browses. `activationDelay` waits until focus rests, so passing over tabs does not load each one:

<tv-preview name="base/tabs/automatic"></tv-preview>

```tsx
<Tabs
  autofocus
  items={items}
  activation="automatic"
  activationDelay={300}
  value={value()}
  onValueChange={setValue}
  tabStyle={tab}
/>;
```

### Your own tab content

`tabStyle` takes a function of the tab's state for a look that changes with it, and `tab` draws the content: here a count in a red dot.

<tv-preview name="base/tabs/custom"></tv-preview>

```tsx
<Tabs
  autofocus
  items={[
    { value: "inbox", label: "Inbox", badge: 4 },
    { value: "sent", label: "Sent" },
    { value: "drafts", label: "Drafts", badge: 1 },
  ]}
  gap={8}
  tabStyle={(s) => ({
    ...tab,
    height: 72,
    padding: [0, 24],
    gap: 12,
    color: s.selected ? "#fafafaff" : "#262626ff",
  })}
  tab={(item, state) => (
    <>
      <Text fontSize={30} color={state().selected ? "#0a0a0aff" : "#fafafaff"}>
        {item.label}
      </Text>
      {item.badge !== undefined && (
        <Box
          width={40}
          height={40}
          radius={20}
          color="#dc2626ff"
          direction="row"
          justify="center"
          align="center"
        >
          <Text fontSize={24}>{String(item.badge)}</Text>
        </Box>
      )}
    </>
  )}
/>;
```

### Buttons before and after the tabs

`prefix` and `suffix` are focus stops in the same row (a back button, a search button): the arrows go on to them past the first and last tab.

<tv-preview name="base/tabs/prefixSuffix"></tv-preview>

```tsx
<Tabs
  autofocus
  items={items.slice(0, 3)}
  tabStyle={tab}
  prefix={
    <Button label="Back" width={64} height={64} style={look}>
      <Text fontSize={30}>{"<"}</Text>
    </Button>
  }
  suffix={
    <Button label="Search" width={140} height={64} style={look}>
      <Text fontSize={30}>Search</Text>
    </Button>
  }
/>;
```

### Vertical tabs

`orientation="vertical"` stacks the tabs; Up and Down move between them, for a settings screen's sections:

<tv-preview name="base/tabs/vertical"></tv-preview>

```tsx
<Tabs
  autofocus
  orientation="vertical"
  items={items}
  gap={8}
  tabStyle={{ ...tab, width: 320 }}
/>;
```

### Your own bar on `createTabs`

```tsx
const tabs = createTabs({ items, defaultValue: "movies" });

tabs.value(); // "movies"
tabs.select("shows"); // calls onValueChange, keeps it when uncontrolled
```

## Props

Every [List](/base/list) prop except `children`, `selected` and `onSelectedChange` is accepted (`orientation`, `gap`, `wrap`, `autofocus`, position and size), plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `TabItem[]` | required | The tabs: `value`, `label`, `disabled`, `badge`. |
| `value` | `string` | | Controlled selection: the selected tab's `value`. |
| `defaultValue` | `string` | the first enabled tab | Initial selection when uncontrolled. |
| `onValueChange` | `(value: string) => void` | | Called with the tab that gets selected. |
| `activation` | `"manual" \| "automatic"` | `"manual"` | Manual: OK or a click selects. Automatic: focus selects. |
| `activationDelay` | `number` | `0` | With automatic activation, milliseconds focus must rest on a tab first. |
| `disabled` | `boolean` | `false` | Every tab ignores OK and the pointer. |
| `tabStyle` | `BoxStyleSheet \| (state: TabState) => BoxStyleSheet` | a row that fits its label | Each tab's box; `$pressed` is the selected tab. |
| `tabTransition` | `BoxProps["transition"]` | | Each tab's transitions. |
| `tab` | `(item, state: Accessor<TabState>) => Element` | the label | Draws a tab's content. |
| `prefix`, `suffix` | `Element` | | Focus stops before and after the tabs. |
| `onTabFocus` | `(value: string) => void` | | Called when a tab gets focus. |
| `scroll` | `ListScroll` | `"edge"` | When the bar scrolls to keep the focused tab in view. |
| `words` | `TabWords` | English | The words a tab is announced with. |
| `fontFamily`, `fontSize`, `textColor`, `selectedTextColor` | | `fontSize` 30 | The default content's text. |

`TabItem`:

| Field | Type | Description |
| --- | --- | --- |
| `value` | `string` | Identifies the tab: what `value` and `onValueChange` carry. |
| `label` | `string` | The tab's text, also announced. |
| `disabled` | `boolean` | Skipped by the arrows, ignores OK and the pointer. |
| `badge` | `string \| number` | A count or a short note beside the label, announced after it. |

`TabState` (for `tabStyle` and `tab`): `index`, `selected`, `focused`, `disabled`.

### `createTabs(props)`

Takes `items`, `value`, `defaultValue` and `onValueChange`, and returns `value()` (the selected tab's value) and `select(value)`.

## States

| State | When |
| --- | --- |
| `$pressed` | The selected tab. |
| `$focus` | The focused tab. |
| `$disabled` | A disabled tab, or every tab with `disabled`. |

## Focus and remote keys

| Key | Does |
| --- | --- |
| **Left** / **Right** (vertical: **Up** / **Down**) | Moves to the next enabled tab, then to `prefix` or `suffix`; with `wrap`, past the end to the start. |
| **Home** / **End** | Moves to the first or last enabled tab. |
| **OK** / **Enter** | Selects the focused tab (manual activation). |
| The other arrows | Leave the bar, to the content. |

Focus comes into the bar on the selected tab, from any direction.

While the pointer is in use under an adapter that hides the focus look (`focusVisible` under `@tvui-kit/adapter-solidtv`), the `focused` state that `tabStyle` and `tab` get is not drawn either. The focus stays where it is, and the next key draws it again (see [Host components](/base/host#the-focus-look-under-the-pointer)).

## Mouse and pointer

With [`usePointer`](/base/pointer) running:

- **Hover** gives a tab `$hover`; the focus stays where it is. A click focuses and selects it.
- **Click** selects the tab, the same path as OK.
- **Wheel** over the bar moves along it, as the arrows do.
- **Disabled:** a disabled tab ignores hover and click.

## Touch

A **tap** selects the tab. A swipe that starts on the bar scrolls the page, as anywhere else.

## Accessibility

A tab announces its label, its position and whether it is selected: `"Movies, tab, 2 of 5, selected"`, and with a badge `"Downloads, 3, tab, 4 of 5"`. Pass `words` to say it in another language:

```tsx
<Tabs
  items={items}
  words={{ tab: "thẻ", of: "trên", selected: "đang chọn" }}
/>;
```

## Adapters

Works on every adapter: it is built only from [host components](/base/host) (`List`, `Focusable`, `Text`) and `useFocus`.

## Theme tokens

None: the look comes from the props.
