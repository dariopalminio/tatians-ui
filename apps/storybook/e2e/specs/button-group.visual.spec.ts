import { test, expect } from "@playwright/test";

test.describe("ButtonGroup - visual regression", () => {
  test("BasicTextButtons story", async ({ page }) => {
    await page.goto("/iframe.html?id=components-buttongroup--basic-text-buttons&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("button-group-basic.png", { maxDiffPixelRatio: 0.05 });
  });

  test("MixedColors story", async ({ page }) => {
    await page.goto("/iframe.html?id=components-buttongroup--mixed-colors&viewMode=story");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("button-group-colors.png", { maxDiffPixelRatio: 0.05 });
  });
});
