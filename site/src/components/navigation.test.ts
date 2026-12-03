import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");

describe.each(["./SiteHeader.astro", "./SiteFooter.astro"])("%s", (file) => {
  const source = read(file);

  it("renders only the launched media through directory()", () => {
    expect(source).toContain('import { directory } from "../data/media"');
    expect(source).not.toMatch(/import \{[^}]*\bmedia\b[^}]*\}/);
  });
});
