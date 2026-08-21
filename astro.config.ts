import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"

export default defineConfig({
  site: "https://pojoshi.com",
  compressHTML: true,
  prefetch: { prefetchAll: true },
  devToolbar: { enabled: false },
  integrations: [sitemap()],
})
