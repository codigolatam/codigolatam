import { XMLParser } from "fast-xml-parser";
import { SyntaxValidator } from "fast-xml-validator";

export interface FeedItem {
  title: string;
  url: string;
  date: Date;
}

// Items are always arrays, even when a channel has a single one. Named and
// numeric HTML entities are decoded; CDATA sections stay literal.
// `htmlEntities` is deprecated upstream in favour of `entityDecoder`, whose
// interface is stateful; it stays until the reader needs more than this.
const parser = new XMLParser({
  ignoreAttributes: true,
  isArray: (name) => name === "item",
  htmlEntities: true,
  trimValues: true,
});

function readText(value: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }
  const text = value.trim();
  return text === "" ? undefined : text;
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
 * Throws when the document is not well-formed XML or not an RSS 2.0 channel.
 */
export function parseRss(xml: string): FeedItem[] {
  try {
    SyntaxValidator.validate(xml);
  } catch {
    throw new Error("malformed XML");
  }
  const channel = parser.parse(xml)?.rss?.channel;
  if (channel === undefined || typeof channel !== "object") {
    throw new Error("not an RSS 2.0 feed");
  }

  const entries: unknown[] = Array.isArray(channel.item) ? channel.item : [];
  const items: FeedItem[] = [];
  for (const entry of entries) {
    if (typeof entry !== "object" || entry === null) {
      continue;
    }
    const fields = entry as Record<string, unknown>;
    const title = readText(fields.title);
    const url = readText(fields.link);
    const date = parseDate(readText(fields.pubDate));
    if (title && url && date) {
      items.push({ title, url, date });
    }
  }
  return items;
}
