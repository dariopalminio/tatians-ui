import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { DividerPage } from "../../pages/DividerPage";

test.describe("Divider Component", () => {
  let dividerPage: DividerPage;

  test.beforeEach(async ({ page }) => {
    dividerPage = new DividerPage(page);
    await dividerPage.goto();
  });

  test("renders horizontal divider", { tag: "@smoke" }, async () => {
    await expect(dividerPage.horizontalDivider).toBeVisible();
    await expect(dividerPage.horizontalDivider).toHaveClass(/ui-divider/);
  });

  test("renders vertical divider", { tag: "@core" }, async () => {
    await expect(dividerPage.verticalDivider).toBeVisible();
  });

  test("renders divider-demo-as-hr as an <hr> element", { tag: "@core" }, async () => {
    await expect(dividerPage.dividerAsHr).toBeVisible();
    const tagName = await dividerPage.dividerAsHr.evaluate((el) => el.tagName);
    expect(tagName).toBe("HR");
  });

  test("renders divider-demo-as-div as a <div> element", { tag: "@core" }, async () => {
    await expect(dividerPage.dividerAsDiv).toBeVisible();
    const tagName = await dividerPage.dividerAsDiv.evaluate((el) => el.tagName);
    expect(tagName).toBe("DIV");
  });

  test("should not have accessibility violations", { tag: "@full" }, async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .disableRules(["color-contrast"])
      .analyze();
    expect(results.violations).toEqual([]);
  });

});
