import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import { site } from "../data/site";
import Home from "../pages/index.astro";

async function renderHome(): Promise<string> {
  const container = await AstroContainer.create();
  return container.renderToString(Home);
}

describe("home page", () => {
  it("states a non-empty value proposition as its only heading", async () => {
    const html = await renderHome();
    const headings = [...html.matchAll(/<h1[^>]*>([^<]*)<\/h1>/g)];
    expect(headings).toHaveLength(1);
    const text = headings[0][1].trim();
    expect(text).toContain("Medios técnicos en español");
    expect(text).not.toBe(site.name);
  });

  it("shows the holding mission on the front page", async () => {
    const html = await renderHome();
    expect(html).toContain(site.mission);
  });
});
