import { test, expect } from "@playwright/test";

test.describe("Divider - visual regression", () => {
  test("Default story", async ({ page }) => {
    await page.goto("/iframe.html?id=components-divider--default&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("divider-default.png", { maxDiffPixelRatio: 0.05 });
  });

  test("Vertical story", async ({ page }) => {
    await page.goto("/iframe.html?id=components-divider--vertical&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("divider-vertical.png", { maxDiffPixelRatio: 0.05 });
  });
});
