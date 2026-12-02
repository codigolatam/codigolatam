import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");
const tokens = read("./tokens.css");
const design = read("../../../DESIGN.md");
const stylesheets = ["./tokens.css", "./fonts.css", "./global.css"].map(read);

function block(css: string, selector: string): Record<string, string> {
  const match = css.match(
    new RegExp(
      `${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{([^}]*)\\}`,
    ),
  );
  if (!match) throw new Error(`block not found: ${selector}`);
  return Object.fromEntries(
    [...match[1].matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [
      name,
      value.trim().toLowerCase(),
    ]),
  );
}

const light = block(tokens, ":root");
const darkMedia = block(tokens, ':root:not([data-theme="light"])');
const darkAttr = block(tokens, ':root[data-theme="dark"]');

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe("dark theme", () => {
  it("declares the same values in the automatic and the explicit blocks", () => {
    expect(darkMedia).toEqual(darkAttr);
  });
});

describe("DESIGN.md color contract", () => {
  const colorLines = [
    ...design.matchAll(
      /^- `--color-([\w-]+)` `(#[0-9a-f]{6})` \/ `(#[0-9a-f]{6})`/gim,
    ),
  ];

  it("declares every color token of the stylesheet, once", () => {
    expect(colorLines.map(([, name]) => name).sort()).toEqual(
      Object.keys(light)
        .filter((name) => name.startsWith("color-"))
        .map((name) => name.replace(/^color-/, ""))
        .sort(),
    );
  });

  it.each(colorLines.map((m) => [m[1], m[2], m[3]]))(
    "matches the tokens for --color-%s",
    (name, lightValue, darkValue) => {
      expect(light[`color-${name}`]).toBe(lightValue.toLowerCase());
      expect(darkAttr[`color-${name}`]).toBe(darkValue.toLowerCase());
    },
  );
});

describe("contrast", () => {
  const themes = { light, dark: darkAttr } as const;
  const text: [string, string, number][] = [
    ["text", "background", 4.5],
    ["text", "surface", 4.5],
    ["text-muted", "background", 4.5],
    ["text-muted", "surface", 4.5],
    ["accent", "background", 4.5],
    ["accent", "surface", 4.5],
    ["on-accent", "accent", 4.5],
    ["danger", "background", 4.5],
    ["danger", "surface", 4.5],
    ["focus", "surface", 3],
    ["accent-graphic", "surface", 3],
    ["focus", "background", 3],
    ["accent-graphic", "background", 3],
  ];

  it.each(Object.entries(themes))("meets AA in the %s theme", (_, t) => {
    for (const [fg, bg, min] of text) {
      const ratio = contrast(t[`color-${fg}`], t[`color-${bg}`]);
      expect(ratio, `${fg} on ${bg}`).toBeGreaterThanOrEqual(min);
    }
  });
});

describe("no literal values outside tokens", () => {
  const literal =
    /#[0-9a-f]{3,8}(?![\w-])|(?<![\w.])(?!0+(?:\.0+)?(?:px|rem|em|ch|vw|vh|ms|s|%)?(?![\w.]))-?\d*\.?\d+(?:px|rem|em|ch|ex|vw|vh|vmin|vmax|ms|s|%)(?![\w-])|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color-mix)\(|(?:font-weight|line-height|z-index|opacity|flex(?:-grow)?|order):\s*(?!0\s*[;}])\d|:\s*(?!0\s*[;}])\d+(?:\.\d+)?\s*(?:;|\})/i;

  it.each([
    ["global.css", read("./global.css")],
    ["index.astro", read("../pages/index.astro")],
    ["Base.astro", read("../layouts/Base.astro")],
    ["404.astro", read("../pages/404.astro")],
  ])("uses tokens only in %s", (_, source) => {
    expect(source.match(literal)?.[0] ?? null).toBeNull();
  });
});

describe("delivery", () => {
  it("references no external URL from the stylesheets", () => {
    for (const css of stylesheets) expect(css).not.toMatch(/https?:\/\//);
  });
});
