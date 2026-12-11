import { afterEach, describe, expect, test, vi } from "vitest";
import { flush } from "solid-js";
import { mount, type TestNode } from "@tvui-kit/adapter-test";
import { Input, type InputProps } from "../Input";
import type { TextField } from "../createTextField";
import { TokenText, createTokenTable, toMarkup, tokens, type TextToken, type TokensOptions } from "./index";

const people: TextToken[] = [
  { id: "1", label: "Ada", kind: "person" },
  { id: "2", label: "Alan", kind: "person" },
  { id: "3", label: "Grace", kind: "person" },
];

// fontSize 20 in the test adapter: 10 pixels per character, so a space is 10. A chip's label is drawn
// at 0.6 of the 30 pixel line (18: 9 pixels per character) with 8 either side: "Ada" is 27 + 16 = 43
// pixels, which the field rounds up to 5 spaces (50 pixels).
async function setup(props: Partial<InputProps> = {}, options: Partial<TokensOptions> = {}) {
  let field!: TextField;
  const table = options.table ?? createTokenTable();
  const opts: TokensOptions = {
    table,
    triggers: [{ char: "@", suggest: (q) => people.filter((p) => p.label.toLowerCase().startsWith(q.toLowerCase())) }],
    ...options,
  };
  const mounted = await mount(() => (
    <Input label="Message" width={600} fontSize={20} lineHeight={30} extensions={[tokens(opts)]} fieldRef={(f) => (field = f)} {...props} />
  ));
  mounted.root.focus();
  const overlays = () => mounted.host.overlays ?? [];
  const suggestions = () => overlays().flatMap((o) => [...o.walk()].filter((n) => n.kind === "focusable").map((n) => n.label));
  const texts = (node: TestNode) => [...node.walk()].filter((n) => n.kind === "text").map((n) => String(n.props.children ?? n.text ?? ""));
  const drawn = () => [...mounted.root.walk()].filter((n) => n.kind === "text").map((n) => n.text);
  return { ...mounted, table, field: () => field, overlays, suggestions, texts, drawn };
}

const settle = async () => {
  for (let i = 0; i < 3; i++) {
    await Promise.resolve();
    flush();
  }
};

