import { afterEach, describe, expect, it, vi } from "vitest";

import {
  ARTICLES_PER_MEDIUM,
  FEED_TIMEOUT_MS,
  fetchMediaArticles,
  MAX_FEED_BYTES,
  type Fetcher,
} from "./articles";
import { directory, type Media } from "./media";

function medium(name: string, feed?: string): Media {
  return {
    name,
    url: `https://${name}`,
    feed,
    focus: "Foco",
    audience: "Público",
    launched: true,
  };
}

function rss(...links: string[]): string {
  const items = links
    .map(
      (link, index) =>
        `<item><title>Artículo ${index + 1}</title><link>${link}</link><pubDate>${new Date(
          Date.UTC(2026, 10, 20 - index),
        ).toUTCString()}</pubDate></item>`,
    )
    .join("");
  return `<rss version="2.0"><channel><title>Canal</title>${items}</channel></rss>`;
}

function fetcherFrom(
  responses: Record<string, () => Response | Promise<Response>>,
): Fetcher {
  return async (url) => {
    const respond = responses[url];
    if (respond === undefined) {
      throw new Error(`unexpected request to ${url}`);
    }
    return respond();
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("latest articles per medium", () => {
  it("returns the three most recent articles, newest first", async () => {
    const fetcher = fetcherFrom({
      "https://uno.dev/rss.xml": () =>
        new Response(
          rss(
            "https://uno.dev/a",
            "https://uno.dev/b",
            "https://uno.dev/c",
            "https://uno.dev/d",
          ),
        ),
    });
    const [block] = await fetchMediaArticles(
      [medium("uno.dev", "https://uno.dev/rss.xml")],
      fetcher,
    );
    expect(block.articles.map((article) => article.url)).toEqual([
      "https://uno.dev/a",
      "https://uno.dev/b",
      "https://uno.dev/c",
    ]);
  });

  it("sorts by date when the feed lists its items out of order", async () => {
    const xml = `<rss version="2.0"><channel>
      <item><title>Viejo</title><link>https://uno.dev/viejo</link><pubDate>Mon, 16 Nov 2026 10:00:00 GMT</pubDate></item>
      <item><title>Nuevo</title><link>https://uno.dev/nuevo</link><pubDate>Wed, 18 Nov 2026 10:00:00 GMT</pubDate></item>
      <item><title>Antiguo</title><link>https://uno.dev/antiguo</link><pubDate>Sun, 15 Nov 2026 10:00:00 GMT</pubDate></item>
      <item><title>Medio</title><link>https://uno.dev/medio</link><pubDate>Tue, 17 Nov 2026 10:00:00 GMT</pubDate></item>
    </channel></rss>`;
    const [block] = await fetchMediaArticles(
      [medium("uno.dev", "https://uno.dev/rss.xml")],
      async () => new Response(xml),
    );
    expect(block.articles.map((article) => article.title)).toEqual([
      "Nuevo",
      "Medio",
      "Viejo",
    ]);
  });

  it("keeps three articles per medium", async () => {
    const xml = rss(
      "https://uno.dev/a",
      "https://uno.dev/b",
      "https://uno.dev/c",
      "https://uno.dev/d",
    );
    const [block] = await fetchMediaArticles(
      [medium("uno.dev", "https://uno.dev/rss.xml")],
      async () => new Response(xml),
    );
    expect(block.articles).toHaveLength(ARTICLES_PER_MEDIUM);
    expect(ARTICLES_PER_MEDIUM).toBe(3);
  });

  it("sets the documented timeout on each feed request", async () => {
    const timeout = vi.spyOn(AbortSignal, "timeout");
    await fetchMediaArticles(
      [medium("uno.dev", "https://uno.dev/rss.xml")],
      async () => new Response(rss()),
    );
    expect(timeout).toHaveBeenCalledWith(FEED_TIMEOUT_MS);
    expect(FEED_TIMEOUT_MS).toBe(5000);
  });

  it("decodes a document with a UTF-8 byte order mark as UTF-8", async () => {
    const xml =
      '﻿<?xml version="1.0" encoding="UTF-16"?><rss version="2.0"><channel><item><title>Niño</title><link>https://uno.dev/bom</link><pubDate>Wed, 18 Nov 2026 10:00:00 GMT</pubDate></item></channel></rss>';
    const bytes = new TextEncoder().encode(xml);
    const [block] = await fetchMediaArticles(
      [medium("uno.dev", "https://uno.dev/rss.xml")],
      async () => new Response(bytes),
    );
    expect(block.articles.map((article) => article.title)).toEqual(["Niño"]);
  });

  it("decodes the feed with the encoding its XML declaration names", async () => {
    const xml =
      '<?xml version="1.0" encoding="ISO-8859-1"?><rss version="2.0"><channel><item><title>Niño y café</title><link>https://uno.dev/latin</link><pubDate>Wed, 18 Nov 2026 10:00:00 GMT</pubDate></item></channel></rss>';
    const bytes = Uint8Array.from(xml, (char) => char.charCodeAt(0));
    const [block] = await fetchMediaArticles(
      [medium("uno.dev", "https://uno.dev/rss.xml")],
      async () => new Response(bytes),
    );
    expect(block.articles.map((article) => article.title)).toEqual([
      "Niño y café",
    ]);
  });

  it("empties the block of a feed with an unknown encoding", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const xml =
      '<?xml version="1.0" encoding="x-no-existe"?><rss version="2.0"><channel></channel></rss>';
    const [block] = await fetchMediaArticles(
      [medium("raro.dev", "https://raro.dev/rss.xml")],
      async () => new Response(xml),
    );
    expect(block.articles).toEqual([]);
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining("raro.dev: feed omitted"),
    );
  });

  it("empties the block of a feed larger than the size limit", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const huge = "a".repeat(MAX_FEED_BYTES + 1);
    const [block] = await fetchMediaArticles(
      [medium("enorme.dev", "https://enorme.dev/rss.xml")],
      async () => new Response(huge),
    );
    expect(block.articles).toEqual([]);
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining("feed larger than"),
    );
  });

  it("stops reading a streamed feed once it passes the size limit", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    // A body of 100 chunks of 100 KB is 10 MB. A reader that loads the whole
    // body would pull all 100; one that stops at the limit pulls about 11.
    let pulled = 0;
    const stream = new ReadableStream<Uint8Array>({
      pull(controller) {
        pulled += 1;
        if (pulled > 100) {
          controller.close();
          return;
        }
        controller.enqueue(new Uint8Array(100_000));
      },
    });
    const [block] = await fetchMediaArticles(
      [medium("gigante.dev", "https://gigante.dev/rss.xml")],
      async () => new Response(stream),
    );
    expect(block.articles).toEqual([]);
    expect(pulled).toBeLessThan(20);
  });

  it("accepts spaces around the equals sign of the encoding declaration", async () => {
    const xml =
      '<?xml version="1.0" encoding = "ISO-8859-1"?><rss version="2.0"><channel><item><title>Niño</title><link>https://uno.dev/espacios</link><pubDate>Wed, 18 Nov 2026 10:00:00 GMT</pubDate></item></channel></rss>';
    const bytes = Uint8Array.from(xml, (char) => char.charCodeAt(0));
    const [block] = await fetchMediaArticles(
      [medium("uno.dev", "https://uno.dev/rss.xml")],
      async () => new Response(bytes),
    );
    expect(block.articles.map((article) => article.title)).toEqual(["Niño"]);
  });

  it("refuses a feed whose declared length is over the limit", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const [block] = await fetchMediaArticles(
      [medium("declarado.dev", "https://declarado.dev/rss.xml")],
      async () =>
        new Response("", {
          headers: { "content-length": String(MAX_FEED_BYTES + 1) },
        }),
    );
    expect(block.articles).toEqual([]);
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining("feed larger than"),
    );
  });

  it("discards articles whose link is not https", async () => {
    const fetcher = fetcherFrom({
      "https://uno.dev/rss.xml": () =>
        new Response(
          rss(
            "http://uno.dev/sin-tls",
            "javascript:alert(1)",
            "https://uno.dev/seguro",
          ),
        ),
    });
    const [block] = await fetchMediaArticles(
      [medium("uno.dev", "https://uno.dev/rss.xml")],
      fetcher,
    );
    expect(block.articles.map((article) => article.url)).toEqual([
      "https://uno.dev/seguro",
    ]);
  });

  it("makes no request for a medium without feed", async () => {
    const fetcher = vi.fn<Fetcher>();
    const [block] = await fetchMediaArticles([medium("sin-feed.dev")], fetcher);
    expect(fetcher).not.toHaveBeenCalled();
    expect(block).toEqual({
      name: "sin-feed.dev",
      url: "https://sin-feed.dev",
      articles: [],
    });
  });

  it("empties the block of a feed answering with an HTTP error", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetcher = fetcherFrom({
      "https://caido.dev/rss.xml": () => new Response("", { status: 503 }),
    });
    const [block] = await fetchMediaArticles(
      [medium("caido.dev", "https://caido.dev/rss.xml")],
      fetcher,
    );
    expect(block.articles).toEqual([]);
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining("caido.dev: feed omitted (HTTP 503)"),
    );
  });

  it("empties the block of a feed that is not valid RSS", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetcher = fetcherFrom({
      "https://roto.dev/rss.xml": () => new Response("<html></html>"),
    });
    const [block] = await fetchMediaArticles(
      [medium("roto.dev", "https://roto.dev/rss.xml")],
      fetcher,
    );
    expect(block.articles).toEqual([]);
  });

  it("empties the block of a feed whose request fails", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetcher: Fetcher = async () => {
      throw new TypeError("fetch failed");
    };
    const [block] = await fetchMediaArticles(
      [medium("sin-red.dev", "https://sin-red.dev/rss.xml")],
      fetcher,
    );
    expect(block.articles).toEqual([]);
  });

  it("keeps the other media when one feed fails, in the source order", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetcher = fetcherFrom({
      "https://a.dev/rss.xml": () => new Response("", { status: 500 }),
      "https://b.dev/rss.xml": () => new Response(rss("https://b.dev/post")),
    });
    const blocks = await fetchMediaArticles(
      [
        medium("a.dev", "https://a.dev/rss.xml"),
        medium("b.dev", "https://b.dev/rss.xml"),
      ],
      fetcher,
    );
    expect(blocks.map((block) => block.name)).toEqual(["a.dev", "b.dev"]);
    expect(blocks[0].articles).toEqual([]);
    expect(blocks[1].articles.map((article) => article.url)).toEqual([
      "https://b.dev/post",
    ]);
  });

  it("gives the fetcher a timeout signal", async () => {
    const fetcher = vi.fn<Fetcher>(async () => new Response(rss()));
    await fetchMediaArticles(
      [medium("uno.dev", "https://uno.dev/rss.xml")],
      fetcher,
    );
    const init = fetcher.mock.calls[0][1];
    expect(init?.signal).toBeInstanceOf(AbortSignal);
  });

  it("empties the block of a feed that exceeds the timeout, and keeps the others", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    // Answers only when its signal aborts, as a stalled connection would.
    const stalled: Fetcher = (_url, init) =>
      new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () =>
          reject(init.signal?.reason),
        );
      });
    const blocks = await fetchMediaArticles(
      [
        medium("lento.dev", "https://lento.dev/rss.xml"),
        medium("rapido.dev", "https://rapido.dev/rss.xml"),
      ],
      (url, init) =>
        url === "https://lento.dev/rss.xml"
          ? stalled(url, init)
          : Promise.resolve(new Response(rss("https://rapido.dev/post"))),
      20,
    );
    expect(blocks[0].articles).toEqual([]);
    expect(blocks[1].articles.map((article) => article.url)).toEqual([
      "https://rapido.dev/post",
    ]);
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining("lento.dev: feed omitted"),
    );
  });

  it("reads only the launched media by default", async () => {
    const fetch = vi.fn(
      async () => new Response(rss("https://fronteando.dev/post")),
    );
    vi.stubGlobal("fetch", fetch);
    const blocks = await fetchMediaArticles();
    expect(blocks.map((block) => block.name)).toEqual(
      directory().map((item) => item.name),
    );
    expect(fetch).toHaveBeenCalledTimes(
      directory().filter((item) => item.feed !== undefined).length,
    );
  });
});
