import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import { site } from "../data/site";
import Base from "../layouts/Base.astro";

async function render(props: { title?: string; description?: string } = {}) {
  const container = await AstroContainer.create();
  return container.renderToString(Base, {
    props,
    slots: { default: "<p>contenido</p>" },
  });
}

describe("base layout metadata", () => {
  it("uses the site description when the page gives none", async () => {
    const html = await render({ title: "Prueba" });
    expect(html).toContain(
      `<meta name="description" content="${site.description}">`,
    );
  });

  it("uses the page description when one is given", async () => {
    const html = await render({
      title: "Prueba",
      description: "Descripción propia",
    });
    expect(html).toContain(
      '<meta name="description" content="Descripción propia">',
    );
    expect(html).not.toContain(site.description);
  });

  it("keeps the title format of the site", async () => {
    const html = await render({ title: "Prueba" });
    expect(html).toContain(`<title>Prueba — ${site.name}</title>`);
  });

  it("declares the group as author on every page", async () => {
    const html = await render();
    expect(html).toContain(`<meta name="author" content="${site.name}">`);
  });
});
