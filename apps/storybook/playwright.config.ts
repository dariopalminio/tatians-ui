import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { defineConfig, devices } from "@playwright/test";

const require = createRequire(__filename);
// The browser server must be the same version as the client that connects to it
const { version } = JSON.parse(
  readFileSync(require.resolve("@playwright/test/package.json"), "utf8"),
) as { version: string };

const STORYBOOK_URL = "http://localhost:6006";
const BROWSER_PORT = 6007;

/** Container with the browser. The global teardown removes it. */
export const BROWSER_CONTAINER = "tatians-visual-browser";

/**
 * The browser runs in the official Playwright image, locally and in CI. Fonts and
 * antialiasing depend on the operating system, so a single environment allows a single set of
 * snapshots and a strict tolerance.
 */
const browserServer = [
  `docker run --rm --init --name ${BROWSER_CONTAINER}`,
  `-p 127.0.0.1:${BROWSER_PORT}:${BROWSER_PORT} --user pwuser --workdir /home/pwuser`,
  `mcr.microsoft.com/playwright:v${version}-noble`,
  `npx -y playwright@${version} run-server --port ${BROWSER_PORT} --host 0.0.0.0`,
].join(" ");

export default defineConfig({
  testDir: "./e2e/specs",
  outputDir: "./e2e/test-results",
  snapshotPathTemplate: "./e2e/snapshots/{arg}{ext}",
  globalTeardown: "./e2e/stop-browser.ts",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",

  expect: {
    // The default threshold (0.2) accepts small color changes, such as one step in a palette
    toHaveScreenshot: { threshold: 0.05, maxDiffPixels: 10 },
  },

  use: {
    ...devices["Desktop Chrome"],
    baseURL: STORYBOOK_URL,
    locale: "en-US",
    timezoneId: "UTC",
    connectOptions: {
      wsEndpoint: `ws://127.0.0.1:${BROWSER_PORT}/`,
      // Lets the browser in the container reach the Storybook of this machine
      exposeNetwork: "<loopback>",
    },
  },

  webServer: [
    {
      command: "pnpm dev --ci",
      url: STORYBOOK_URL,
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
    },
    {
      command: browserServer,
      url: `http://127.0.0.1:${BROWSER_PORT}`,
      reuseExistingServer: !process.env.CI,
      timeout: 300000, // the first run downloads the image
    },
  ],
});
