import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import { FEED_PATH } from "../data/feed";
import NewsletterForm from "./NewsletterForm.astro";

async function render(action?: string): Promise<string> {
  const container = await AstroContainer.create();
  return container.renderToString(NewsletterForm, {
    props: action === undefined ? {} : { action },
  });
}

describe("newsletter form", () => {
  it("labels a required email field", async () => {
    const html = await render();
    expect(html).toContain('for="newsletter-email"');
    expect(html).toContain('id="newsletter-email"');
    expect(html).toContain('type="email"');
    expect(html).toMatch(/<input[^>]*\srequired/);
  });

  it("disables the whole form while no action is configured", async () => {
    const html = await render("");
    expect(html).toMatch(/<fieldset[^>]*disabled/);
    expect(html).toMatch(/<button[^>]*disabled/);
    expect(html).not.toContain("action=");
  });

  it("posts to the configured action once one is set", async () => {
    const html = await render("https://proveedor.example/subscribe");
    expect(html).toContain('action="https://proveedor.example/subscribe"');
    expect(html).not.toMatch(/<fieldset[^>]*disabled/);
    expect(html).not.toMatch(/<button[^>]*disabled/);
  });

  it("renders the rejected-email error with a non-empty message", async () => {
    const html = await render("https://proveedor.example/subscribe");
    expect(html).toMatch(/<p[^>]*class="field-error"[^>]*>\s*\S[^<]*<\/p>/);
  });

  it("does not reference the hidden error message from the email field", async () => {
    const html = await render("https://proveedor.example/subscribe");
    expect(html).not.toMatch(/<input[^>]*aria-describedby/);
  });

  it("links the disabled group to the note that explains it", async () => {
    const html = await render("");
    expect(html).toMatch(/<fieldset[^>]*aria-describedby="newsletter-note"/);
    expect(html).toContain('id="newsletter-note"');
  });

  it("links to the feed while no provider is configured", async () => {
    const html = await render("");
    expect(html).toContain(`href="${FEED_PATH}"`);
  });

  it("drops the feed link once a provider is configured", async () => {
    const html = await render("https://proveedor.example/subscribe");
    expect(html).not.toContain(`href="${FEED_PATH}"`);
  });
});
