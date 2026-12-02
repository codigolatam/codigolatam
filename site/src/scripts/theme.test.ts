import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";

import { THEME_KEY, nextTheme, resolveTheme, saveTheme } from "./theme";

describe("resolveTheme", () => {
  it("follows the stored choice over the system preference", () => {
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });

  it("follows the system preference when nothing is stored", () => {
    expect(resolveTheme(null, true)).toBe("dark");
    expect(resolveTheme(null, false)).toBe("light");
  });

  it("ignores invalid stored values", () => {
    expect(resolveTheme("blue", true)).toBe("dark");
  });
});

describe("nextTheme", () => {
  it("alternates between the two themes", () => {
    expect(nextTheme("light")).toBe("dark");
    expect(nextTheme("dark")).toBe("light");
  });
});

describe("saveTheme", () => {
  it("persists the choice and applies it to the root element", () => {
    const setItem = vi.fn();
    const root = { dataset: {} as DOMStringMap };
    saveTheme("dark", { setItem }, root);
    expect(setItem).toHaveBeenCalledWith(THEME_KEY, "dark");
    expect(root.dataset.theme).toBe("dark");
  });
});

describe("layout bootstrap", () => {
  it("receives the storage key from the theme module", () => {
    const layout = readFileSync(
      new URL("../layouts/Base.astro", import.meta.url),
      "utf8",
    );
    expect(layout).toContain('import { THEME_KEY } from "../scripts/theme"');
    expect(layout).toContain("define:vars={{ themeKey: THEME_KEY }}");
    expect(layout).toContain("getItem(themeKey)");
  });
});
