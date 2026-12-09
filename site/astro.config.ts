import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { site } from "./src/data/site";

// https://astro.build/config
export default defineConfig({
  site: site.url,
  output: "static",
  integrations: [
    sitemap({
      // The 404 page answers any route; it must not be indexed.
      filter: (page) => !/\/404(\.html)?\/?$/.test(page),
    }),
  ],
});
