import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import { media } from "../data/media";
import SiteFooter from "./SiteFooter.astro";
import SiteHeader from "./SiteHeader.astro";

async function renderChrome(): Promise<string> {
  const container = await AstroContainer.create();
  const header = await container.renderToString(SiteHeader);
  const footer = await container.renderToString(SiteFooter);
  return header + footer;
}

describe("site chrome", () => {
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
