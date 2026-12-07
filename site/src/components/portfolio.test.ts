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

const another: Media = {
  name: "tres.dev",
  url: "https://tres.dev",
  focus: "Tres",
  audience: "Devs",
  launched: true,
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
    expect(html).toContain("llegarán aquí");
    expect(html).not.toContain("href=");
  });

  it("links the domain of a single launched medium", async () => {
    const html = await render([launched]);
    expect(html).toContain('href="https://uno.dev"');
  });

  it("links every launched medium in the declared order", async () => {
    const html = await render([launched, another]);
    expect(html.indexOf("https://uno.dev")).toBeLessThan(
      html.indexOf("https://tres.dev"),
    );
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
});
