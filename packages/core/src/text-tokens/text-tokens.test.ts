import { describe, expect, test } from "vitest";
import { editText, textKeyAction, type TextCommand } from "../text";
import {
  createTokenTable,
  deriveTokens,
  fromMarkup,
  fromSegments,
  insertToken,
  isTokenChar,
  selectedToken,
  stripTokenChars,
  toMarkup,
  toSegments,
  tokenAt,
  tokenQuery,
  tokenSupport,
  tokensIn,
  tokensToText,
  type TextToken,
} from "./index";

const ada: TextToken = { id: "42", label: "Ada Lovelace", kind: "person" };
const spec: TextToken = { id: "d7", label: "Spec", kind: "doc", data: { url: "/d/7" } };

describe("the table", () => {
  test("one private-use character per kind and id; the latest label wins", () => {
    const table = createTokenTable();
    const a = table.charFor(ada);
    expect(isTokenChar(a)).toBe(true);
    expect(table.charFor({ ...ada, label: "Ada King" })).toBe(a);
    expect(table.tokenOf(a)?.label).toBe("Ada King");
    expect(table.charFor({ id: "42", label: "Doc 42", kind: "doc" })).not.toBe(a);
    expect(table.tokenOf("x")).toBeUndefined();
  });
});

describe("a token is one character, so editing treats it as one unit", () => {
  const table = createTokenTable();
  const value = `Hi ${table.charFor(ada)} and ${table.charFor(spec)}`;

  test("the caret steps over it", () => {
    const after = 4;
    const left = textKeyAction({ key: "ArrowLeft" });
    expect(left).not.toBeNull();
    const state = editText({ value, selection: { anchor: after, focus: after } }, left as TextCommand);
    expect(state.selection.focus).toBe(3);
  });

  test("Backspace deletes it whole, and a selection takes all of it or none", () => {
    const back = textKeyAction({ key: "Backspace" }) as TextCommand;
    const state = editText({ value, selection: { anchor: 4, focus: 4 } }, back);
    expect(state.value).toBe(`Hi  and ${table.charFor(spec)}`);
    expect(selectedToken(value, { anchor: 3, focus: 4 }, table)?.token).toBe(ada);
    expect(selectedToken(value, { anchor: 2, focus: 4 }, table)).toBeUndefined();
  });

  test("tokensIn and tokenAt find them", () => {
    expect(tokensIn(value, table).map((t) => [t.index, t.token.id])).toEqual([
      [3, "42"],
      [9, "d7"],
    ]);
    expect(tokenAt(value, 9, table)).toBe(spec);
    expect(tokenAt(value, 0, table)).toBeUndefined();
  });
});

describe("save, restore and submit", () => {
  test("segments round-trip, with data", () => {
    const table = createTokenTable();
    const value = `Ask ${table.charFor(ada)} about ${table.charFor(spec)}.`;
    const saved = JSON.parse(JSON.stringify(toSegments(value, table)));
    expect(saved).toEqual(["Ask ", ada, " about ", spec, "."]);
    const other = createTokenTable();
    const restored = fromSegments(saved, other);
    expect(toSegments(restored, other)).toEqual(saved);
  });

  test("markup round-trips, escapes brackets, and a resolver can drop or update a token", () => {
    const table = createTokenTable();
    const odd: TextToken = { id: "a)b", label: "x]y", kind: "tag" };
    const value = `${table.charFor(ada)} wrote ${table.charFor(odd)}`;
    const markup = toMarkup(value, table);
    expect(markup).toBe("@[Ada Lovelace](person:42) wrote @[x\\]y](tag:a\\)b)");
    const other = createTokenTable();
    const back = fromMarkup(markup, other);
    expect(toSegments(back, other)).toEqual([{ id: "42", label: "Ada Lovelace", kind: "person" }, " wrote ", odd]);
    const gone = fromMarkup(markup, createTokenTable(), (t) => (t.kind === "person" ? null : t));
    expect(gone.startsWith("Ada Lovelace wrote ")).toBe(true);
  });

  test("text from outside cannot forge a token", () => {
    const table = createTokenTable();
    table.charFor(ada);
    expect(stripTokenChars("ab")).toBe("ab");
    expect(toSegments(fromMarkup("xy", table), table)).toEqual(["xy"]);
    expect(fromSegments(["pq"], table)).toBe("pq");
  });

  test("plain text puts each label in place", () => {
    const table = createTokenTable();
    const value = `cc ${table.charFor(ada)}`;
    expect(tokensToText(value, table)).toBe("cc Ada Lovelace");
    expect(tokensToText(value, table, (t) => `@${t.label}`)).toBe("cc @Ada Lovelace");
  });
});

