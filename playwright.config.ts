import { defineConfig } from "@playwright/test";

const port = 4317;
const base = (process.env.RED_THREAD_BASE || "/").replace(/\/$/, "");
const origin = `http://127.0.0.1:${port}`;
const chromiumExecutable = process.env.RED_THREAD_CHROMIUM_EXECUTABLE;

export default defineConfig({
  testDir: "./tests/browser",
  use: {
    baseURL: `${origin}${base}/`,
    browserName: "chromium",
    launchOptions: { executablePath: chromiumExecutable },
    trace: "retain-on-failure",
  },
  webServer: {
    command: `npm run preview -- --host 127.0.0.1 --port ${port}`,
    env: { ASTRO_PREVIEW_BACKGROUND: "0" },
    url: `${origin}${base}/`,
  },
});
