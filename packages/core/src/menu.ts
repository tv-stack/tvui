// Menus: how an item is announced. Plain functions, no Solid.

export type MenuItemKind = "item" | "checkbox" | "radio" | "submenu";

/** The words a menu item is announced with. Pass your own to translate them. */
export interface MenuWords {
  checkbox: string;
  radio: string;
  checked: string;
  notChecked: string;
  selected: string;
  submenu: string;
}

export const MENU_WORDS: MenuWords = {
  checkbox: "checkbox",
  radio: "option",
  checked: "checked",
  notChecked: "not checked",
  selected: "selected",
  submenu: "submenu",
};

export interface MenuItemLabelState {
  kind: MenuItemKind;
  checked?: boolean;
  /** Shown at the item's end (a value, a shortcut), read after the label. */
  hint?: string;
  description?: string;
}

/**
 * `"Open"`, `"Subtitles, checkbox, checked"`, `"English, option, selected"`,
 * `"Audio, submenu, English"` (a hint is read after the kind).
 */
export function menuItemLabel(label: string, state: MenuItemLabelState, words: MenuWords = MENU_WORDS): string {
  const parts = [label];
  if (state.kind === "checkbox") parts.push(words.checkbox, state.checked ? words.checked : words.notChecked);
  else if (state.kind === "radio") {
    parts.push(words.radio);
    if (state.checked) parts.push(words.selected);
  } else if (state.kind === "submenu") parts.push(words.submenu);
  if (state.hint) parts.push(state.hint);
  if (state.description) parts.push(state.description);
  return parts.join(", ");
}
