import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { CheckboxPage } from "../../pages/CheckboxPage";

test.describe("Checkbox Component", () => {
  let checkboxPage: CheckboxPage;

  test.beforeEach(async ({ page }) => {
    checkboxPage = new CheckboxPage(page);
    await checkboxPage.goto();
  });

  test("renders interactable checkbox @smoke", async () => {
    await expect(checkboxPage.interactiveCheckbox).toBeVisible();
    await expect(checkboxPage.interactiveCheckbox).not.toBeChecked();

    // Click to check
    await checkboxPage.toggleInteractiveCheckbox();
    await expect(checkboxPage.interactiveCheckbox).toBeChecked();

    // Click to uncheck
    await checkboxPage.toggleInteractiveCheckbox();
    await expect(checkboxPage.interactiveCheckbox).not.toBeChecked();
  });

  test("toggles on Space key press @core", async () => {
    await expect(checkboxPage.interactiveCheckbox).toBeVisible();
    await expect(checkboxPage.interactiveCheckbox).toBeEnabled();
    await expect(checkboxPage.interactiveCheckbox).not.toBeChecked();

    // Focus and press Space
    await checkboxPage.focusAndPressSpace(checkboxPage.interactiveCheckbox);
    await expect(checkboxPage.interactiveCheckbox).toBeChecked();

    // Press Space again
    await checkboxPage.focusAndPressSpace(checkboxPage.interactiveCheckbox);
    await expect(checkboxPage.interactiveCheckbox).not.toBeChecked();
  });

  test("disabled checkbox is not interactable @smoke", async () => {
    await expect(checkboxPage.disabledUncheckedCheckbox).toBeVisible();
    await expect(checkboxPage.disabledUncheckedCheckbox).toBeDisabled();
    
    // Playwright's click() checks for interactability and would fail/timeout
    // So we use force: true to simulate a click that ignores checks, 
    // but the checkbox state should NOT change because of the 'disabled' attribute on input
    await checkboxPage.disabledUncheckedCheckbox.click({ force: true });
    await expect(checkboxPage.disabledUncheckedCheckbox).not.toBeChecked();
  });

  test("renders size variants @core", async () => {
    await expect(checkboxPage.smallCheckbox).toBeVisible();
    await expect(checkboxPage.mediumCheckbox).toBeVisible();
    await expect(checkboxPage.largeCheckbox).toBeVisible();
  });

  test("renders checked state with colors @core", async () => {
    await expect(checkboxPage.primaryColorCheckbox).toBeVisible();
    await expect(checkboxPage.primaryColorCheckbox).toBeEnabled();
    await expect(checkboxPage.primaryColorCheckbox).toBeChecked();
    // Visual validation would be snapshot testing, but here we just check functional state
  });

  test("renders line-through style when checked @full", async () => {
    // Reset state: disable the disable toggle if it's already checked
    const isDisableChecked = await checkboxPage.disableToggle.isChecked();
    if (isDisableChecked) {
      await checkboxPage.disableToggle.click();
    }

    // Enable line-through via the playground control
    const isLineThroughChecked = await checkboxPage.lineThroughToggle.isChecked();
    if (!isLineThroughChecked) {
      await checkboxPage.lineThroughToggle.click();
    }

    // Click the interactive checkbox to check it
    await checkboxPage.interactiveCheckbox.click();

    const label = checkboxPage.page.getByText("Interactive Checkbox");
    await expect(label).toHaveCSS("text-decoration-line", "line-through");
  });

  test("should not have accessibility violations @full", async () => {
    const results = await new AxeBuilder({ page: checkboxPage.page })
      .disableRules(["color-contrast"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});

