import type { APIRoute } from "astro";

import { fetchMediaArticles } from "../data/articles";
import { buildFeed } from "../data/feed";

// Built once at build time, like the rest of the site: the feeds of the media
// are read then, and a medium whose feed fails is left out of the items.
export const GET: APIRoute = async () => {
  const xml = buildFeed(await fetchMediaArticles());
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};
