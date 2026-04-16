import { expect, type Page } from "@playwright/test";

export async function gotoWithRetry(page: Page, path: string, attempts = 3) {
  let lastError: unknown;

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      await page.goto(path, { waitUntil: "domcontentloaded", timeout: 12000 });
      // Avoid networkidle in Vite+Playwright flows; Firefox can be flaky due to long-lived dev connections.
      await expect(page.locator("body")).toBeVisible({ timeout: 8000 });
      return;
    } catch (error) {
      lastError = error;

      // If test teardown already closed browser resources, retries are no longer useful.
      if (page.isClosed() || page.context().browser()?.isConnected() === false) {
        throw error;
      }

      if (attempt === attempts) {
        throw error;
      }
      await page.waitForTimeout(300 * attempt);
    }
  }

  throw lastError ?? new Error("Navigation failed");
}
