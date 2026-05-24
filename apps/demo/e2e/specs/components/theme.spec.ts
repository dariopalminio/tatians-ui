import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { ThemePage } from "../../pages/ThemePage";

test.describe("Theme Component", () => {
  let themePage: ThemePage;

  test.beforeEach(async ({ page }) => {
    themePage = new ThemePage(page);
    await themePage.goto();
  });

  test("renders theme palette demo section", { tag: "@smoke" }, async () => {
    await expect(themePage.paletteDemo).toBeVisible();
  });

  test("copy token button for bg-surface is visible and enabled", { tag: "@core" }, async () => {
    await expect(themePage.copyTokenBgSurface).toBeVisible();
    await expect(themePage.copyTokenBgSurface).toBeEnabled();
    await themePage.copyTokenBgSurface.click();
  });

  test("copy color button for action-primary is visible", { tag: "@core" }, async () => {
    await expect(themePage.copyColorActionPrimary).toBeVisible();
  });

  test("at least one copy-color button is enabled (hex resolvable)", { tag: "@core" }, async () => {
    const buttons = themePage.getAllCopyColorButtons();
    const count = await buttons.count();
    expect(count).toBeGreaterThan(0);

    let hasEnabled = false;
    for (let i = 0; i < count; i++) {
      const btn = buttons.nth(i);
      if (await btn.isEnabled()) {
        hasEnabled = true;
        break;
      }
    }
    expect(hasEnabled).toBe(true);
  });

  test("should not have accessibility violations", { tag: "@full" }, async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .disableRules(["color-contrast", "page-has-heading-one"])
      .analyze();
    expect(results.violations).toEqual([]);
  });

});
