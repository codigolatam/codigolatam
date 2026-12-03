import { describe, expect, it } from "vitest";

import { directory, media } from "./media";

describe("media directory", () => {
  it("exposes only the launched media", () => {
    expect(directory().map((item) => item.name)).toEqual(["fronteando.dev"]);
  });

  it("declares every url as an https origin", () => {
    for (const item of media) {
      expect(item.url).toMatch(/^https:\/\/[^\s/]+$/);
    }
  });
});
