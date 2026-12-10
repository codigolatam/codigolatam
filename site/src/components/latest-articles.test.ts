import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import type { MediaArticles } from "../data/articles";
import LatestArticles from "./LatestArticles.astro";

const firstMedium: MediaArticles = {
  name: "uno.dev",
  url: "https://uno.dev",
  articles: [
    {
      title: "An article",
      url: "https://uno.dev/articulo",
      date: new Date("2026-11-19T02:00:00.000Z"),
    },
  ],
};

describe("latest articles", () => {
  it("shows the empty state, with no medium block, while no feed is aggregated", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(LatestArticles);
    expect(html).toContain('id="latest-articles"');
    expect(html).toMatch(/<p[^>]*class="empty"[^>]*>\s*\S[^<]*<\/p>/);
    expect(html).not.toContain('class="medium"');
  });

  it("shows each medium with its articles, their links and dates", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(LatestArticles, {
      props: { blocks: [firstMedium] },
    });
    expect(html).toMatch(
      /<h3[^>]*>\s*<a [^>]*href="https:\/\/uno\.dev"[^>]*>uno\.dev<\/a>\s*<\/h3>/,
    );
    expect(html).toContain('href="https://uno.dev/articulo"');
    expect(html).toContain(firstMedium.articles[0].title);
    expect(html).toContain(
      `datetime="${firstMedium.articles[0].date.toISOString()}"`,
    );
    expect(html).toContain('class="medium"');
    expect(html).not.toContain('class="empty"');
    expect(html).toMatch(
      /<time[^>]*datetime="[^"]+"[^>]*>[^<]*\b19\b[^<]*<\/time>/,
    );
  });

  it("marks the medium name with its own class, apart from article links", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(LatestArticles, {
      props: { blocks: [firstMedium] },
    });
    const mediumLink = html.match(
      /<a[^>]*href="https:\/\/uno\.dev"[^>]*>/,
    )?.[0];
    const articleLink = html.match(
      /<a[^>]*href="https:\/\/uno\.dev\/articulo"[^>]*>/,
    )?.[0];
    expect(mediumLink).toMatch(/class="[^"]*\bmedium-name\b/);
    expect(articleLink).toBeDefined();
    expect(articleLink).not.toMatch(/medium-name/);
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
    expect(html).toMatch(/<p[^>]*class="empty"[^>]*>\s*\S[^<]*<\/p>/);
    expect(html).not.toContain('class="medium"');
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
