import { describe, expect, it } from "vitest";

import { directorio, medios } from "./medios";

describe("media directory", () => {
  it("lists the portfolio in the order of the brief", () => {
    expect(medios.map((medio) => medio.name)).toEqual([
      "fronteando.dev",
      "porconsola.dev",
      "laescalera.dev",
    ]);
  });

  it("exposes only the launched media", () => {
    expect(directorio().map((medio) => medio.name)).toEqual(["fronteando.dev"]);
    expect(directorio().every((medio) => medio.launched)).toBe(true);
  });

  it("declares every url as an https origin without path or spaces", () => {
    for (const medio of medios) {
      expect(medio.url).toMatch(/^https:\/\/[^\s/]+$/);
    }
  });
});
