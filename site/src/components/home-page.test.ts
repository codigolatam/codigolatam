import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import { site } from "../data/site";
import Home from "../pages/index.astro";

describe("home page", () => {
  it("states the value proposition as its only heading", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Home);
    const headings = html.match(/<h1[^>]*>[^<]*<\/h1>/g) ?? [];
    expect(headings).toHaveLength(1);
    expect(headings[0]).not.toContain(site.name);
  });
});
