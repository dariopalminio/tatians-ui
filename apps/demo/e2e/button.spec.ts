import { test, expect } from "@playwright/test";

test.describe("Button Component", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  // ---------------------------------------------------------------------------
  // Color variants
  // ---------------------------------------------------------------------------

  test("renders primary color variant", async ({ page }) => {
    const button = page.getByTestId("demo-btn-primary");
    await expect(button).toBeVisible();
    await expect(button).toHaveClass(/ui-button--primary/);
  });

  test("renders secondary color variant", async ({ page }) => {
    const button = page.getByTestId("demo-btn-secondary");
    await expect(button).toBeVisible();
    await expect(button).toHaveClass(/ui-button--secondary/);
  });

  test("renders danger color variant", async ({ page }) => {
    const button = page.getByTestId("demo-btn-danger");
    await expect(button).toBeVisible();
    await expect(button).toHaveClass(/ui-button--danger/);
  });

  test("should render all 6 semantic color variants", async ({ page }) => {
    const variants = ["default", "primary", "secondary", "success", "warning", "danger"];
    
    for (const variant of variants) {
      const button = page.getByTestId(`demo-btn-${variant}`);
      await expect(button).toBeVisible();
      await expect(button).toHaveClass(new RegExp(`ui-button--${variant}`));
    }
  });

  test("should display distinct visual styles for each variant", async ({ page }) => {
    const variants = ["default", "primary", "secondary", "success", "warning", "danger"];
    const colors: string[] = [];

    for (const variant of variants) {
      const button = page.getByTestId(`demo-btn-${variant}`);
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

  test("renders sm size variant", async ({ page }) => {
    const button = page.getByTestId("demo-btn-sm");
    await expect(button).toBeVisible();
    await expect(button).toHaveClass(/ui-button--sm/);
  });

  test("renders md size variant", async ({ page }) => {
    const button = page.getByTestId("demo-btn-md");
    await expect(button).toBeVisible();
    await expect(button).toHaveClass(/ui-button--md/);
  });

  test("renders lg size variant", async ({ page }) => {
    const button = page.getByTestId("demo-btn-lg");
    await expect(button).toBeVisible();
    await expect(button).toHaveClass(/ui-button--lg/);
  });

  // ---------------------------------------------------------------------------
  // Disabled state
  // ---------------------------------------------------------------------------

  test("renders disabled button with disabled attribute", async ({ page }) => {
    const button = page.getByTestId("demo-btn-disabled");
    await expect(button).toBeVisible();
    await expect(button).toBeDisabled();
    await expect(button).toHaveClass(/ui-button--disabled/);
  });

  // ---------------------------------------------------------------------------
  // Custom testId
  // ---------------------------------------------------------------------------

  test("supports custom testId via the testId prop", async ({ page }) => {
    const button = page.getByTestId("demo-btn-primary");
    await expect(button).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // Accessibility
  // ---------------------------------------------------------------------------

  test("disabled button has aria-disabled attribute", async ({ page }) => {
    const button = page.getByTestId("demo-btn-disabled");
    await expect(button).toHaveAttribute("aria-disabled", "true");
  });

  test("renders semantic <button> elements", async ({ page }) => {
    const button = page.getByTestId("demo-btn-primary");
    const tagName = await button.evaluate((el) => el.tagName);
    expect(tagName).toBe("BUTTON");
  });
});
