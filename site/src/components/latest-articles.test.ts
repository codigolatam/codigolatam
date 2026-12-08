import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import LatestArticles from "./LatestArticles.astro";

describe("latest articles", () => {
  it("shows an explicit empty state while no feed is aggregated", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(LatestArticles);
    expect(html).toContain("Últimos artículos");
    expect(html).toContain("aparecerán aquí próximamente");
  });

  it("lists the articles with their links once they are provided", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(LatestArticles, {
      props: {
        items: [{ title: "Un artículo", url: "https://uno.dev/articulo" }],
      },
    });
    expect(html).toContain('href="https://uno.dev/articulo"');
    expect(html).toContain("Un artículo");
    expect(html).not.toContain("aparecerán aquí próximamente");
  });
});
