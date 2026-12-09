import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import { media } from "../data/media";
import { site } from "../data/site";
import SiteFooter from "./SiteFooter.astro";
import SiteHeader from "./SiteHeader.astro";

async function renderChrome(): Promise<string> {
  const container = await AstroContainer.create();
  const header = await container.renderToString(SiteHeader);
  const footer = await container.renderToString(SiteFooter);
  return header + footer;
}

describe("site chrome", () => {
  it("offers the theme toggle in the header, on every page", async () => {
    const container = await AstroContainer.create();
    const header = await container.renderToString(SiteHeader);
    expect(header).toMatch(/<button[^>]*>/);
    expect(header).toContain('id="theme-toggle"');
    expect(header).toContain('type="button"');
  });

  it("does not repeat the mission in the footer", async () => {
    const container = await AstroContainer.create();
    const footer = await container.renderToString(SiteFooter);
    expect(footer).not.toContain(site.mission);
  });

  it("links every launched medium and no unlaunched one", async () => {
    const html = await renderChrome();
    for (const item of media) {
      if (item.launched) {
        expect(html).toContain(item.url);
      } else {
        expect(html).not.toContain(item.url);
      }
    }
  });
});

describe("site navigation", () => {
  it("renders the link to the about page in the shared header", async () => {
    const container = await AstroContainer.create();
    const header = await container.renderToString(SiteHeader);
    expect(header).toMatch(
      /<nav[^>]*aria-label="[^"]+"[^>]*>[\s\S]*?href="\/acerca"[\s\S]*?<\/nav>/,
    );
  });
});
