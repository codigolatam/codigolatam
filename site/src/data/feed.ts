import type { MediaArticles } from "./articles";
import { absoluteUrl } from "./seo";

// Path of the RSS 2.0 feed of the latest articles. The layout, the newsletter
// form and the endpoint all read it from here.
export const FEED_PATH = "/rss.xml";

// DRAFT: the channel title and description are pending editorial approval
// (task 013, section Notas). Replace them once the editorial team approves.
export const feedMeta = {
  title: "Código LATAM: artículos de los medios",
  description: "Los últimos artículos de los medios de Código LATAM.",
} as const;

const XML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

// Text content is escaped with XML's predefined entities, so a title that
// holds markup characters cannot break the document.
function escapeXml(text: string): string {
  return text.replace(/[&<>"']/g, (char) => XML_ESCAPES[char]);
}

function element(name: string, text: string): string {
  return `<${name}>${escapeXml(text)}</${name}>`;
}

/**
 * Serializes the latest articles of the launched media as an RSS 2.0 feed.
 * Each article becomes one item with its title, link and date only; the
 * text of the articles is never copied. Items run newest first across media.
 */
export function buildFeed(blocks: readonly MediaArticles[]): string {
  const items = blocks
    .flatMap((block) => block.articles)
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .map(
      (article) =>
        `<item>${element("title", article.title)}${element("link", article.url)}${element("pubDate", article.date.toUTCString())}</item>`,
    )
    .join("");

  const channel =
    element("title", feedMeta.title) +
    element("link", absoluteUrl("/")) +
    element("description", feedMeta.description) +
    element("language", "es") +
    items;

  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>${channel}</channel></rss>`;
}
