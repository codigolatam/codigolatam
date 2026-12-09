import { describe, expect, it } from "vitest";

import { site } from "./site";

describe("site data", () => {
  it("exposes non-empty name, canonical url and description", () => {
    expect(site.name).toBeTruthy();
    expect(site.url).toBeTruthy();
    expect(site.description).toBeTruthy();
  });

  it("declares the canonical host as the site url", () => {
    expect(site.url).toBe("https://www.codigolatam.media");
  });

  it("keeps the description within metadata limits", () => {
    expect(site.description.length).toBeLessThanOrEqual(160);
  });
});
