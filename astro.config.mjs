// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Static-only output. No runtime JS framework integrations.
// GitHub Pages serves the contents of ./dist via the workflow at
// .github/workflows/web-deploy.yml; custom domain lives in public/CNAME.
// Decision rationale: docs/adr/015-marketing-site-stack.md (amended 2026-04-28).
export default defineConfig({
  site: "https://team-anchor.com",
  output: "static",
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
  integrations: [sitemap()],
});
