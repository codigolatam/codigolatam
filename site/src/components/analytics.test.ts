import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import Analytics from "./Analytics.astro";

async function render(props: { token?: string } = {}) {
  const container = await AstroContainer.create();
  return container.renderToString(Analytics, { props });
}

describe("analytics beacon", () => {
  it("renders nothing without a token", async () => {
    const html = await render({ token: "" });
    expect(html).not.toContain("cloudflareinsights");
  });

  it("renders the Cloudflare beacon with the configured token", async () => {
    const html = await render({ token: "token-de-prueba" });
    expect(html).toContain(
      'src="https://static.cloudflareinsights.com/beacon.min.js"',
    );
    const beacon = html.match(/data-cf-beacon="([^"]*)"/);
    expect(beacon).not.toBeNull();
    // Astro escapes the quotes of the attribute value as &quot;.
    const config = beacon![1].replaceAll("&quot;", '"');
    expect(JSON.parse(config)).toEqual({ token: "token-de-prueba" });
  });
});
