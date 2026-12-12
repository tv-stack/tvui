// Tabs: how a tab is announced. Plain functions, no Solid.

/** `"manual"`: OK or a click selects the focused tab. `"automatic"`: moving focus selects it. */
export type TabsActivation = "manual" | "automatic";

/** The words a tab is announced with. Pass your own to translate them. */
export interface TabWords {
  tab: string;
  of: string;
  selected: string;
}

export const TAB_WORDS: TabWords = { tab: "tab", of: "of", selected: "selected" };

export interface TabLabelState {
  index: number;
  count: number;
  selected: boolean;
  /** A count or a short note shown beside the label, read after it. */
  badge?: string | number;
}

/** `"Movies, tab, 2 of 5, selected"`; with a badge, `"Downloads, 3, tab, 4 of 5"`. */
export function tabLabel(label: string, state: TabLabelState, words: TabWords = TAB_WORDS): string {
  const parts = [label];
  if (state.badge !== undefined && state.badge !== "") parts.push(String(state.badge));
  parts.push(words.tab, `${state.index + 1} ${words.of} ${state.count}`);
  if (state.selected) parts.push(words.selected);
  return parts.join(", ");
}
