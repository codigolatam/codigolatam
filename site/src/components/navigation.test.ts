import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");

describe.each(["./SiteHeader.astro", "./SiteFooter.astro"])("%s", (file) => {
  const source = read(file);

  it("imports only directory() from the media module", () => {
    expect(source).toContain('import { directory } from "../data/media"');
    expect(source).not.toMatch(/import \{[^}]*\bmedia\b[^}]*\}/);
    expect(source).not.toMatch(/import \* as \w+ from "\.\.\/data\/media"/);
  });
});
