import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import NotFound from "../pages/404.astro";

describe("not found page", () => {
  it("links the about page from its header", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(NotFound);
    expect(html).toMatch(
      /<header[\s\S]*?<nav[\s\S]*?href="\/acerca"[\s\S]*?<\/nav>[\s\S]*?<\/header>/,
    );
  });
});
