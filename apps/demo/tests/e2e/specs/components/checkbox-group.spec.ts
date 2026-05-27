import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { CheckboxGroupPage } from "../../pages/CheckboxGroupPage";

test.describe("CheckboxGroup Component", () => {
  let checkboxGroupPage: CheckboxGroupPage;

  test.beforeEach(async ({ page }) => {
    checkboxGroupPage = new CheckboxGroupPage(page);
    await checkboxGroupPage.goto();
  });

  test("renders cities playground with 5 checkboxes", { tag: "@smoke" }, async () => {
    await expect(checkboxGroupPage.citiesGroup).toBeVisible();
    await expect(
      checkboxGroupPage.citiesGroup.locator('input[type="checkbox"]')
    ).toHaveCount(5);
  });

  test("clicking a city checkbox changes its checked state", { tag: "@core" }, async () => {
    const input = checkboxGroupPage.getCityCheckboxInput(checkboxGroupPage.cityLondon);
    await expect(input).not.toBeChecked();
    await checkboxGroupPage.cityLondon.click();
    await expect(input).toBeChecked();
  });

  test("vertical orientation group renders", { tag: "@core" }, async () => {
    await expect(checkboxGroupPage.verticalGroup).toBeVisible();
  });

  test("horizontal orientation group renders", { tag: "@core" }, async () => {
    await expect(checkboxGroupPage.horizontalGroup).toBeVisible();
  });

  test("renders all 6 color variants", { tag: "@core" }, async () => {
    const colors = ["default", "primary", "secondary", "success", "warning", "danger"];
    for (const color of colors) {
      await expect(checkboxGroupPage.getColorGroup(color)).toBeVisible();
    }
  });

  test("disabled group has aria-disabled and checkboxes are blocked", { tag: "@core" }, async () => {
    await expect(checkboxGroupPage.disabledGroup).toBeVisible();
    await expect(checkboxGroupPage.disabledGroup).toHaveAttribute("aria-disabled", "true");

    const firstCheckbox = checkboxGroupPage.getDisabledGroupCheckboxes().first();
    const wasChecked = await firstCheckbox.isChecked();
    await firstCheckbox.click({ force: true });
    await expect(firstCheckbox).toHaveJSProperty("checked", wasChecked);
  });

  test("validation group shows error message", { tag: "@core" }, async () => {
    await expect(checkboxGroupPage.validationGroup).toBeVisible();
    await expect(
      checkboxGroupPage.page.getByText("Please select at least one option")
    ).toBeVisible();
  });

  test("should not have accessibility violations", { tag: "@full" }, async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .include('[data-testid="checkbox-group-demo-cities"]')
      .disableRules(["color-contrast"])
      .analyze();
    expect(results.violations).toEqual([]);
  });

});
