import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import type { MediaArticles } from "../data/articles";
import LatestArticles from "./LatestArticles.astro";

const firstMedium: MediaArticles = {
  name: "uno.dev",
  url: "https://uno.dev",
  articles: [
    {
      title: "Un artículo",
      url: "https://uno.dev/articulo",
      date: new Date("2026-11-19T23:37:30.000Z"),
    },
  ],
};

describe("latest articles", () => {
  it("shows an explicit empty state while no feed is aggregated", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(LatestArticles);
    expect(html).toContain("Últimos artículos");
    expect(html).toContain("aparecerán aquí próximamente");
  });

  it("shows each medium with its articles, their links and dates", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(LatestArticles, {
      props: { blocks: [firstMedium] },
    });
    expect(html).toMatch(
      /<h3[^>]*>\s*<a href="https:\/\/uno\.dev"[^>]*>uno\.dev<\/a>\s*<\/h3>/,
    );
    expect(html).toContain('href="https://uno.dev/articulo"');
    expect(html).toContain("Un artículo");
    expect(html).toContain('datetime="2026-11-19T23:37:30.000Z"');
    expect(html).toContain("19 de noviembre de 2026");
    expect(html).not.toContain("aparecerán aquí próximamente");
  });

  it("omits a medium block without articles", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(LatestArticles, {
      props: {
        blocks: [
          { name: "vacio.dev", url: "https://vacio.dev", articles: [] },
          firstMedium,
        ],
      },
    });
    expect(html).not.toContain("vacio.dev");
    expect(html).toContain("uno.dev");
  });

  it("returns to the empty state when no block has articles", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(LatestArticles, {
      props: {
        blocks: [{ name: "vacio.dev", url: "https://vacio.dev", articles: [] }],
      },
    });
    expect(html).not.toContain("vacio.dev");
    expect(html).toContain("aparecerán aquí próximamente");
  });

  it("keeps the media in the order they are given", async () => {
    const container = await AstroContainer.create();
    const secondMedium: MediaArticles = {
      ...firstMedium,
      name: "dos.dev",
      url: "https://dos.dev",
    };
    const html = await container.renderToString(LatestArticles, {
      props: { blocks: [firstMedium, secondMedium] },
    });
    expect(html.indexOf("uno.dev")).toBeLessThan(html.indexOf("dos.dev"));
  });
});
