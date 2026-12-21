import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://alisalapina.com",
  trailingSlash: "ignore",
  // the series was renamed in December 2026
  redirects: {
    "/series/industrija": "/series/unformal-portrait",
    "/ru/series/industrija": "/ru/series/unformal-portrait",
  },
});
