import { defineConfig } from "@playwright/test";

const port = 3100;
const baseURL = `http://127.0.0.1:${port}`;

// Set ALL_BROWSERS=1 to test Firefox and WebKit (Safari's engine) as well.
const otherBrowsers = process.env.ALL_BROWSERS
  ? (["firefox", "webkit"] as const).map((browserName) => ({
      name: browserName,
      use: { browserName, viewport: { width: 1440, height: 900 } },
    }))
  : [];

// Tests run against the production build: run `npm run build` first.
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  // On a busy laptop, opening a blank tab alone can take 10 seconds. Fewer browsers at once and
  // roomier limits keep that from failing tests.
  workers: process.env.CI ? undefined : 4,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  forbidOnly: Boolean(process.env.CI),
  reporter: "list",
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { viewport: { width: 375, height: 812 }, hasTouch: true } },
    ...otherBrowsers,
  ],
  webServer: {
    command: `npm run start -- --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: false,
  },
});
