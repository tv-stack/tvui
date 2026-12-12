import { For, createMemo, createSignal, omit, onSettled, untrack, type Accessor, type Element } from "solid-js";
import { TAB_WORDS, edgeIndex, edgeKey, tabLabel, type Color, type TabWords, type TabsActivation } from "@tvui-kit/core";
import { Focusable, HostList, Text, useFocus, type HostKeyEvent, type HostNode, type ListProps, type BoxProps, type OmitProps, useFocusVisible } from "../host";
import { createFocusWithin, FIT, styleFor, type StyleFor } from "../navigation";

export type { TabWords, TabsActivation } from "@tvui-kit/core";

/** One tab. */
export interface TabItem {
  /** Identifies the tab: what `value` and `onValueChange` carry. */
  value: string;
  /** The tab's text, also announced. */
  label: string;
  /** Skipped by the arrows, ignores OK and the pointer. */
  disabled?: boolean;
  /** A count or a short note beside the label (`3`, `"New"`), announced after it. */
  badge?: string | number;
}

/** What a tab's look and content can follow. */
export interface TabState {
  index: number;
  selected: boolean;
  focused: boolean;
  disabled: boolean;
}

export interface TabsStateProps {
  items: readonly TabItem[];
  /** Controlled selection: the `value` of the selected tab. */
  value?: string;
  /** Initial selection when uncontrolled. Default: the first enabled tab. */
  defaultValue?: string;
  /** Called with the tab that gets selected. */
  onValueChange?: (value: string) => void;
}

export interface TabsState {
  /** The selected tab's value. */
  value: Accessor<string | undefined>;
  /** Selects a tab: reports it through `onValueChange`, and keeps it when uncontrolled. */
  select(value: string): void;
}

/** The selection of a set of tabs: controlled when `props.value` is set, else held here. */
export function createTabs(props: TabsStateProps): TabsState {
  const [own, setOwn] = createSignal(untrack(() => props.defaultValue ?? props.items.find((i) => !i.disabled)?.value));
  const value = () => props.value ?? own();
  return {
    value,
    select(next) {
      if (next === value()) return;
      if (props.value === undefined) setOwn(next);
      props.onValueChange?.(next);
    },
  };
}

export interface TabsProps extends TabsStateProps, OmitProps<ListProps, "children" | "selected" | "onSelectedChange"> {
  /** `"manual"` (default): OK or a click selects the focused tab. `"automatic"`: focus selects it, after `activationDelay`. */
  activation?: TabsActivation;
  /** With `activation="automatic"`: milliseconds focus must rest on a tab before it is selected. Default 0. */
  activationDelay?: number;
  /** Every tab ignores OK and the pointer, and the arrows skip them all. */
  disabled?: boolean;
  /** Each tab's box: a style sheet (`$pressed` is the selected tab), or one per state. */
  tabStyle?: StyleFor<TabState>;
  /** Each tab's transitions (its scale on focus, its fill). */
  tabTransition?: BoxProps["transition"];
  /** Draws a tab's content. Default: its label. */
  tab?: (item: TabItem, state: Accessor<TabState>) => Element;
  /** Focus stops before and after the tabs, in the same row (a back button, a search button). */
  prefix?: Element;
  suffix?: Element;
  /** Called when a tab gets focus. */
  onTabFocus?: (value: string) => void;
  /** The words a tab is announced with. Default: English. */
  words?: TabWords;
  /** The default content's font. */
  fontFamily?: string;
  /** Default 30. */
  fontSize?: number;
  textColor?: Color;
  /** The selected tab's text. Default `textColor`. */
  selectedTextColor?: Color;
}

/**
 * An unstyled tab bar: one row (or column) of tabs, one of them selected. The arrows move along it
 * and skip disabled tabs, Home and End jump to the ends, OK or a click selects (or focus does, with
 * `activation="automatic"`). Focus comes into the bar on the selected tab. Layout and look come
 * from the props you pass.
 */
export function Tabs(props: TabsProps) {
  const tabs = createTabs(props);
  const focus = useFocus();
  const nodes = new Map<string, HostNode>();
  const [focused, setFocused] = createSignal<string | undefined>();
  // The focus look shows only while the focus is visible (not while the pointer is in use).
  const shown = useFocusVisible();
  const [, onWithin] = createFocusWithin();
  let timer: ReturnType<typeof setTimeout> | undefined;
  onSettled(() => () => clearTimeout(timer));
  const enabled = (i: number) => !props.disabled && !props.items[i]?.disabled;
  const offset = () => (props.prefix != null ? 1 : 0);
  const selectedIndex = () => Math.max(0, props.items.findIndex((i) => i.value === tabs.value())) + offset();
  const rest = omit(
    props,
    "items",
    "value",
    "defaultValue",
    "onValueChange",
    "activation",
    "activationDelay",
    "disabled",
    "tabStyle",
    "tabTransition",
    "tab",
    "prefix",
    "suffix",
    "onTabFocus",
    "words",
    "fontFamily",
    "fontSize",
    "textColor",
    "selectedTextColor",
  );

  const onKeyDown = (e: HostKeyEvent) => {
    const edge = edgeKey(e.key);
    if (!edge) return false;
    const index = edgeIndex(props.items.length, edge, enabled);
    const node = index === null ? undefined : nodes.get(props.items[index]!.value);
    if (node) focus(node);
    return true;
  };

  const onFocus = (item: TabItem, on: boolean) => {
    onWithin(on);
    if (!on) {
      setFocused((f) => (f === item.value ? undefined : f));
      clearTimeout(timer);
      return;
    }
    setFocused(item.value);
    props.onTabFocus?.(item.value);
    if (props.activation !== "automatic") return;
    clearTimeout(timer);
    const delay = props.activationDelay ?? 0;
    if (delay > 0) timer = setTimeout(() => tabs.select(item.value), delay);
    else tabs.select(item.value);
  };

  return (
    <HostList scroll="edge" {...rest} selected={selectedIndex()}>
      {props.prefix}
      <For each={props.items}>
        {(item, index) => {
          const state = createMemo<TabState>(() => ({
            index: index(),
            selected: tabs.value() === item.value,
            focused: shown() && focused() === item.value,
            disabled: !!props.disabled || !!item.disabled,
          }));
          return (
            <Focusable
              ref={(node: HostNode) => void nodes.set(item.value, node)}
              style={styleFor(props.tabStyle, state()) ?? FIT}
              transition={props.tabTransition}
              states={{ $pressed: state().selected }}
              disabled={state().disabled}
              label={tabLabel(item.label, { index: index(), count: props.items.length, selected: state().selected, badge: item.badge }, props.words ?? TAB_WORDS)}
              onPress={() => tabs.select(item.value)}
              onKeyDown={onKeyDown}
              onFocusChange={(on) => onFocus(item, on)}
            >
              {props.tab ? (
                props.tab(item, state)
              ) : (
                <Text
                  fontFamily={props.fontFamily}
                  fontSize={props.fontSize ?? 30}
                  color={state().selected ? (props.selectedTextColor ?? props.textColor) : props.textColor}
                >
                  {item.label}
                </Text>
              )}
            </Focusable>
          );
        }}
      </For>
      {props.suffix}
    </HostList>
  );
}
