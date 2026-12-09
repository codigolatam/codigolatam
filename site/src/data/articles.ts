import { directory, type Media } from "./media";
import { parseRss } from "./rss";

export interface Article {
  title: string;
  url: string;
  date: Date;
}

export interface MediaArticles {
  name: string;
  url: string;
  articles: Article[];
}

export type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;

export const ARTICLES_PER_MEDIUM = 3;
export const FEED_TIMEOUT_MS = 5000;
export const MAX_FEED_BYTES = 1_000_000;

function isHttps(url: string): boolean {
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}

// Reads the body as it arrives and stops at the size limit, so a huge feed is
// never held in memory whole. The declared length is checked first when the
// server sends one.
async function readBody(response: Response): Promise<Uint8Array> {
  const declared = Number(response.headers.get("content-length"));
  if (declared > MAX_FEED_BYTES) {
    throw new Error(`feed larger than ${MAX_FEED_BYTES} bytes`);
  }
  if (response.body === null) {
    return new Uint8Array(await response.arrayBuffer());
  }
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    total += value.byteLength;
    if (total > MAX_FEED_BYTES) {
      await reader.cancel();
      throw new Error(`feed larger than ${MAX_FEED_BYTES} bytes`);
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

// The encoding comes from the XML declaration, read from the first bytes; UTF-8
// is the default. A UTF-8 byte order mark puts the declaration out of that
// reach, so the default applies, which is the encoding the mark announces. An
// unknown encoding name throws and empties the block.
function decodeFeed(bytes: Uint8Array): string {
  const head = new TextDecoder("latin1").decode(bytes.subarray(0, 200));
  const label =
    head.match(/^<\?xml[^>]*encoding\s*=\s*["']([^"']+)["']/i)?.[1] ?? "utf-8";
  return new TextDecoder(label).decode(bytes);
}

async function loadArticles(
  medium: Media,
  fetcher: Fetcher,
  timeoutMs: number,
): Promise<Article[]> {
  if (medium.feed === undefined) {
    return [];
  }
  try {
    const response = await fetcher(medium.feed, {
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return parseRss(decodeFeed(await readBody(response)))
      .filter((item) => isHttps(item.url))
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, ARTICLES_PER_MEDIUM);
  } catch (error) {
    // A failing feed empties its own block; it never fails the build.
    const reason = error instanceof Error ? error.message : String(error);
    console.warn(`[articles] ${medium.name}: feed omitted (${reason})`);
    return [];
  }
}

/**
 * Latest articles of each medium, read from its RSS feed at build time, in
 * the order of the source. Media without a feed make no request. The timeout
 * is a parameter only so that tests can exercise it without waiting.
 */
export async function fetchMediaArticles(
  source: readonly Media[] = directory(),
  fetcher: Fetcher = (url, init) => fetch(url, init),
  timeoutMs: number = FEED_TIMEOUT_MS,
): Promise<MediaArticles[]> {
  return Promise.all(
    source.map(async (medium) => ({
      name: medium.name,
      url: medium.url,
      articles: await loadArticles(medium, fetcher, timeoutMs),
    })),
  );
}
