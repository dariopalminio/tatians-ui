import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { ButtonGroupPage } from "../../pages/ButtonGroupPage";

test.describe("ButtonGroup Component", () => {
  let buttonGroupPage: ButtonGroupPage;

  test.beforeEach(async ({ page }) => {
    buttonGroupPage = new ButtonGroupPage(page);
    await buttonGroupPage.goto();
  });

  test("renders text button group with 3 buttons visible", { tag: "@smoke" }, async () => {
    await expect(buttonGroupPage.textGroupContainer).toBeVisible();
    await expect(buttonGroupPage.saveButton).toBeVisible();
    await expect(buttonGroupPage.cancelButton).toBeVisible();
    await expect(buttonGroupPage.deleteButton).toBeVisible();
  });

  test("renders icon-only toolbar with bold/italic/underline", { tag: "@smoke" }, async () => {
    await expect(buttonGroupPage.toolbarGroup).toBeVisible();
    await expect(buttonGroupPage.boldButton).toBeVisible();
    await expect(buttonGroupPage.italicButton).toBeVisible();
    await expect(buttonGroupPage.underlineButton).toBeVisible();
  });

  test("text buttons are individually clickable", { tag: "@core" }, async () => {
    await buttonGroupPage.saveButton.click();
    await buttonGroupPage.cancelButton.click();
    await buttonGroupPage.deleteButton.click();
  });

  test("alignment buttons left/center/right all render", { tag: "@core" }, async () => {
    await expect(buttonGroupPage.alignLeft).toBeVisible();
    await expect(buttonGroupPage.alignCenter).toBeVisible();
    await expect(buttonGroupPage.alignRight).toBeVisible();
  });

  test("disabled group buttons have aria-disabled", { tag: "@core" }, async () => {
    await expect(buttonGroupPage.disabledGroupContainer).toBeVisible();
    await expect(buttonGroupPage.disabledBoldButton).toBeDisabled();
    await expect(buttonGroupPage.disabledBoldButton).toHaveAttribute("aria-disabled", "true");
  });

  test("size variants sm/md/lg all visible", { tag: "@core" }, async () => {
    await expect(buttonGroupPage.smallButton).toBeVisible();
    await expect(buttonGroupPage.mediumButton).toBeVisible();
    await expect(buttonGroupPage.largeButton).toBeVisible();
  });

  test("color variants have correct CSS classes", { tag: "@core" }, async () => {
    await expect(buttonGroupPage.colorPrimaryButton).toBeVisible();
    await expect(buttonGroupPage.colorPrimaryButton).toHaveClass(/ui-button--primary/);
    await expect(buttonGroupPage.colorSecondaryButton).toBeVisible();
    await expect(buttonGroupPage.colorSecondaryButton).toHaveClass(/ui-button--secondary/);
    await expect(buttonGroupPage.colorDangerButton).toBeVisible();
    await expect(buttonGroupPage.colorDangerButton).toHaveClass(/ui-button--danger/);
  });

  test("should not have accessibility violations", { tag: "@full" }, async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .include('[data-testid="button-group-text-demo"]')
      .disableRules(["color-contrast"])
      .analyze();
    expect(results.violations).toEqual([]);
  });

});
