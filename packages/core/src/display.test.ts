import { describe, expect, test } from "vitest";
import {
  AVATAR_HUES,
  avatarColors,
  avatarGroupCount,
  avatarGroupLabel,
  badgeLabel,
  badgeText,
  colorToRgba,
  highlightRuns,
  iconSvg,
  initials,
  maskText,
  svgDataUrl,
} from "./index";
import { star } from "./icons";

describe("initials", () => {
  test("first letters of the first and last words, upper-cased", () => {
    expect(initials("Ada Lovelace")).toBe("AL");
    expect(initials("grace brewster murray hopper")).toBe("GH");
    expect(initials("Grace")).toBe("G");
    expect(initials("  ")).toBe("");
    expect(initials("Nguyễn Văn An")).toBe("NA");
    expect(initials("(Bob) Smith")).toBe("BS");
    expect(initials("Ada Lovelace", 1)).toBe("A");
    expect(initials("Ada Byron Lovelace", 3)).toBe("ABL");
  });
});

// WCAG contrast ratio of two opaque colors.
const luminance = (c: `#${string}`) => {
  const [r, g, b] = colorToRgba(c).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contrast = (a: `#${string}`, b: `#${string}`) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
};

describe("avatarColors", () => {
  test("the palette is the 12 OkLCH hues it is documented as", () => {
    // OkLCH (lightness, chroma, hue in degrees) to opaque sRGB.
    const oklch = (l: number, c: number, h: number) => {
      const a = c * Math.cos((h * Math.PI) / 180);
      const b = c * Math.sin((h * Math.PI) / 180);
      const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
      const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
      const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
      const rgb = [4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_, -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_, -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_];
      const gamma = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
      return `#${rgb.map((v) => Math.round(Math.max(0, Math.min(1, gamma(v))) * 255).toString(16).padStart(2, "0")).join("")}ff`;
    };
    const hues = Array.from({ length: AVATAR_HUES }, (_, i) => i * 30 + 15);
    const seen = { dark: new Set<string>(), light: new Set<string>() };
    for (let i = 0; i < 400; i++) {
      const d = avatarColors(`Person ${i}`, true);
      const l = avatarColors(`Person ${i}`, false);
      seen.dark.add(`${d.background} ${d.foreground}`);
      seen.light.add(`${l.background} ${l.foreground}`);
    }
    expect([...seen.dark].sort()).toEqual(hues.map((h) => `${oklch(0.42, 0.11, h)} ${oklch(0.97, 0.03, h)}`).sort());
    expect([...seen.light].sort()).toEqual(hues.map((h) => `${oklch(0.88, 0.07, h)} ${oklch(0.33, 0.09, h)}`).sort());
  });
  test("stable per name, and initials keep AA contrast on every hue, dark and light", () => {
    expect(avatarColors("Ada Lovelace")).toEqual(avatarColors(" ada lovelace "));
    const seen = new Set<string>();
    for (let i = 0; i < 200; i++) {
      for (const dark of [true, false]) {
        const { background, foreground } = avatarColors(`Person ${i}`, dark);
        expect(contrast(background, foreground)).toBeGreaterThan(4.5);
        seen.add(background);
      }
    }
    expect(seen.size).toBe(24);
  });
  test("group label", () => {
    expect(avatarGroupLabel(["Ada", "Grace", "Alan"])).toBe("Ada, Grace and Alan");
    expect(avatarGroupLabel(["Ada", "Grace", "Alan", "Linus", "Barbara"], 2)).toBe("Ada, Grace and 3 more");
    expect(avatarGroupLabel(["Ada"])).toBe("Ada");
    expect(avatarGroupLabel([undefined, undefined])).toBe("2 people");
    expect(avatarGroupLabel([])).toBe("");
  });
  test("group count", () => {
    expect(avatarGroupCount(5, 3)).toEqual({ shown: 3, more: 2 });
    expect(avatarGroupCount(2, 3)).toEqual({ shown: 2, more: 0 });
    expect(avatarGroupCount(4)).toEqual({ shown: 4, more: 0 });
  });
});

describe("badge", () => {
  test("text hides at 0 and caps at max", () => {
    expect(badgeText(0)).toBe("");
    expect(badgeText(-2)).toBe("");
    expect(badgeText(5)).toBe("5");
    expect(badgeText(99)).toBe("99");
    expect(badgeText(100)).toBe("99+");
    expect(badgeText(1000, 999)).toBe("999+");
  });
  test("label", () => {
    expect(badgeLabel(3)).toBe("3 new");
    expect(badgeLabel(120, 99, "unread")).toBe("more than 99 unread");
    expect(badgeLabel(0)).toBe("");
  });
});

describe("highlightRuns", () => {
  test("every match, case folded", () => {
    expect(highlightRuns("Hello World hello", "hello")).toEqual([
      { text: "Hello", highlighted: true },
      { text: " World ", highlighted: false },
      { text: "hello", highlighted: true },
    ]);
  });
  test("prefix only, case sensitive, empty query", () => {
    expect(highlightRuns("Hello Hello", "Hello", { prefix: true })).toEqual([
      { text: "Hello", highlighted: true },
      { text: " Hello", highlighted: false },
    ]);
    expect(highlightRuns("World Hello", "Hello", { prefix: true })).toEqual([{ text: "World Hello", highlighted: false }]);
    expect(highlightRuns("Hello", "hello", { caseSensitive: true })).toEqual([{ text: "Hello", highlighted: false }]);
    expect(highlightRuns("Hello", "")).toEqual([{ text: "Hello", highlighted: false }]);
    expect(highlightRuns("", "a")).toEqual([]);
  });
  test("runs add up to the text, with characters outside Latin", () => {
    const runs = highlightRuns("Phim hành động Hành", "hành");
    expect(runs.map((r) => r.text).join("")).toBe("Phim hành động Hành");
    expect(runs.filter((r) => r.highlighted).length).toBe(2);
  });
  test("maskText keeps spaces", () => {
    expect(maskText("9,182 USD")).toBe("••••• •••");
    expect(maskText("ab", "*")).toBe("**");
  });
});

describe("icons", () => {
  test("iconSvg wraps the body; fill and stroke options", () => {
    const svg = iconSvg(star, { fill: true, strokeWidth: 1.5 });
    expect(svg).toContain('viewBox="0 0 24 24"');
    expect(svg).toContain('fill="#fff"');
    expect(svg).toContain('stroke-width="1.5"');
    expect(svg).toContain(star.body);
    expect(iconSvg({ body: "<circle/>", viewBox: 16 })).toContain('viewBox="0 0 16 16"');
    expect(svgDataUrl("<svg/>")).toBe("data:image/svg+xml,%3Csvg%2F%3E");
  });
});
