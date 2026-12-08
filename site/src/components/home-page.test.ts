import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import { site } from "../data/site";
import Home from "../pages/index.astro";

async function renderHome(): Promise<string> {
  const container = await AstroContainer.create();
  return container.renderToString(Home);
}

function mainContent(html: string): string {
  const match = html.match(/<main[\s\S]*?<\/main>/);
  return match ? match[0] : "";
}

describe("home page", () => {
  it("states the value proposition as its only top-level heading", async () => {
    const html = await renderHome();
    const headings = [...html.matchAll(/<h1[^>]*>([^<]*)<\/h1>/g)];
    expect(headings).toHaveLength(1);
    const text = headings[0][1].trim();
    expect(text).toContain("Medios técnicos en español");
    expect(text).not.toBe(site.name);
  });

  it("shows the holding mission inside the page content", async () => {
    const html = await renderHome();
    expect(mainContent(html)).toContain(site.mission);
  });

  it("composes portfolio, newsletter and articles in that order", async () => {
    const html = await renderHome();
    const main = mainContent(html);
    const title = main.indexOf("<h1");
    const portfolio = main.indexOf('id="portfolio"');
    expect(title).toBeGreaterThanOrEqual(0);
    expect(portfolio).toBeGreaterThan(title);
    const newsletter = main.indexOf('id="newsletter"');
    const articles = main.indexOf('id="latest-articles"');
    expect(portfolio).toBeGreaterThanOrEqual(0);
    expect(newsletter).toBeGreaterThan(portfolio);
    expect(articles).toBeGreaterThan(newsletter);
  });
});
