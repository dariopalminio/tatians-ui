import { test, expect } from "@playwright/test";
import { ButtonPage } from "@/tests/e2e/pages/ButtonPage";

test.describe("Button Component", () => {
  let buttonPage: ButtonPage;

  test.beforeEach(async ({ page }) => {
    buttonPage = new ButtonPage(page);
    await buttonPage.goto();
  });

  // ---------------------------------------------------------------------------
  // Color variants
  // ---------------------------------------------------------------------------

  test("renders primary color variant @smoke", async () => {
    await expect(buttonPage.primaryButton).toBeVisible();
    await expect(buttonPage.primaryButton).toHaveClass(/ui-button--primary/);
  });

  test("renders secondary color variant @core", async () => {
    await expect(buttonPage.secondaryButton).toBeVisible();
    await expect(buttonPage.secondaryButton).toHaveClass(/ui-button--secondary/);
  });

  test("renders danger color variant @core", async () => {
    await expect(buttonPage.dangerButton).toBeVisible();
    await expect(buttonPage.dangerButton).toHaveClass(/ui-button--danger/);
  });

  test("should render all 6 semantic color variants @core", async () => {
    const variants = ["default", "primary", "secondary", "success", "warning", "danger"];
    
    for (const variant of variants) {
      const button = buttonPage.getButtonByVariant(variant);
      await expect(button).toBeVisible();
      await expect(button).toHaveClass(new RegExp(`ui-button--${variant}`));
    }
  });

  test("should display distinct visual styles for each variant @full", async () => {
    const variants = ["default", "primary", "secondary", "success", "warning", "danger"];
    const colors: string[] = [];

    for (const variant of variants) {
      const button = buttonPage.getButtonByVariant(variant);
      const backgroundColor = await button.evaluate((el) => 
        getComputedStyle(el).backgroundColor
      );
      colors.push(backgroundColor);
    }

    // Assert all 6 background colors are unique (distinct visual styles)
    const uniqueColors = new Set(colors);
    expect(uniqueColors.size).toBe(6);

    // Assert colors are not default transparent/white
    for (const color of colors) {
      expect(color).not.toBe("rgba(0, 0, 0, 0)");
      expect(color).not.toBe("rgb(255, 255, 255)");
    }
  });

  // ---------------------------------------------------------------------------
  // Size variants
  // ---------------------------------------------------------------------------

  test("renders sm size variant @smoke", async () => {
    await expect(buttonPage.smButton).toBeVisible();
    await expect(buttonPage.smButton).toHaveClass(/ui-button--sm/);
  });

  test("renders md size variant @smoke", async () => {
    await expect(buttonPage.mdButton).toBeVisible();
    await expect(buttonPage.mdButton).toHaveClass(/ui-button--md/);
  });

  test("renders lg size variant @core", async () => {
    await expect(buttonPage.lgButton).toBeVisible();
    await expect(buttonPage.lgButton).toHaveClass(/ui-button--lg/);
  });

  // ---------------------------------------------------------------------------
  // Disabled state
  // ---------------------------------------------------------------------------

  test("renders disabled button with disabled attribute @smoke", async () => {
    await expect(buttonPage.disabledButton).toBeVisible();
    await expect(buttonPage.disabledButton).toBeDisabled();
    await expect(buttonPage.disabledButton).toHaveClass(/ui-button--disabled/);
  });

  // ---------------------------------------------------------------------------
  // Custom testId
  // ---------------------------------------------------------------------------

  test("supports custom testId via the testId prop @core", async () => {
    await expect(buttonPage.primaryButton).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // Accessibility
  // ---------------------------------------------------------------------------

  test("disabled button has aria-disabled attribute @core", async () => {
    await expect(buttonPage.disabledButton).toHaveAttribute("aria-disabled", "true");
  });

  test("renders semantic <button> elements @smoke", async () => {
    const tagName = await buttonPage.primaryButton.evaluate((el) => el.tagName);
    expect(tagName).toBe("BUTTON");
  });
});

