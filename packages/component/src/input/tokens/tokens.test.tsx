import { describe, expect, test } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { Input } from "../Input";
import { ThemeProvider, lightTheme } from "../../theme";
import { TokenText, createTokenTable, tokens } from "./index";

describe("the styled tokens", () => {
  test("a chip in the field takes the theme's look; `look` overrides parts of it", async () => {
    const table = createTokenTable();
    const value = `cc ${table.charFor({ id: "1", label: "Ada" })}`;
    const { root } = await mount(() => (
      <ThemeProvider theme={lightTheme}>
        <Input label="To" defaultValue={value} extensions={[tokens({ table, look: { radius: 3 } })]} />
      </ThemeProvider>
    ));
    const label = root.find((n) => n.kind === "text" && n.text === "Ada")!;
    const chip = label.parent!;
    expect(chip.get("color")).toBe(lightTheme.colors.secondary);
    expect(chip.get("radius")).toBe(3);
    expect(label.props.color).toBe(lightTheme.colors.secondaryForeground);
  });

  test("TokenText draws in the theme's type", async () => {
    const table = createTokenTable();
    const value = `Hi ${table.charFor({ id: "1", label: "Ada" })}`;
    const { root } = await mount(() => (
      <ThemeProvider theme={lightTheme}>
        <TokenText value={value} table={table} size="lg" />
      </ThemeProvider>
    ));
    const hi = root.find((n) => n.kind === "text" && n.text === "Hi ")!;
    expect(hi.props.fontSize).toBe(lightTheme.typography.lg.fontSize);
    expect(hi.props.color).toBe(lightTheme.colors.foreground);
    expect(root.find((n) => n.kind === "text" && n.text === "Ada")).toBeTruthy();
  });
});
