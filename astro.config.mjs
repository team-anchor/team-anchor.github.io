// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Static-only output. No runtime JS framework integrations.
// Cloudflare Pages serves the contents of ./dist directly.
// Decision rationale: docs/adr/015-marketing-site-stack.md.
export default defineConfig({
  site: "https://team-anchor.com",
  output: "static",
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
  integrations: [sitemap()],
});
