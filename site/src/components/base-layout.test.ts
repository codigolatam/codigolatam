import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import { FEED_PATH } from "../data/feed";
import { absoluteUrl } from "../data/seo";
import { site } from "../data/site";
import Base from "../layouts/Base.astro";

async function render(props: { title?: string; description?: string } = {}) {
  const container = await AstroContainer.create();
  return container.renderToString(Base, {
    props,
    slots: { default: "<p>content</p>" },
  });
}

describe("base layout metadata", () => {
  it("uses the site description when the page gives none", async () => {
    const html = await render({ title: "Sample" });
    expect(html).toContain(
      `<meta name="description" content="${site.description}">`,
    );
  });

  it("uses the page description when one is given", async () => {
    const html = await render({
      title: "Sample",
      description: "Own description",
    });
    expect(html).toContain(
      '<meta name="description" content="Own description">',
    );
    expect(html).not.toContain(site.description);
  });

  it("puts the page title and the site name in the document title", async () => {
    const html = await render({ title: "Sample" });
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
    expect(title).toContain("Sample");
    expect(title).toContain(site.name);
  });

  it("declares the group as author on every page", async () => {
    const html = await render();
    expect(html).toContain(`<meta name="author" content="${site.name}">`);
  });
});

describe("base layout discovery metadata", () => {
  async function renderAt(
    path: string,
    props: {
      title?: string;
      canonical?: string | false;
      structuredData?: readonly object[];
    } = {},
  ) {
    const container = await AstroContainer.create();
    return container.renderToString(Base, {
      props,
      request: new Request(absoluteUrl(path)),
      slots: { default: "<p>content</p>" },
    });
  }

  it("declares the canonical URL of the page", async () => {
    const html = await renderAt("/acerca/", { title: "Sample" });
    expect(html).toContain(`<link rel="canonical" href="${site.url}/acerca/">`);
  });

  it("emits the Open Graph tags of the page", async () => {
    const html = await renderAt("/acerca/", { title: "Sample" });
    expect(html).toContain('<meta property="og:type" content="website">');
    expect(html).toContain('property="og:locale"');
    expect(html).toMatch(
      /<meta property="og:title" content="[^"]*Sample[^"]*">/,
    );
    expect(html).toContain(site.name);
    expect(html).toContain(
      `<meta property="og:url" content="${site.url}/acerca/">`,
    );
    expect(html).toContain(
      `<meta property="og:site_name" content="${site.name}">`,
    );
  });

  it("declares the canonical URL of the home page", async () => {
    const html = await renderAt("/");
    expect(html).toContain(`<link rel="canonical" href="${site.url}/">`);
  });

  it("emits the Open Graph description of the page", async () => {
    const html = await renderAt("/acerca/", { title: "Sample" });
    expect(html).toContain(
      `<meta property="og:description" content="${site.description}">`,
    );
  });

  it("emits the Open Graph URL of the home page", async () => {
    const html = await renderAt("/");
    expect(html).toContain(`<meta property="og:url" content="${site.url}/">`);
  });

  it("omits the canonical URL when the page asks for none", async () => {
    const html = await renderAt("/no-existe/", {
      title: "404",
      canonical: false,
    });
    expect(html).not.toContain('rel="canonical"');
    expect(html).not.toContain('property="og:url"');
  });

  it("emits each structured data block as JSON-LD", async () => {
    const html = await renderAt("/", {
      structuredData: [{ "@type": "WebSite" }],
    });
    expect(html).toContain(
      '<script type="application/ld+json">{"@type":"WebSite"}</script>',
    );
  });

  it("emits no JSON-LD when the page gives none", async () => {
    const html = await renderAt("/");
    expect(html).not.toContain("application/ld+json");
  });

  it("advertises the feed to feed readers with an alternate link", async () => {
    const html = await renderAt("/");
    const links = html.match(/<link\b[^>]*>/g) ?? [];
    const feedLinks = links.filter((tag) => /rel="alternate"/.test(tag));
    expect(feedLinks).toHaveLength(1);
    expect(feedLinks[0]).toContain('type="application/rss+xml"');
    expect(feedLinks[0]).toContain(`href="${absoluteUrl(FEED_PATH)}"`);
  });
});
