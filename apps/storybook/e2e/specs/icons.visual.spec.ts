import { test, expect } from "@playwright/test";

test.describe("MenuBarIcon - visual regression", () => {
  test("AllColors story", async ({ page }) => {
    await page.goto("/iframe.html?id=icons-menubaricon--all-colors&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("menubaricon-all-colors.png", { maxDiffPixelRatio: 0.05 });
  });

  test("AllSizes story", async ({ page }) => {
    await page.goto("/iframe.html?id=icons-menubaricon--all-sizes&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("menubaricon-all-sizes.png", { maxDiffPixelRatio: 0.05 });
  });
});
