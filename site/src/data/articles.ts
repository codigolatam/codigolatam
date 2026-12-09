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

function isHttps(url: string): boolean {
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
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
    return parseRss(await response.text())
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
