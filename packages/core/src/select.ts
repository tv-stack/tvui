// A select's options: groups flattened into one list, search, type-ahead, and the spoken labels.

/** One choice of a select. */
export interface SelectOption<V = string> {
  value: V;
  label: string;
  /** A muted line under the label, also announced. */
  description?: string;
  disabled?: boolean;
}

/** Options under a heading. */
export interface SelectGroup<V = string> {
  group: string;
  options: readonly (string | SelectOption<V>)[];
}

/** What a select's `items` hold: a string (its own value and label), an option, or a group of them. */
export type SelectItem<V = string> = string | SelectOption<V> | SelectGroup<V>;

/** An option in the flat list a menu shows, with the group it is in. */
export interface SelectEntry<V = string> {
  option: SelectOption<V>;
  /** The heading of its group, if it has one. */
  group?: string;
  /** The first entry shown of its group: the heading is drawn above it. */
  first: boolean;
}

const asOption = <V>(item: string | SelectOption<V>): SelectOption<V> =>
  typeof item === "string" ? ({ value: item, label: item } as unknown as SelectOption<V>) : item;

/** The options of `items` in order, groups flattened, each with its group. */
export function flattenSelect<V>(items: readonly SelectItem<V>[]): SelectEntry<V>[] {
  const out: SelectEntry<V>[] = [];
  for (const item of items) {
    if (typeof item === "object" && "group" in item) {
      item.options.forEach((o, i) => out.push({ option: asOption(o), group: item.group, first: i === 0 }));
    } else out.push({ option: asOption(item), first: false });
  }
  return out;
}

/** `text` for matching: lower case, without accents (é → e, đ → d). */
export function foldText(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
}

/** Whether `option` matches a search `query`: its label (or description) contains it, case and accents ignored. */
export function matchOption(option: SelectOption<unknown>, query: string): boolean {
  const q = foldText(query.trim());
  if (!q) return true;
  return foldText(option.label).includes(q) || (!!option.description && foldText(option.description).includes(q));
}

/**
 * The entries that match `query`, each group's heading moved to its first match. `match` replaces
 * the default, {@link matchOption}.
 */
export function filterSelect<V>(
  entries: readonly SelectEntry<V>[],
  query: string,
  match: (option: SelectOption<V>, query: string) => boolean = matchOption,
): SelectEntry<V>[] {
  if (!query.trim()) return entries.slice();
  const out: SelectEntry<V>[] = [];
  for (const e of entries) {
    if (!match(e.option, query)) continue;
    const prev = out[out.length - 1];
    out.push({ ...e, first: !!e.group && prev?.group !== e.group });
  }
  return out;
}

/**
 * Type-ahead: the index of the next label (after `from`, wrapping) that starts with `query`, case
 * and accents ignored, skipping those `enabled` refuses. A query of one repeated letter ("ccc")
 * steps through the labels starting with it. -1 when none.
 */
export function typeahead(labels: readonly string[], from: number, query: string, enabled: (index: number) => boolean = () => true): number {
  let q = foldText(query);
  if (!q || !labels.length) return -1;
  const same = [...q].every((c) => c === q[0]);
  // "ccc" cycles through the c's; "ca" searches from the current one, which may still match.
  const start = same ? from + 1 : Math.max(from, 0);
  if (same) q = q[0]!;
  for (let k = 0; k < labels.length; k++) {
    const i = (((start + k) % labels.length) + labels.length) % labels.length;
    if (enabled(i) && foldText(labels[i]!).startsWith(q)) return i;
  }
  return -1;
}

/** What a select announces on focus: `"Country, pop-up button, Vietnam"`, the placeholder while nothing is chosen. */
export function selectLabel(options: { label?: string; value?: string | null; placeholder?: string; expanded?: boolean; disabled?: boolean }): string {
  const parts = [options.label, "pop-up button", options.value ?? options.placeholder ?? "none"];
  if (options.expanded) parts.push("expanded");
  if (options.disabled) parts.push("dimmed");
  return parts.filter(Boolean).join(", ");
}

/** What an option announces on focus: `"Vietnam, selected, 3 of 10"`, with its group's heading when it starts one. */
export function selectOptionLabel(option: SelectOption<unknown>, index: number, count: number, selected: boolean, group?: string): string {
  return [group, option.label, option.description, selected ? "selected" : undefined, option.disabled ? "dimmed" : undefined, `${index + 1} of ${count}`]
    .filter(Boolean)
    .join(", ");
}
