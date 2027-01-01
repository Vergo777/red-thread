import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  base: process.env.RED_THREAD_BASE || "/",
  devToolbar: { enabled: false },
});
