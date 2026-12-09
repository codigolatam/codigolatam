import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { absoluteUrl } from "../data/seo";
import { site } from "../data/site";
import About from "../pages/acerca.astro";
import Home from "../pages/index.astro";
import NotFound from "../pages/404.astro";

// The home page reads feeds at build time: the tests answer them locally.
const FEED_XML = `<rss version="2.0"><channel><title>Fronteando</title><item><title>Artículo de prueba</title><link>https://www.fronteando.dev/articulos/prueba/</link><pubDate>Thu, 19 Nov 2026 23:37:30 GMT</pubDate></item></channel></rss>`;

beforeEach(() => {
  vi.stubGlobal("fetch", async () => new Response(FEED_XML, { status: 200 }));
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

// Extracts the JSON-LD blocks of a rendered page.
function jsonLd(html: string): Record<string, unknown>[] {
  return [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    ),
  ].map((match) => JSON.parse(match[1]));
}

async function render(page: unknown, path: string): Promise<string> {
  const container = await AstroContainer.create();
  return container.renderToString(page as never, {
    request: new Request(absoluteUrl(path)),
  });
}

describe("structured data", () => {
  it("declares the holding and the website on the home page", async () => {
    const blocks = jsonLd(await render(Home, "/"));
    const types = blocks.map((block) => block["@type"]);
    expect(types).toContain("Organization");
    expect(types).toContain("WebSite");
    const organization = blocks.find(
      (block) => block["@type"] === "Organization",
    );
    expect(organization?.name).toBe(site.name);
  });

  it("declares a two-level breadcrumb on the about page", async () => {
    const blocks = jsonLd(await render(About, "/acerca/"));
    const breadcrumb = blocks.find(
      (block) => block["@type"] === "BreadcrumbList",
    );
    expect(breadcrumb?.itemListElement).toHaveLength(2);
  });

  it("declares no structured data on the 404 page", async () => {
    const blocks = jsonLd(await render(NotFound, "/no-existe/"));
    expect(blocks).toHaveLength(0);
  });
});
