import { XMLParser } from "fast-xml-parser";
import { SyntaxValidator } from "fast-xml-validator";
import { afterEach, describe, expect, it, vi } from "vitest";

import { GET } from "../pages/rss.xml";
import { ARTICLES_PER_MEDIUM, type MediaArticles } from "./articles";
import { buildFeed } from "./feed";
import { media } from "./media";

const parser = new XMLParser({
  ignoreAttributes: false,
  isArray: (name) => name === "item",
  parseTagValue: false,
});

interface ParsedItem {
  title: string;
  link: string;
  pubDate: string;
  [field: string]: unknown;
}

function parseItems(xml: string): ParsedItem[] {
  const channel = parser.parse(xml).rss.channel;
  return channel.item ?? [];
}

function article(title: string, url: string, date: string) {
  return { title, url, date: new Date(date) };
}

const blocks: MediaArticles[] = [
  {
    name: "uno.dev",
    url: "https://uno.dev",
    articles: [
      article("Primero", "https://uno.dev/primero", "2026-11-18T10:00:00Z"),
      article("Tercero", "https://uno.dev/tercero", "2026-11-10T10:00:00Z"),
    ],
  },
  {
    name: "dos.dev",
    url: "https://dos.dev",
    articles: [
      article("Segundo", "https://dos.dev/segundo", "2026-11-14T10:00:00Z"),
    ],
  },
];

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("feed document", () => {
  it("is well-formed XML with an RSS 2.0 channel", () => {
    const xml = buildFeed(blocks);
    expect(SyntaxValidator.validate(xml)).toBe(true);
    const parsed = parser.parse(xml);
    expect(parsed.rss["@_version"]).toBe("2.0");
    expect(parsed.rss.channel.title).toBeTruthy();
    expect(parsed.rss.channel.link).toBeTruthy();
    expect(parsed.rss.channel.description).toBeTruthy();
  });

  it("emits one item per article, across all media", () => {
    const items = parseItems(buildFeed(blocks));
    expect(items).toHaveLength(3);
    expect(items.map((item) => item.link)).toEqual([
      "https://uno.dev/primero",
      "https://dos.dev/segundo",
      "https://uno.dev/tercero",
    ]);
  });

  it("gives each item a title, a link and a publication date", () => {
    for (const item of parseItems(buildFeed(blocks))) {
      expect(item.title).toBeTruthy();
      expect(item.link).toMatch(/^https:\/\//);
      expect(Date.parse(item.pubDate)).not.toBeNaN();
    }
  });

  it("carries no article body, only the three fields", () => {
    for (const item of parseItems(buildFeed(blocks))) {
      expect(Object.keys(item).sort()).toEqual(["link", "pubDate", "title"]);
    }
  });

  it("keeps the XML valid when a title holds markup characters", () => {
    const xml = buildFeed([
      {
        name: "uno.dev",
        url: "https://uno.dev",
        articles: [
          article(
            "Ideas & <etiquetas>",
            "https://uno.dev/a?x=1&y=2",
            "2026-11-18T10:00:00Z",
          ),
        ],
      },
    ]);
    expect(SyntaxValidator.validate(xml)).toBe(true);
    const [item] = parseItems(xml);
    expect(item.title).toBe("Ideas & <etiquetas>");
    expect(item.link).toBe("https://uno.dev/a?x=1&y=2");
  });

  it("emits an empty channel when no medium has articles", () => {
    const xml = buildFeed([]);
    expect(SyntaxValidator.validate(xml)).toBe(true);
    expect(parseItems(xml)).toEqual([]);
  });
});

describe("feed endpoint", () => {
  it("serves the feed as an RSS document with one item per fetched article", async () => {
    const launched = media.filter((item) => item.launched && item.feed);
    expect(launched.length).toBeGreaterThan(0);

    const entries = 5;
    const rssItems = Array.from(
      { length: entries },
      (_, index) =>
        `<item><title>Entrada ${index}</title><link>https://fronteando.dev/e/${index}</link><pubDate>Wed, 18 Nov 2026 1${index}:00:00 GMT</pubDate></item>`,
    ).join("");
    vi.stubGlobal(
      "fetch",
      async () =>
        new Response(
          `<rss version="2.0"><channel><title>Fuente</title>${rssItems}</channel></rss>`,
        ),
    );

    const response = await GET({} as never);
    expect(response.headers.get("Content-Type")).toContain(
      "application/rss+xml",
    );
    const xml = await response.text();
    expect(SyntaxValidator.validate(xml)).toBe(true);
    expect(parseItems(xml)).toHaveLength(
      Math.min(entries, ARTICLES_PER_MEDIUM) * launched.length,
    );
  });
});
