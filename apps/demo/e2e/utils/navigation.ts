import { expect, type Page } from "@playwright/test";

export async function gotoWithRetry(page: Page, path: string, attempts = 3) {
  let lastError: unknown;

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await page.waitForLoadState("networkidle");
      await expect(page.locator("body")).toBeVisible({ timeout: 5000 });
      return;
    } catch (error) {
      lastError = error;
      if (attempt === attempts) {
        throw error;
      }
      await page.waitForTimeout(300 * attempt);
    }
  }

  throw lastError ?? new Error("Navigation failed");
}
