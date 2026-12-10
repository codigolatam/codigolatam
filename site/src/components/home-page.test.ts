import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { site } from "../data/site";
import About from "../pages/acerca.astro";
import Home from "../pages/index.astro";

// The page reads feeds at build time: the tests answer them locally, never
// over the network.
const FEED_XML = `<rss version="2.0"><channel><title>Fronteando</title><item><title>Sample article</title><link>https://www.fronteando.dev/articulos/prueba/</link><pubDate>Thu, 19 Nov 2026 23:37:30 GMT</pubDate></item></channel></rss>`;

beforeEach(() => {
  vi.stubGlobal("fetch", async () => new Response(FEED_XML, { status: 200 }));
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

async function renderHome(): Promise<string> {
  const container = await AstroContainer.create();
  return container.renderToString(Home);
}

function mainContent(html: string): string {
  const match = html.match(/<main[\s\S]*?<\/main>/);
  return match ? match[0] : "";
}

describe("home page", () => {
  it("has exactly one top-level heading", async () => {
    const html = await renderHome();
    const headings = [...html.matchAll(/<h1[^>]*>([^<]*)<\/h1>/g)];
    expect(headings).toHaveLength(1);
    expect(headings[0][1].trim().length).toBeGreaterThan(0);
    expect(headings[0][1].trim()).not.toBe(site.name);
  });

  it("shows the mission inside the page content", async () => {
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

  it("lists the latest article of each launched medium", async () => {
    const html = await renderHome();
    expect(mainContent(html)).toContain("Sample article");
    expect(mainContent(html)).toContain(
      'href="https://www.fronteando.dev/articulos/prueba/"',
    );
  });

  it("gives the page its own title and description, distinct from the about page", async () => {
    const container = await AstroContainer.create();
    const home = await container.renderToString(Home);
    const about = await container.renderToString(About);
    const head = (html: string) => ({
      title: html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "",
      description:
        html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "",
    });
    const homeHead = head(home);
    const aboutHead = head(about);
    expect(homeHead.title.length).toBeGreaterThan(0);
    expect(homeHead.title).not.toBe(aboutHead.title);
    expect(homeHead.title).not.toBe(site.name);
    expect(homeHead.description.length).toBeGreaterThan(0);
    expect(homeHead.description).not.toBe(aboutHead.description);
    expect(homeHead.description).not.toBe(site.description);
    expect(homeHead.description.length).toBeLessThanOrEqual(160);
  });

  it("states the mission once on the home page", async () => {
    const html = await renderHome();
    expect(html.split(site.mission).length - 1).toBe(1);
  });

  it("links the about page from its header", async () => {
    const html = await renderHome();
    expect(html).toMatch(
      /<header[\s\S]*?<nav[\s\S]*?href="\/acerca"[\s\S]*?<\/nav>[\s\S]*?<\/header>/,
    );
  });

  it("still renders the page when a feed cannot be read", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.stubGlobal("fetch", async () => new Response("", { status: 503 }));
    const html = await renderHome();
    expect(mainContent(html)).toContain('id="latest-articles"');
    const latest =
      html.match(/<section[^>]*class="latest"[\s\S]*?<\/section>/)?.[0] ?? "";
    expect(latest).toMatch(/<p[^>]*class="empty"[^>]*>\s*\S[^<]*<\/p>/);
  });
});
