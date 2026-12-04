import { readFileSync } from "node:fs";
import { parse } from "jsonc-parser";
import { describe, expect, it } from "vitest";

import { site } from "./src/data/site";

const config = parse(
  readFileSync(new URL("./wrangler.jsonc", import.meta.url), "utf8"),
);

describe("wrangler deployment", () => {
  it("serves the build output with the 404 page as fallback", () => {
    expect(config.assets.directory).toBe("./dist");
    expect(config.assets.not_found_handling).toBe("404-page");
  });

  it("routes the canonical domain to the worker", () => {
    expect(
      config.routes.map((route: { pattern: string }) => route.pattern),
    ).toContain(new URL(site.url).host);
  });
});
