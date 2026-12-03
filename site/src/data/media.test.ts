import { describe, expect, it } from "vitest";

import { directory, media } from "./media";

describe("media directory", () => {
  it("lists the portfolio in the order of the brief", () => {
    expect(media.map((item) => item.name)).toEqual([
      "fronteando.dev",
      "porconsola.dev",
      "laescalera.dev",
    ]);
  });

  it("exposes only the launched media", () => {
    expect(directory().map((item) => item.name)).toEqual(["fronteando.dev"]);
    expect(directory().every((item) => item.launched)).toBe(true);
  });

  it("declares every url as an https origin without path or spaces", () => {
    for (const item of media) {
      expect(item.url).toMatch(/^https:\/\/[^\s/]+$/);
    }
  });
});
