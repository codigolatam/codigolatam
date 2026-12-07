import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import LatestArticles from "./LatestArticles.astro";

describe("latest articles", () => {
  it("shows an explicit empty state while no feed is aggregated", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(LatestArticles);
    expect(html).toContain("Últimos artículos");
    expect(html).toContain("Todavía no hay artículos");
  });
});
