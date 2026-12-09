import { describe, expect, it } from "vitest";

import { parseRss } from "./rss";

function feed(items: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Canal</title><link>https://example.dev/</link>${items}</channel></rss>`;
}

function item(fields: {
  title?: string;
  link?: string;
  pubDate?: string;
}): string {
  const parts = [
    fields.title === undefined ? "" : `<title>${fields.title}</title>`,
    fields.link === undefined ? "" : `<link>${fields.link}</link>`,
    fields.pubDate === undefined ? "" : `<pubDate>${fields.pubDate}</pubDate>`,
  ];
  return `<item>${parts.join("")}</item>`;
}

describe("rss reader", () => {
  it("reads title, link and date of each item", () => {
    const items = parseRss(
      feed(
        item({
          title: "Un artículo",
          link: "https://example.dev/articulo/",
          pubDate: "Thu, 19 Nov 2026 23:37:30 GMT",
        }),
      ),
    );
    expect(items).toHaveLength(1);
    expect(items[0].title).toBe("Un artículo");
    expect(items[0].url).toBe("https://example.dev/articulo/");
    expect(items[0].date.toISOString()).toBe("2026-11-19T23:37:30.000Z");
  });

  it("returns an empty list when the channel has no items", () => {
    expect(parseRss(feed(""))).toEqual([]);
  });

  it("keeps the items in the order of the document", () => {
    const items = parseRss(
      feed(
        item({
          title: "Primero",
          link: "https://e.dev/1",
          pubDate: "Wed, 18 Nov 2026 10:00:00 GMT",
        }) +
          item({
            title: "Segundo",
            link: "https://e.dev/2",
            pubDate: "Tue, 17 Nov 2026 10:00:00 GMT",
          }),
      ),
    );
    expect(items.map((entry) => entry.title)).toEqual(["Primero", "Segundo"]);
  });

  it("reads CDATA titles literally and decodes entities outside them", () => {
    const items = parseRss(
      feed(
        item({
          title: "<![CDATA[Cómo &amp; por qué]]>",
          link: "https://e.dev/cdata",
          pubDate: "Wed, 18 Nov 2026 10:00:00 GMT",
        }) +
          item({
            title: "Props &amp; &#x2014; &#8212; &lt;b&gt;",
            link: "https://e.dev/entities",
            pubDate: "Wed, 18 Nov 2026 09:00:00 GMT",
          }),
      ),
    );
    expect(items[0].title).toBe("Cómo &amp; por qué");
    expect(items[1].title).toBe("Props & — — <b>");
  });

  it("decodes an encoded ampersand only once", () => {
    const items = parseRss(
      feed(
        item({
          title: "Entidad &amp;#8212; escrita",
          link: "https://e.dev/doble",
          pubDate: "Wed, 18 Nov 2026 10:00:00 GMT",
        }),
      ),
    );
    expect(items[0].title).toBe("Entidad &#8212; escrita");
  });

  it("keeps references to code points XML forbids as written", () => {
    const items = parseRss(
      feed(
        item({
          title: "Nulo &#0; sustituto &#xD800; y &#x1F600;",
          link: "https://e.dev/prohibidos",
          pubDate: "Wed, 18 Nov 2026 10:00:00 GMT",
        }),
      ),
    );
    expect(items[0].title).toBe("Nulo &#0; sustituto &#xD800; y 😀");
  });

  it("keeps names inherited from Object.prototype as written", () => {
    const items = parseRss(
      feed(
        item({
          title: "Uso &constructor; y &toString; aquí",
          link: "https://e.dev/heredadas",
          pubDate: "Wed, 18 Nov 2026 10:00:00 GMT",
        }),
      ),
    );
    expect(items[0].title).toBe("Uso &constructor; y &toString; aquí");
  });

  it("keeps the spaces around a CDATA section in mixed content", () => {
    const items = parseRss(
      feed(
        item({
          title: "Hola <![CDATA[mundo]]> fin",
          link: "https://e.dev/mixto",
          pubDate: "Wed, 18 Nov 2026 10:00:00 GMT",
        }),
      ),
    );
    expect(items[0].title).toBe("Hola mundo fin");
  });

  it("keeps titles that look like numbers or booleans as text", () => {
    const items = parseRss(
      feed(
        item({
          title: "2026",
          link: "https://e.dev/2026",
          pubDate: "Wed, 18 Nov 2026 10:00:00 GMT",
        }) +
          item({
            title: "<![CDATA[true]]>",
            link: "https://e.dev/true",
            pubDate: "Wed, 18 Nov 2026 09:00:00 GMT",
          }),
      ),
    );
    expect(items.map((entry) => entry.title)).toEqual(["2026", "true"]);
  });

  it("reads a channel with no items as an empty list", () => {
    expect(parseRss('<rss version="2.0"><channel/></rss>')).toEqual([]);
    expect(parseRss('<rss version="2.0"><channel></channel></rss>')).toEqual(
      [],
    );
  });

  it("keeps HTML named entities as written, since RSS is XML", () => {
    const items = parseRss(
      feed(
        item({
          title: "Caf&eacute; &nbsp;x &mdash; y",
          link: "https://e.dev/html",
          pubDate: "Wed, 18 Nov 2026 10:00:00 GMT",
        }),
      ),
    );
    expect(items[0].title).toBe("Caf&eacute; &nbsp;x &mdash; y");
  });

  it("reads the CET and CEST abbreviations as European offsets", () => {
    const items = parseRss(
      feed(
        item({
          title: "Invierno",
          link: "https://e.dev/cet",
          pubDate: "Wed, 18 Nov 2026 10:00:00 CET",
        }) +
          item({
            title: "Verano",
            link: "https://e.dev/cest",
            pubDate: "Wed, 18 Jul 2026 10:00:00 CEST",
          }),
      ),
    );
    expect(items.map((entry) => entry.date.toISOString())).toEqual([
      "2026-11-18T09:00:00.000Z",
      "2026-07-18T08:00:00.000Z",
    ]);
  });

  it("skips a date that does not exist in the calendar", () => {
    const items = parseRss(
      feed(
        item({
          title: "Día inexistente",
          link: "https://e.dev/31-feb",
          pubDate: "Tue, 31 Feb 2026 10:00:00 GMT",
        }) +
          item({
            title: "Año bisiesto",
            link: "https://e.dev/29-feb",
            pubDate: "Tue, 29 Feb 2028 10:00:00 GMT",
          }),
      ),
    );
    expect(items.map((entry) => entry.title)).toEqual(["Año bisiesto"]);
  });

  it("reads a date without zone as GMT, whatever the machine time zone", () => {
    // Node applies a changed TZ at run time, so the test sets zones that are
    // not UTC: a parse in local time would then differ from GMT.
    const previous = process.env.TZ;
    try {
      for (const zone of ["Asia/Tokyo", "America/Mexico_City", "UTC"]) {
        process.env.TZ = zone;
        const items = parseRss(
          feed(
            item({
              title: "Sin zona",
              link: "https://e.dev/sin-zona",
              pubDate: "Wed, 18 Nov 2026 10:00:00",
            }),
          ),
        );
        expect(items[0].date.toISOString(), zone).toBe(
          "2026-11-18T10:00:00.000Z",
        );
      }
    } finally {
      if (previous === undefined) {
        delete process.env.TZ;
      } else {
        process.env.TZ = previous;
      }
    }
  });

  it("reads a two-digit year by the RFC 2822 window", () => {
    const items = parseRss(
      feed(
        item({
          title: "Año 27",
          link: "https://e.dev/27",
          pubDate: "Mon, 29 Feb 27 10:00:00 GMT",
        }) +
          item({
            title: "Año 28",
            link: "https://e.dev/28",
            pubDate: "Tue, 29 Feb 28 10:00:00 GMT",
          }) +
          item({
            title: "Año 99",
            link: "https://e.dev/99",
            pubDate: "Mon, 15 Nov 99 10:00:00 GMT",
          }),
      ),
    );
    expect(items.map((entry) => entry.title)).toEqual(["Año 28", "Año 99"]);
    expect(items[0].date.getUTCFullYear()).toBe(2028);
    expect(items[1].date.getUTCFullYear()).toBe(1999);
  });

  it("keeps an entity that is not a valid code point as written", () => {
    const items = parseRss(
      feed(
        item({
          title: "Raro &#99999999; &unknown;",
          link: "https://e.dev/raro",
          pubDate: "Wed, 18 Nov 2026 10:00:00 GMT",
        }),
      ),
    );
    expect(items[0].title).toBe("Raro &#99999999; &unknown;");
  });

  it("skips items without a title, a link or a valid date", () => {
    const items = parseRss(
      feed(
        item({
          link: "https://e.dev/sin-titulo",
          pubDate: "Wed, 18 Nov 2026 10:00:00 GMT",
        }) +
          item({
            title: "Sin enlace",
            pubDate: "Wed, 18 Nov 2026 10:00:00 GMT",
          }) +
          item({ title: "Sin fecha", link: "https://e.dev/sin-fecha" }) +
          item({
            title: "Fecha rota",
            link: "https://e.dev/rota",
            pubDate: "no es una fecha",
          }) +
          item({
            title: "Completo",
            link: "https://e.dev/completo",
            pubDate: "Wed, 18 Nov 2026 10:00:00 GMT",
          }),
      ),
    );
    expect(items.map((entry) => entry.title)).toEqual(["Completo"]);
  });

  it("rejects a document that is not an RSS 2.0 channel", () => {
    expect(() => parseRss("<html><body>no es un feed</body></html>")).toThrow(
      "not an RSS 2.0 feed",
    );
  });

  it("rejects malformed XML before reading any item", () => {
    expect(() =>
      parseRss(
        '<rss version="2.0"><channel><item><title>Roto</title><link>https://e.dev/roto</link>',
      ),
    ).toThrow("malformed XML");
  });
});