describe("tokens", () => {
  afterEach(() => vi.restoreAllMocks());

  test("a trigger offers tokens as it is typed; the arrows and Enter insert one, with a space after it", async () => {
    const { host, field, suggestions, table } = await setup();
    host.key("enter");
    host.type("hi @a");
    await settle();
    expect(suggestions()).toEqual(["Ada", "Alan"]);
    host.key("down");
    host.keyDown("Enter");
    await settle();
    expect(suggestions()).toEqual([]);
    expect(toMarkup(field().value(), table)).toBe("hi @[Alan](person:2) ");
    expect(field().selection()).toEqual({ anchor: 5, focus: 5 });
    expect(field().editing()).toBe(true);
  });

  test("Escape closes the suggestions and keeps the text; a query with no match shows none", async () => {
    const { host, field, suggestions } = await setup();
    host.key("enter");
    host.type("@g");
    await settle();
    expect(suggestions()).toEqual(["Grace"]);
    host.keyDown("Escape");
    await settle();
    expect(suggestions()).toEqual([]);
    expect(field().editing()).toBe(true);
    host.type("x");
    await settle();
    expect(suggestions()).toEqual([]);
    expect(field().value()).toBe("@gx");
  });

  test("the field makes room for a chip and draws it; the caret and the drawn text line up with it", async () => {
    const { host, field, drawn, root } = await setup();
    host.key("enter");
    host.type("hi @ad");
    await settle();
    host.keyDown("Enter");
    host.type("x");
    // "hi " (30) + the chip (5 spaces, 50) + " x" (20).
    expect(field().caret().x).toBe(100);
    expect(drawn()).toContain("hi       x");
    const chip = [...root.walk()].find((n) => n.kind === "text" && n.text === "Ada");
    expect(chip).toBeTruthy();
  });

  test("a token is one unit: Backspace deletes it whole, and the arrows select it before stepping past", async () => {
    const onActivate = vi.fn();
    const { host, field, table } = await setup({}, { onActivate });
    host.key("enter");
    host.type("@ad");
    await settle();
    host.keyDown("Enter");
    // "<Ada> |": Left steps over the space, then selects the token.
    host.key("left");
    expect(field().selection()).toEqual({ anchor: 1, focus: 1 });
    host.key("left");
    expect(field().selection()).toEqual({ anchor: 1, focus: 0 });
    host.keyDown("Enter");
    expect(onActivate).toHaveBeenCalledWith(table.tokenOf(field().value()[0]!), 0);
    host.key("left");
    expect(field().selection()).toEqual({ anchor: 0, focus: 0 });
    host.key("right");
    expect(field().selection()).toEqual({ anchor: 0, focus: 1 });
    host.key("right");
    expect(field().selection()).toEqual({ anchor: 1, focus: 1 });
    host.keyDown("Backspace");
    expect(field().value()).toBe(" ");
  });

  test("a click on a chip selects its token and activates it; the preview shows for it", async () => {
    const onActivate = vi.fn();
    const { host, root, field, overlays, texts } = await setup({}, { onActivate, preview: (t) => `${t.label}, person ${t.id}` });
    host.key("enter");
    host.type("to @gr");
    await settle();
    host.keyDown("Enter");
    host.keyDown("End");
    await settle();
    expect(overlays()).toHaveLength(0);
    // "to " is 30 pixels; the chip is from 30 to 90 ("Grace": 45 + 16 = 61, 7 spaces).
    root.click(50, 10);
    await settle();
    expect(field().selection()).toEqual({ anchor: 3, focus: 4 });
    expect(onActivate).toHaveBeenCalledTimes(1);
    expect(overlays().flatMap(texts)).toContain("Grace, person 3");
    host.key("right");
    await settle();
    expect(overlays()).toHaveLength(0);
    // A pointer over the chip shows it too.
    root.hover({ x: 40, y: 10 });
    await settle();
    expect(overlays().flatMap(texts)).toContain("Grace, person 3");
    root.hover(null);
    await settle();
    expect(overlays()).toHaveLength(0);
  });

  test("typed text becomes a token by a rule, once the next character is typed", async () => {
    const tag = { pattern: /#(\w+)/, token: (m: RegExpExecArray) => ({ id: m[1]!, label: `#${m[1]}`, kind: "tag" }) };
    const { host, field, table } = await setup({}, { derive: [tag] });
    host.key("enter");
    host.type("watch #news");
    expect(field().value()).toBe("watch #news");
    host.type(" now");
    expect(toMarkup(field().value(), table)).toBe("watch @[#news](tag:news) now");
    expect(field().selection().focus).toBe(field().value().length);
  });

  test("a restored value draws its tokens; a pasted character the table does not know is dropped, one it knows is a token", async () => {
    const table = createTokenTable();
    const ada = table.charFor(people[0]!);
    const { host, field, root } = await setup({ defaultValue: `cc ${ada}` }, { table });
    expect([...root.walk()].some((n) => n.kind === "text" && n.text === "Ada")).toBe(true);
    host.key("enter");
    host.textInput!.paste(`x${String.fromCharCode(0xe005)}y`);
    expect(field().value()).toBe(`cc ${ada}xy`);
    expect(field().selection()).toEqual({ anchor: 6, focus: 6 });
    host.textInput!.paste(ada);
    expect(toMarkup(field().value(), table)).toBe("cc @[Ada](person:1)xy@[Ada](person:1)");
  });

  test("a field that cannot hold tokens is left as it is, with a warning", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const { host, field, suggestions } = await setup({ masked: true });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("masked"));
    host.key("enter");
    host.type("@a");
    await settle();
    expect(suggestions()).toEqual([]);
    expect(field().value()).toBe("@a");
  });

  test("TokenText draws a value outside a field: text runs and chips", async () => {
    const table = createTokenTable();
    const value = `Ask ${table.charFor(people[2]!)} today`;
    const { root } = await mount(() => <TokenText value={value} table={table} fontSize={20} />);
    expect([...root.walk()].filter((n) => n.kind === "text").map((n) => n.text)).toEqual(["Ask ", "Grace", " today"]);
  });
});
