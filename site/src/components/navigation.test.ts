import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");

describe("media routing", () => {
  it("keeps the media out of the header", () => {
    expect(read("./SiteHeader.astro")).not.toMatch(/data\/media/);
  });

  it("imports only directory() from the media module in the footer", () => {
    const source = read("./SiteFooter.astro");
    expect(source).toContain('import { directory } from "../data/media"');
    expect(source).not.toMatch(/import \{[^}]*\bmedia\b[^}]*\}/);
    expect(source).not.toMatch(/import \* as \w+ from "\.\.\/data\/media"/);
  });
});
