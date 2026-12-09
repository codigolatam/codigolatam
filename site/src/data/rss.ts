export interface FeedItem {
  title: string;
  url: string;
  date: Date;
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

const CDATA_PATTERN = /(<!\[CDATA\[[\s\S]*?\]\]>)/;

function decodeEntity(entity: string, body: string): string {
  if (body.startsWith("#x") || body.startsWith("#X")) {
    return codePointOrRaw(Number.parseInt(body.slice(2), 16), entity);
  }
  if (body.startsWith("#")) {
    return codePointOrRaw(Number.parseInt(body.slice(1), 10), entity);
  }
  return NAMED_ENTITIES[body] ?? entity;
}

function codePointOrRaw(codePoint: number, raw: string): string {
  const valid =
    Number.isInteger(codePoint) && codePoint >= 0 && codePoint <= 0x10ffff;
  return valid ? String.fromCodePoint(codePoint) : raw;
}

// CDATA sections are taken literally; entities are decoded only outside them.
function readText(raw: string): string {
  return raw
    .split(CDATA_PATTERN)
    .map((part) =>
      part.startsWith("<![CDATA[")
        ? part.slice("<![CDATA[".length, -"]]>".length)
        : part.replace(
            /&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g,
            decodeEntity,
          ),
    )
    .join("")
    .trim();
}

function readTag(body: string, name: string): string | undefined {
  const match = body.match(
    new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`),
  );
  return match ? readText(match[1]) : undefined;
}

function parseDate(value: string | undefined): Date | undefined {
  if (value === undefined) {
    return undefined;
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

/**
 * Reads the items of an RSS 2.0 feed. Items without a title, a link or a
 * valid date are skipped: the caller needs all three to show an article.
 * Throws when the document is not an RSS 2.0 channel.
 */
export function parseRss(xml: string): FeedItem[] {
  if (!/<rss[\s>]/.test(xml) || !/<channel[\s>]/.test(xml)) {
    throw new Error("not an RSS 2.0 feed");
  }

  const items: FeedItem[] = [];
  for (const match of xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/g)) {
    const body = match[1];
    const title = readTag(body, "title");
    const url = readTag(body, "link");
    const date = parseDate(readTag(body, "pubDate"));
    if (title && url && date) {
      items.push({ title, url, date });
    }
  }
  return items;
}
