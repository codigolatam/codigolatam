import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it, vi } from "vitest";

import Base from "../layouts/Base.astro";

// The site token is empty in the repository; this file fakes a configured
// token to check that the layout wires the beacon into every page.
vi.mock("../data/site", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../data/site")>()),
  analytics: { token: "token-de-prueba" },
}));

describe("analytics wiring", () => {
  it("renders the beacon in the layout when the site has a token", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Base, {
      props: { title: "Prueba" },
      slots: { default: "<p>contenido</p>" },
    });
    expect(html).toContain("cloudflareinsights.com/beacon.min.js");
    expect(html).toContain("{&quot;token&quot;:&quot;token-de-prueba&quot;}");
  });
});
