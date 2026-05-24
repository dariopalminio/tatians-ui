import { test, expect } from "@playwright/test";

test.describe("CheckboxGroup - visual regression", () => {
  test("Default story", async ({ page }) => {
    await page.goto("/iframe.html?id=components-checkboxgroup--default&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("checkbox-group-default.png", { maxDiffPixelRatio: 0.05 });
  });

  test("Colors story", async ({ page }) => {
    await page.goto("/iframe.html?id=components-checkboxgroup--colors&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("checkbox-group-colors.png", { maxDiffPixelRatio: 0.05 });
  });
});
