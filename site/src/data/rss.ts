import { XMLParser, type EntityDecoderOptions } from "fast-xml-parser";
import { SyntaxValidator } from "fast-xml-validator";

export interface FeedItem {
  title: string;
  url: string;
  date: Date;
}

// RSS 2.0 is XML, so only XML's five named entities and numeric character
// references can appear. They are decoded here in a single pass: an encoded
// ampersand (`&amp;#8212;`) becomes `&#8212;`, never a dash.
const XML_NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
};

// Code points XML 1.0 allows in a document: tab, line feed, carriage return,
// and the ranges that exclude surrogates and the non-characters U+FFFE/U+FFFF.
function isXmlChar(code: number): boolean {
  return (
    code === 0x9 ||
    code === 0xa ||
    code === 0xd ||
    (code >= 0x20 && code <= 0xd7ff) ||
    (code >= 0xe000 && code <= 0xfffd) ||
    (code >= 0x10000 && code <= 0x10ffff)
  );
}

// A reference to a code point XML forbids (`&#0;`, `&#xD800;`) is left as it
// was written, like an unknown entity.
function decodeEntity(entity: string, body: string): string {
  if (body.startsWith("#")) {
    const hex = body[1] === "x" || body[1] === "X";
    const code = Number.parseInt(body.slice(hex ? 2 : 1), hex ? 16 : 10);
    return isXmlChar(code) ? String.fromCodePoint(code) : entity;
  }
  // Own properties only: `&constructor;` must not reach Object.prototype.
  return Object.hasOwn(XML_NAMED_ENTITIES, body)
    ? XML_NAMED_ENTITIES[body]
    : entity;
}

// Plugged into the parser so that CDATA sections, which the parser does not
// send through it, stay literal.
const entityDecoder: EntityDecoderOptions = {
  setExternalEntities: () => {},
  addInputEntities: () => {},
  reset: () => {},
  setXmlVersion: () => {},
  decode: (text) =>
    text.replace(
      /&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g,
      (entity, body: string) => decodeEntity(entity, body),
    ),
};

// Items are always arrays, even when a channel has a single one. Values stay
// text: the parser would turn a title such as `2026` into a number, and it
// would drop the spaces around a CDATA section in mixed content. `readText`
// trims each field instead.
const parser = new XMLParser({
  ignoreAttributes: true,
  isArray: (name) => name === "item",
  entityDecoder,
  parseTagValue: false,
  trimValues: false,
});

function readText(value: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }
  const text = value.trim();
  return text === "" ? undefined : text;
}

// RSS dates are RFC 822 and carry a zone; one without it is read as GMT, so
// the result does not depend on the time zone of the machine running the build.
const ZONE_SUFFIX =
  /(?:[+-]\d{2}:?\d{2}|\b(?:GMT|UTC|UT|Z|[ECMP][SD]T)\b)\s*$/i;

const MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
];
const RFC822_DAY = /\b(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4}|\d{2})\b/;

// RFC 2822 reads a two-digit year as 2000–2049 below 50 and 1950–1999 above.
function fullYear(digits: string): number {
  const year = Number(digits);
  if (digits.length === 4) {
    return year;
  }
  return year < 50 ? 2000 + year : 1900 + year;
}

// `Date` rolls an impossible day over into the next month (31 Feb becomes
// 3 Mar), so the day is checked against the calendar before it is trusted.
function dayExists(value: string): boolean {
  const match = value.match(RFC822_DAY);
  if (!match) {
    return true;
  }
  const day = Number(match[1]);
  const month = MONTHS.indexOf(match[2].toLowerCase());
  const year = fullYear(match[3]);
  if (month < 0) {
    return false;
  }
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return day >= 1 && day <= daysInMonth;
}

// Abbreviations that RFC 822 does not list but European feeds use. `IST` is
// left out: it names two different offsets, so it is not guessed.
const EXTRA_ZONES: Record<string, string> = { CET: "+0100", CEST: "+0200" };

function normalizeZone(value: string): string {
  const match = value.match(/\b(CEST|CET)\s*$/i);
  if (!match) {
    return value;
  }
  return value.slice(0, match.index) + EXTRA_ZONES[match[1].toUpperCase()];
}

function parseDate(value: string | undefined): Date | undefined {
  if (value === undefined || !dayExists(value)) {
    return undefined;
  }
  const withZone = normalizeZone(value);
  const date = new Date(
    ZONE_SUFFIX.test(withZone) ? withZone : `${withZone} GMT`,
  );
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
  if (channel === undefined) {
    throw new Error("not an RSS 2.0 feed");
  }

  // An empty channel (`<channel/>`) parses as an empty string: no items.
  const entries: unknown[] =
    typeof channel === "object" && Array.isArray(channel.item)
      ? channel.item
      : [];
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
