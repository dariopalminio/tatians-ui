import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { RadioGroupPage } from "../../pages/RadioGroupPage";

test.describe("RadioGroup Component", () => {
  let radioGroupPage: RadioGroupPage;

  test.beforeEach(async ({ page }) => {
    radioGroupPage = new RadioGroupPage(page);
    await radioGroupPage.goto();
  });

  test("playground renders with 3 radio options", { tag: "@smoke" }, async () => {
    await expect(radioGroupPage.playgroundGroup).toBeVisible();
    await expect(radioGroupPage.monthlyOption).toBeVisible();
    await expect(radioGroupPage.annualOption).toBeVisible();
    await expect(radioGroupPage.lifetimeOption).toBeVisible();
  });

  test("selecting a plan updates the description text", { tag: "@smoke" }, async () => {
    await radioGroupPage.getRadioInput(radioGroupPage.annualOption).click();
    await expect(radioGroupPage.getRadioInput(radioGroupPage.annualOption)).toBeChecked();
    await expect(radioGroupPage.getRadioInput(radioGroupPage.monthlyOption)).not.toBeChecked();
    await expect(radioGroupPage.page.getByText("annual")).toBeVisible();
  });

  test("vertical orientation group renders", { tag: "@core" }, async () => {
    await expect(radioGroupPage.verticalGroup).toBeVisible();
    await expect(
      radioGroupPage.verticalGroup.locator('input[type="radio"]').first()
    ).toBeVisible();
  });

  test("horizontal orientation group renders", { tag: "@core" }, async () => {
    await expect(radioGroupPage.horizontalGroup).toBeVisible();
    await expect(
      radioGroupPage.horizontalGroup.locator('input[type="radio"]').first()
    ).toBeVisible();
  });

  test("disabled group radio inputs have aria-disabled", { tag: "@core" }, async () => {
    await expect(radioGroupPage.disabledGroup).toBeVisible();
    const firstRadio = radioGroupPage.disabledGroup.locator('input[type="radio"]').first();
    await expect(firstRadio).toBeDisabled();
  });

  test("readonly group shows a selected state", { tag: "@core" }, async () => {
    await expect(radioGroupPage.readonlyGroup).toBeVisible();
    const radios = radioGroupPage.readonlyGroup.locator('input[type="radio"]');
    const count = await radios.count();
    let hasChecked = false;
    for (let i = 0; i < count; i++) {
      if (await radios.nth(i).isChecked()) {
        hasChecked = true;
        break;
      }
    }
    expect(hasChecked).toBe(true);
  });

  test("invalid group shows error message", { tag: "@core" }, async () => {
    await expect(radioGroupPage.invalidGroup).toBeVisible();
    await expect(radioGroupPage.page.getByText("Campo requerido")).toBeVisible();
  });

  test("render-prop group renders without errors", { tag: "@core" }, async () => {
    await expect(radioGroupPage.renderPropGroup).toBeVisible();
    const radios = radioGroupPage.renderPropGroup.locator('input[type="radio"]');
    await expect(radios.first()).toBeVisible();
  });

  test("should not have accessibility violations", { tag: "@full" }, async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .include('[data-testid="radio-group-demo"]')
      .disableRules(["color-contrast"])
      .analyze();
    expect(results.violations).toEqual([]);
  });

});
