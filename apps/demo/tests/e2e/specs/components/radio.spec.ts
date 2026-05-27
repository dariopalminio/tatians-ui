import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { RadioPage } from "@/tests/e2e/pages/RadioPage";

test.describe("@radio Radio Component", () => {
  let radioPage: RadioPage;

  test.beforeEach(async ({ page }) => {
    radioPage = new RadioPage(page);
    await radioPage.goto();
  });

  test("renders the interactive radio playground @smoke", async () => {
    await expect(radioPage.heading).toBeVisible();
    await expect(radioPage.monthlyRadioRoot).toBeVisible();
    await expect(radioPage.annualRadioRoot).toBeVisible();
    await expect(radioPage.lifetimeRadioRoot).toBeVisible();

    await expect(radioPage.monthlyRadio).toBeChecked();
    await expect(radioPage.annualRadio).not.toBeChecked();
    await expect(radioPage.lifetimeRadio).not.toBeChecked();
    await expect(radioPage.selectedValue).toHaveText("monthly");
  });

  test("updates the selected plan when another radio is chosen @smoke", async () => {
    await radioPage.selectPlan("annual");

    await expect(radioPage.monthlyRadio).not.toBeChecked();
    await expect(radioPage.annualRadio).toBeChecked();
    await expect(radioPage.lifetimeRadio).not.toBeChecked();
    await expect(radioPage.selectedValue).toHaveText("annual");
  });

  test("applies disabled state from the playground controls @core", async () => {
    await radioPage.setDisabled(true);

    await expect(radioPage.monthlyRadio).toBeDisabled();
    await expect(radioPage.annualRadio).toBeDisabled();
    await expect(radioPage.lifetimeRadio).toBeDisabled();
    await expect(radioPage.monthlyRadioRoot).toHaveAttribute("data-disabled", "");

    await expect(radioPage.monthlyRadio).toBeChecked();
    await expect(radioPage.annualRadio).not.toBeChecked();
    await expect(radioPage.selectedValue).toHaveText("monthly");
  });

  test("does not change selection when readonly is enabled @core", async () => {
    await radioPage.setReadOnly(true);

    await expect(radioPage.monthlyRadioRoot).toHaveAttribute("data-readonly", "");
    await expect(radioPage.annualRadioRoot).toHaveAttribute("data-readonly", "");

    await radioPage.annualRadioRoot.click();

    await expect(radioPage.monthlyRadio).toBeChecked();
    await expect(radioPage.annualRadio).not.toBeChecked();
    await expect(radioPage.selectedValue).toHaveText("monthly");
  });

  test("has no automatically detectable accessibility violations on the radio page @full", async () => {
    const accessibilityScanResults = await new AxeBuilder({ page: radioPage.page })
      .include("[data-testid='radio-page']")
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});