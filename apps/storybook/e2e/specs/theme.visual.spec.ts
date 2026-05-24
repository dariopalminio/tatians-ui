import { test, expect } from "@playwright/test";

test.describe("ThemeProvider - visual regression", () => {
  test("LightDefault story", async ({ page }) => {
    await page.goto("/iframe.html?id=theming-themeprovider--light-default&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("theme-light.png", { maxDiffPixelRatio: 0.05 });
  });

  test("DarkDefault story", async ({ page }) => {
    await page.goto("/iframe.html?id=theming-themeprovider--dark-default&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("theme-dark.png", { maxDiffPixelRatio: 0.05 });
  });
});
