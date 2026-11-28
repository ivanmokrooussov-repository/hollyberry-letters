import { defineConfig } from "astro/config";
import { site } from "./site.config.mjs";

export default defineConfig({
  site: site.url,
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  compressHTML: true,
});
