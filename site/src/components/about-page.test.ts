import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import { ecosystem, site } from "../data/site";
import About from "../pages/acerca.astro";

async function render(): Promise<string> {
  const container = await AstroContainer.create();
  return container.renderToString(About);
}

describe("about page", () => {
  it("states the mission before explaining its purpose", async () => {
    const html = await render();
    const definition = html.indexOf(site.mission);
    const purpose = html.indexOf(
      "explicar cómo funcionan las cosas por dentro",
    );
    expect(definition).toBeGreaterThanOrEqual(0);
    expect(purpose).toBeGreaterThan(definition);
  });

  it("explains the role of the group inside LATAM 2055, after its purpose", async () => {
    const html = await render();
    const purpose = html.indexOf(
      "explicar cómo funcionan las cosas por dentro",
    );
    const role = html.indexOf(
      `${site.name} forma parte del ecosistema de desarrollo`,
    );
    expect(role).toBeGreaterThan(purpose);
    expect(html).toContain(
      `<a href="${ecosystem.url}">${ecosystem.name}</a> con ese propósito`,
    );
    expect(html).toContain("La audiencia no se reparte");
    expect(html).toContain(
      "sumar lectores a la conversación técnica en español",
    );
  });

  it("keeps the space between the group name and the sentence after the purpose", async () => {
    const html = await render();
    expect(html).toContain(`para todos. ${site.name} forma parte`);
  });

  it("keeps the space before the link to the LATAM 2055 ecosystem", async () => {
    const html = await render();
    expect(html).toContain(
      `ecosistema de desarrollo <a href="${ecosystem.url}">`,
    );
  });

  it("shows the authorship block", async () => {
    const html = await render();
    expect(html).toContain('id="authorship"');
    expect(html).toContain("Quién está detrás");
  });

  it("declares its own title and description", async () => {
    const html = await render();
    expect(html).toContain(`<title>Acerca — ${site.name}</title>`);
    expect(html).toMatch(
      /<meta name="description" content="Qué es Código LATAM[^"]*">/,
    );
  });

  it("declares the group as author in the metadata", async () => {
    const html = await render();
    expect(html).toContain(`<meta name="author" content="${site.name}">`);
  });
});
