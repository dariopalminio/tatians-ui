import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { AlertPage } from "../../pages/AlertPage";

test.describe("Alert Component", () => {
  let alertPage: AlertPage;

  test.beforeEach(async ({ page }) => {
    alertPage = new AlertPage(page);
    await alertPage.goto();
  });

  test("renders all 6 color variants as visible", { tag: "@smoke" }, async () => {
    const colors = ["default", "primary", "secondary", "success", "warning", "danger"];
    for (const color of colors) {
      await expect(alertPage.page.getByTestId(`alert-color-${color}`)).toBeVisible();
    }
  });

  test("renders all 4 visual variants", { tag: "@core" }, async () => {
    const variants = ["solid", "bordered", "flat", "faded"];
    for (const variant of variants) {
      await expect(alertPage.page.getByTestId(`alert-variant-${variant}`)).toBeVisible();
    }
  });

  test("renders all 5 border radius options", { tag: "@core" }, async () => {
    const radii = ["none", "sm", "md", "lg", "full"];
    for (const r of radii) {
      await expect(alertPage.page.getByTestId(`alert-radius-${r}`)).toBeVisible();
    }
  });

  test("dismisses alert-controlled-1 via close button", { tag: "@core" }, async () => {
    await expect(alertPage.controlled1).toBeVisible();
    await alertPage.getCloseButton(alertPage.controlled1).click();
    await expect(alertPage.controlled1).toBeHidden();
  });

  test("restore link brings alert-controlled-1 back", { tag: "@core" }, async () => {
    await alertPage.getCloseButton(alertPage.controlled1).click();
    await expect(alertPage.controlled1).toBeHidden();

    await alertPage.page.getByRole("button", { name: "Restore" }).first().click();
    await expect(alertPage.controlled1).toBeVisible();
  });

  test("alert-no-close has no close button", { tag: "@core" }, async () => {
    await expect(alertPage.alertNoClose).toBeVisible();
    await expect(alertPage.getCloseButton(alertPage.alertNoClose)).toBeHidden();
  });

  test("should not have accessibility violations", { tag: "@full" }, async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .disableRules(["color-contrast"])
      .analyze();
    expect(results.violations).toEqual([]);
  });

});
