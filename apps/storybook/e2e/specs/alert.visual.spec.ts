import { test, expect } from "@playwright/test";

test.describe("Alert - visual regression", () => {
  test("Colors story", async ({ page }) => {
    await page.goto("/iframe.html?id=components-alert--colors&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("alert-colors.png", { maxDiffPixelRatio: 0.05 });
  });

  test("Variants story", async ({ page }) => {
    await page.goto("/iframe.html?id=components-alert--variants&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("alert-variants.png", { maxDiffPixelRatio: 0.05 });
  });
});
