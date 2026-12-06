import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { externalLinks } from "./src/integrations/external-links.mjs";
import { illustrations } from "./src/integrations/illustrations.mjs";

export default defineConfig({
  site: "https://ai-tools-affiliate-kappa.vercel.app",
  trailingSlash: "always",
  output: "static",
  integrations: [externalLinks(), illustrations(), sitemap()],
  // `/` is the Japanese home. Article URLs stay at `/ja/articles/<slug>/`.
});
