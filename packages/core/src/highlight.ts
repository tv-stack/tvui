/** A run of a text: `highlighted` when it matches the query. */
export interface TextRun {
  text: string;
  highlighted: boolean;
}

export interface HighlightOptions {
  /** Only a match at the very start counts. Default `false`: every match. */
  prefix?: boolean;
  /** Match upper and lower case exactly. Default `false`. */
  caseSensitive?: boolean;
}

/**
 * `text` in runs, the parts that match `query` marked `highlighted`, for a search result that shows
 * what matched. Matches do not overlap; an empty query gives one plain run. Case is folded per
 * character, so the runs always add up to `text`.
 */
export function highlightRuns(text: string, query: string | undefined, options: HighlightOptions = {}): TextRun[] {
  if (!query || !text) return text ? [{ text, highlighted: false }] : [];
  const fold = (s: string) => (options.caseSensitive ? s : s.toLocaleLowerCase());
  const chars = [...text];
  const q = [...query].map(fold).join("");
  const runs: TextRun[] = [];
  let plain = "";
  for (let i = 0; i < chars.length; ) {
    let matched = 0;
    if (!options.prefix || i === 0) {
      let built = "";
      for (let j = i; j < chars.length && built.length < q.length; j++) {
        built += fold(chars[j]!);
        if (built === q) {
          matched = j - i + 1;
          break;
        }
      }
    }
    if (matched) {
      if (plain) runs.push({ text: plain, highlighted: false });
      plain = "";
      runs.push({ text: chars.slice(i, i + matched).join(""), highlighted: true });
      i += matched;
      if (options.prefix) {
        plain = chars.slice(i).join("");
        break;
      }
    } else plain += chars[i++];
  }
  if (plain) runs.push({ text: plain, highlighted: false });
  return runs;
}

/** `text` hidden: one `char` (default `"•"`) per character, spaces kept so its shape stays. */
export function maskText(text: string, char = "•"): string {
  return [...text].map((c) => (/\s/.test(c) ? c : char)).join("");
}