describe("inserting from a trigger", () => {
  test("the query after a trigger at the start or after a space", () => {
    expect(tokenQuery("hi @ad", 6, "@")).toEqual({ start: 3, end: 6, query: "ad" });
    expect(tokenQuery("@", 1, "@")).toEqual({ start: 0, end: 1, query: "" });
    expect(tokenQuery("mail@ad", 7, "@")).toBeNull();
    expect(tokenQuery("hi @ad x", 8, "@")).toBeNull();
    expect(tokenQuery("hi @ada lo", 10, "@", { spaces: true })?.query).toBe("ada lo");
    expect(tokenQuery("hi @ada  lo", 11, "@", { spaces: true })).toBeNull();
    expect(tokenQuery("@abcdef", 7, "@", { maxLength: 3 })).toBeNull();
  });

  test("the token replaces the query, with one space after it", () => {
    const table = createTokenTable();
    const ch = table.charFor(ada);
    expect(insertToken("hi @ad", 3, 6, ada, table)).toEqual({ value: `hi ${ch} `, caret: 5 });
    expect(insertToken("hi @ad there", 3, 6, ada, table)).toEqual({ value: `hi ${ch} there`, caret: 5 });
  });
});

describe("deriving tokens from typed text", () => {
  const tag = { pattern: /#(\w+)/, token: (m: RegExpExecArray) => ({ id: m[1]!, label: `#${m[1]}`, kind: "tag" }) };

  test("a match becomes a token once the next character is typed", () => {
    const table = createTokenTable();
    expect(deriveTokens("see #news", 9, [tag], table)).toBeNull();
    const out = deriveTokens("see #news ", 10, [tag], table)!;
    expect(toSegments(out.value, table)).toEqual(["see ", { id: "news", label: "#news", kind: "tag" }, " "]);
    expect(out.caret).toBe(6);
  });

  test("with the caret elsewhere, every match at once; the caret keeps its place in the text", () => {
    const table = createTokenTable();
    const out = deriveTokens("#a and #b, ok", 0, [tag], table)!;
    expect(toSegments(out.value, table).map((s) => (typeof s === "string" ? s : s.id))).toEqual(["a", " and ", "b", ", ok"]);
    expect(out.caret).toBe(0);
    const end = deriveTokens("#a and #b, ok", 13, [tag], table)!;
    expect(end.caret).toBe(end.value.length);
  });

  test("a rule may decline a match", () => {
    const table = createTokenTable();
    const only = { pattern: /#(\w+)/, token: (m: RegExpExecArray) => (m[1] === "tv" ? { id: "tv", label: "#tv" } : null) };
    const out = deriveTokens("#news #tv ", 10, [only], table)!;
    expect(tokensToText(out.value, table)).toBe("#news #tv ");
    expect(tokensIn(out.value, table)).toHaveLength(1);
  });
});

describe("which fields can hold tokens", () => {
  test("not masked, formatted or patterned fields, nor keyboards without words", () => {
    expect(tokenSupport({})).toBeNull();
    expect(tokenSupport({ inputMode: "search" })).toBeNull();
    expect(tokenSupport({ masked: true })).toMatch(/masked/);
    expect(tokenSupport({ format: "999" })).toMatch(/format/);
    expect(tokenSupport({ pattern: /x/ })).toMatch(/pattern/);
    expect(tokenSupport({ inputMode: "numeric" })).toMatch(/numeric/);
  });
});
