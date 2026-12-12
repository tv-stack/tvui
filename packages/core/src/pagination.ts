// Pagination: which page buttons to show, and how they are announced. Plain functions, no Solid.

/** One slot of a pagination: a page button, or a gap of hidden pages. */
export type PaginationItem = { type: "page"; page: number } | { type: "ellipsis"; side: "start" | "end" };

export interface PaginationRange {
  /** The current page, 1-based. */
  page: number;
  /** How many pages there are. */
  total: number;
  /** Pages shown on each side of the current one. Default 1. */
  siblings?: number;
  /** Pages always shown at each end. Default 1. */
  boundaries?: number;
}

/** `page` within 1 and `total` (1 when there are no pages). */
export function clampPage(page: number, total: number): number {
  return Math.min(Math.max(1, Math.round(page) || 1), Math.max(1, total));
}

const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

/**
 * The slots of a pagination: the first and last `boundaries` pages, `siblings` pages around the
 * current one, and an ellipsis for each run of hidden pages. Every page is shown when they fit.
 * Otherwise there are always `2 * boundaries + 2 * siblings + 3` slots, whatever the current page,
 * so a view keeps one node per slot and focus stays in place while the numbers change.
 */
export function paginationItems({ page, total, siblings = 1, boundaries = 1 }: PaginationRange): PaginationItem[] {
  const count = Math.max(0, Math.floor(total));
  const current = clampPage(page, count);
  const s = Math.max(0, Math.floor(siblings));
  const b = Math.max(0, Math.floor(boundaries));
  const pages = (list: number[]): PaginationItem[] => list.map((p) => ({ type: "page", page: p }));
  if (count <= 2 * b + 2 * s + 3) return pages(range(1, count));
  const start = range(1, b);
  const end = range(count - b + 1, count);
  // The window around the current page, kept 2 * siblings + 1 wide near the ends.
  const from = Math.max(Math.min(current - s, count - b - 2 * s - 1), b + 2);
  const to = Math.min(Math.max(current + s, b + 2 * s + 2), count - b - 1);
  const items: PaginationItem[] = pages(start);
  items.push(from > b + 2 ? { type: "ellipsis", side: "start" } : { type: "page", page: b + 1 });
  items.push(...pages(range(from, to)));
  items.push(to < count - b - 1 ? { type: "ellipsis", side: "end" } : { type: "page", page: count - b });
  items.push(...pages(end));
  return items;
}

/** What a key does to a pagination: Page Up / Down (a remote's Channel keys) and Home / End. */
export function paginationKey(key: string): "previous" | "next" | "first" | "last" | null {
  switch (key) {
    case "PageUp":
    case "ChannelUp":
      return "previous";
    case "PageDown":
    case "ChannelDown":
      return "next";
    case "Home":
      return "first";
    case "End":
      return "last";
    default:
      return null;
  }
}

/** The words of a pagination: its controls' text and what is announced. Pass your own to translate them. */
export interface PaginationWords {
  previous: string;
  next: string;
  first: string;
  last: string;
  /** `"Page 3 of 10"`. */
  page: (page: number, total: number) => string;
  current: string;
  /** Read for an ellipsis, which is not a focus stop: unused by default. */
  more: string;
}

export const PAGINATION_WORDS: PaginationWords = {
  previous: "Previous page",
  next: "Next page",
  first: "First page",
  last: "Last page",
  page: (page, total) => `Page ${page} of ${total}`,
  current: "current",
  more: "More pages",
};

/** `"Page 3 of 10, current"`. */
export function pageLabel(page: number, total: number, current: boolean, words: PaginationWords = PAGINATION_WORDS): string {
  const label = words.page(page, total);
  return current ? `${label}, ${words.current}` : label;
}
