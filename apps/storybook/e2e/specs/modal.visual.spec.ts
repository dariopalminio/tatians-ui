import { test, expect } from "@playwright/test";

test.describe("Modal - visual regression", () => {
  test("Default story (closed)", async ({ page }) => {
    await page.goto("/iframe.html?id=components-modal--default&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("modal-default.png", { maxDiffPixelRatio: 0.05 });
  });

  test("Sizes story", async ({ page }) => {
    await page.goto("/iframe.html?id=components-modal--sizes&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("modal-sizes.png", { maxDiffPixelRatio: 0.05 });
  });
});
