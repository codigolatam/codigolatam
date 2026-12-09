import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import { directory, media, type Media } from "../data/media";
import Portfolio from "./Portfolio.astro";

const launched: Media = {
  name: "uno.dev",
  url: "https://uno.dev",
  focus: "Uno",
  audience: "Todos",
  launched: true,
};

const unlaunched: Media = {
  name: "dos.dev",
  url: "https://dos.dev",
  focus: "Dos",
  audience: "Todos",
  launched: false,
};

async function render(items?: readonly Media[]): Promise<string> {
  const container = await AstroContainer.create();
  return container.renderToString(Portfolio, {
    props: items === undefined ? {} : { items },
  });
}

describe("portfolio", () => {
  it("shows an empty state and no domain link when no medium is launched", async () => {
    const html = await render([]);
    expect(html).toMatch(/<p[^>]*class="empty"[^>]*>\s*\S[^<]*<\/p>/);
    expect(html).not.toContain("href=");
  });

  it("shows the empty state when only unlaunched media are passed in", async () => {
    const html = await render([unlaunched]);
    expect(html).toMatch(/<p[^>]*class="empty"[^>]*>\s*\S[^<]*<\/p>/);
    expect(html).not.toContain("https://dos.dev");
    expect(html).not.toContain("href=");
  });

  it("links the domain of a single launched medium", async () => {
    const html = await render([launched]);
    expect(html).toContain('href="https://uno.dev"');
  });

  it("links every launched medium in the declared order", async () => {
    const declared = media.map((item) => ({ ...item, launched: true }));
    const html = await render(declared);
    const positions = declared.map((item) => html.indexOf(item.url));
    for (const position of positions) {
      expect(position).toBeGreaterThanOrEqual(0);
    }
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("renders no unlaunched medium from the directory by default", async () => {
    const html = await render();
    for (const item of media.filter((entry) => !entry.launched)) {
      expect(html).not.toContain(item.url);
    }
    for (const item of directory()) {
      expect(html).toContain(item.url);
    }
  });

  it("drops an unlaunched medium even when the caller passes it in", async () => {
    const html = await render([launched, unlaunched]);
    expect(html).toContain("https://uno.dev");
    expect(html).not.toContain("https://dos.dev");
  });
});
