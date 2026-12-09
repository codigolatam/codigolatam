import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import { directory, type Media } from "../data/media";
import { site } from "../data/site";
import Authorship from "./Authorship.astro";

const unlaunched: Media = {
  name: "dos.dev",
  url: "https://dos.dev",
  focus: "Dos",
  audience: "Todos",
  launched: false,
};

async function render(items?: readonly Media[]): Promise<string> {
  const container = await AstroContainer.create();
  return container.renderToString(Authorship, {
    props: items === undefined ? {} : { items },
  });
}

describe("authorship block", () => {
  it("has its own heading, labelled by the section", async () => {
    const html = await render();
    expect(html).toMatch(
      /<section[^>]*aria-labelledby="authorship"[^>]*>[\s\S]*?<h2 id="authorship"[^>]*>\s*\S[^<]*<\/h2>/,
    );
  });

  it("names the group inside the authorship block", async () => {
    const html = await render();
    const section = html.match(/<section[\s\S]*?<\/section>/)?.[0] ?? "";
    expect(section).toContain(site.name);
  });

  it("links each launched medium so the reader can go to it", async () => {
    expect(directory().length).toBeGreaterThan(0);
    const html = await render();
    for (const item of directory()) {
      expect(html).toContain(`href="${item.url}"`);
    }
  });

  it("omits the link list when no medium is launched", async () => {
    const html = await render([unlaunched]);
    expect(html).not.toContain("<ul>");
    expect(html).not.toContain("https://dos.dev");
  });
});
