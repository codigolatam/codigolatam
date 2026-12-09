import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import {
  absoluteUrl,
  breadcrumbSchema,
  organizationSchema,
  toJsonLd,
  websiteSchema,
} from "./seo";
import { site } from "./site";

describe("absoluteUrl", () => {
  it("builds the root URL of the site", () => {
    expect(absoluteUrl("/")).toBe(`${site.url}/`);
  });

  it("builds the URL of an inner page", () => {
    expect(absoluteUrl("/acerca/")).toBe(`${site.url}/acerca/`);
  });
});

describe("organization schema", () => {
  it("describes the holding with its name and URL", () => {
    const data = organizationSchema();
    expect(data["@type"]).toBe("Organization");
    expect(data.name).toBe(site.name);
    expect(data.url).toBe(`${site.url}/`);
    expect(data["@id"]).toBe(`${site.url}/#organization`);
  });

  it("does not name a person as author", () => {
    expect(organizationSchema()).not.toHaveProperty("author");
  });
});

describe("website schema", () => {
  it("declares a language code for the site", () => {
    const data = websiteSchema();
    expect(data["@type"]).toBe("WebSite");
    expect(data.name).toBe(site.name);
    expect(data.url).toBe(`${site.url}/`);
    expect(data.inLanguage).toMatch(/^[a-z]{2}(-[A-Za-z]{2,4})?$/);
    expect(data.publisher).toEqual({ "@id": `${site.url}/#organization` });
  });
});

describe("breadcrumb schema", () => {
  it("numbers the items from 1 with absolute URLs", () => {
    const data = breadcrumbSchema([
      { name: "First", path: "/" },
      { name: "Second", path: "/second/" },
    ]);
    expect(data["@type"]).toBe("BreadcrumbList");
    expect(data.itemListElement).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "First",
        item: `${site.url}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Second",
        item: `${site.url}/second/`,
      },
    ]);
  });

  it("keeps a single item when the page has no parent", () => {
    const data = breadcrumbSchema([{ name: "First", path: "/" }]);
    expect(data.itemListElement).toHaveLength(1);
    expect(data.itemListElement[0].position).toBe(1);
  });
});

describe("toJsonLd", () => {
  it("escapes the opening angle bracket so the script cannot be closed early", () => {
    const text = toJsonLd({ name: "</script><p>" });
    expect(text).not.toContain("</script>");
    expect(JSON.parse(text)).toEqual({ name: "</script><p>" });
  });
});

describe("robots.txt", () => {
  it("allows every crawler and points to the sitemap index", () => {
    const text = readFileSync(
      new URL("../../public/robots.txt", import.meta.url),
      "utf8",
    );
    expect(text).toContain("User-agent: *");
    expect(text).toContain("Allow: /");
    expect(text).toContain(`Sitemap: ${site.url}/sitemap-index.xml`);
  });
});
