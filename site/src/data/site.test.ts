import { describe, expect, it } from "vitest";

import { site } from "./site";

describe("site data", () => {
  it("keeps the description within metadata limits", () => {
    expect(site.description.length).toBeLessThanOrEqual(160);
  });
});
