import { test, expect } from "@playwright/test";

test.describe("RadioGroup - visual regression", () => {
  test("Default story", async ({ page }) => {
    await page.goto("/iframe.html?id=components-radiogroup--default&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("radio-group-default.png", { maxDiffPixelRatio: 0.05 });
  });

  test("Horizontal story", async ({ page }) => {
    await page.goto("/iframe.html?id=components-radiogroup--horizontal&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("radio-group-horizontal.png", { maxDiffPixelRatio: 0.05 });
  });
});
