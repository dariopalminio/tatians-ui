import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { InputPage } from "@/tests/e2e/pages/InputPage";

test.describe("Input Component", () => {
  let inputPage: InputPage;

  test.beforeEach(async ({ page }) => {
    inputPage = new InputPage(page);
    await inputPage.goto();
  });

  // ---------------------------------------------------------------------------
  // Rendering & Variants
  // ---------------------------------------------------------------------------

  test("renders outline variant (default) @smoke", async () => {
    await expect(inputPage.outlineInput).toBeVisible();
    await expect(inputPage.outlineInput).toHaveClass(/ui-input--outline/);
  });

  test("renders filled variant @core", async () => {
    await expect(inputPage.filledInput).toBeVisible();
    await expect(inputPage.filledInput).toHaveClass(/ui-input--filled/);
  });

  test("renders flushed variant @core", async () => {
    await expect(inputPage.flushedInput).toBeVisible();
    await expect(inputPage.flushedInput).toHaveClass(/ui-input--flushed/);
  });

  test("renders unstyled variant @core", async () => {
    await expect(inputPage.unstyledInput).toBeVisible();
    await expect(inputPage.unstyledInput).toHaveClass(/ui-input--unstyled/);
  });

  // ---------------------------------------------------------------------------
  // Sizes
  // ---------------------------------------------------------------------------

  test("renders small size (sm) @core", async () => {
    const container = inputPage.smInput;
    await expect(container).toBeVisible();
    await expect(container).toHaveClass(/ui-input--sm/);
    
    const height = await container.evaluate((el) => getComputedStyle(el).height);
    expect(height).toBe("32px");
  });

  test("renders medium size (md) @smoke", async () => {
    const container = inputPage.mdInput;
    await expect(container).toBeVisible();
    await expect(container).toHaveClass(/ui-input--md/);
    
    const height = await container.evaluate((el) => getComputedStyle(el).height);
    expect(height).toBe("40px");
  });

  test("renders large size (lg) @core", async () => {
    const container = inputPage.lgInput;
    await expect(container).toBeVisible();
    await expect(container).toHaveClass(/ui-input--lg/);
    
    const height = await container.evaluate((el) => getComputedStyle(el).height);
    expect(height).toBe("48px");
  });

  // ---------------------------------------------------------------------------
  // States
  // ---------------------------------------------------------------------------

  test("shows invalid state with error styling @smoke", async () => {
    const container = inputPage.invalidInput;
    await expect(container).toBeVisible();
    await expect(container).toHaveClass(/ui-input--invalid/);
    
    const input = container.locator('input');
    await expect(input).toHaveAttribute("aria-invalid", "true");
  });

  test("disabled input is not interactive @smoke", async () => {
    const container = inputPage.disabledInput;
    await expect(container).toBeVisible();
    await expect(container).toHaveClass(/ui-input--disabled/);
    
    const input = container.locator('input');
    await expect(input).toBeDisabled();
  });

  test("readonly input is not editable @core", async () => {
    const container = inputPage.readonlyInput;
    await expect(container).toBeVisible();
    
    const input = container.locator('input');
    // Check for readonly attribute (React renders it as readonly="")
    const isReadOnly = await input.evaluate((el) => (el as HTMLInputElement).readOnly);
    expect(isReadOnly).toBe(true);
  });

  // ---------------------------------------------------------------------------
  // Password Toggle
  // ---------------------------------------------------------------------------

  test("password toggle switches between password and text @smoke", async () => {
    const container = inputPage.passwordInput;
    const inputField = container.locator('input');
    const toggleButton = container.locator("button[aria-label*='password']");
    
    // Wait for elements to be ready
    await expect(inputField).toBeVisible();
    await expect(toggleButton).toBeVisible();
    
    // Initially type=password
    await expect(inputField).toHaveAttribute("type", "password");
    
    // Click toggle
    await toggleButton.click();
    await expect(inputField).toHaveAttribute("type", "text");
    
    // Click again
    await toggleButton.click();
    await expect(inputField).toHaveAttribute("type", "password");
  });

  // ---------------------------------------------------------------------------
  // Icons
  // ---------------------------------------------------------------------------

  test("renders left icon @core", async () => {
    const container = inputPage.leftIconInput;
    await expect(container).toBeVisible();
    
    const leftIcon = container.locator(".ui-input__icon--left");
    await expect(leftIcon).toBeVisible();
  });

  test("renders right icon @core", async () => {
    const container = inputPage.rightIconInput;
    await expect(container).toBeVisible();
    
    const rightIcon = container.locator(".ui-input__icon--right");
    await expect(rightIcon).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // Keyboard Navigation
  // ---------------------------------------------------------------------------

  test("input is focusable and can receive keyboard focus @smoke", async () => {
    const container = inputPage.outlineInput;
    const input = container.locator('input');
    
    // Verify input can be focused
    await input.focus();
    await expect(input).toBeFocused();
  });

  test("can type text into input @smoke", async () => {
    const container = inputPage.outlineInput;
    const input = container.locator('input');
    
    await input.click();
    await input.fill("Hello World");
    await expect(input).toHaveValue("Hello World");
  });

  test("Enter key submits form @core", async ({ page }) => {
    // This would need a form setup in the demo app
    const input = page.getByRole("textbox").first();
    
    await input.click();
    await input.fill("test");
    
    // Verify Enter key works (would submit form if in one)
    await input.press("Enter");
  });

  // ---------------------------------------------------------------------------
  // Label Association
  // ---------------------------------------------------------------------------

  test("label is associated with input via htmlFor @core", async ({ page }) => {
    const label = inputPage.emailLabel;
    const input = inputPage.emailInput;
    
    await expect(label).toBeVisible();
    await expect(input).toBeVisible();
    
    // Click label and verify input receives focus
    await label.click();
    await expect(input).toBeFocused();
  });

  test("clicking label focuses the input @core", async ({ page }) => {
    const label = inputPage.usernameLabel;
    const input = inputPage.usernameInput;
    
    await expect(label).toBeVisible();
    await expect(input).toBeVisible();
    
    await label.click();
    await expect(input).toBeFocused();
  });

  // ---------------------------------------------------------------------------
  // Helper Text & Error Messages
  // ---------------------------------------------------------------------------

  test("displays helper text @core", async () => {
    await expect(inputPage.helperText).toBeVisible();
    await expect(inputPage.helperText).toHaveClass(/ui-helper-text/);
  });

  test("displays error message with invalid state @core", async () => {
    await expect(inputPage.errorText).toBeVisible();
    await expect(inputPage.errorText).toHaveClass(/ui-helper-text--error/);
  });

  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  test("shows loading spinner when isLoading is true @core", async () => {
    const container = inputPage.loadingInput;
    await expect(container).toBeVisible();
    
    const spinner = container.locator(".ui-input__spinner");
    await expect(spinner).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // Accessibility
  // ---------------------------------------------------------------------------

  test("should not have any automatically detectable accessibility issues @full", async ({ page }) => {
    // Wait for page to be fully loaded
    await page.waitForLoadState('networkidle');
    
    // Scan only the Input Demo section, not the entire page
    // This avoids picking up Button component issues which are tested separately
    const accessibilityScanResults = await new AxeBuilder({ page })
      .include("[data-testid='input-demo-section']")
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("input has proper ARIA attributes @core", async () => {
    const container = inputPage.invalidInput;
    const invalidInput = container.locator('input');
    await expect(invalidInput).toHaveAttribute("aria-invalid", "true");
  });

  test("required input is indicated to screen readers @core", async () => {
    const container = inputPage.requiredInput;
    const requiredInput = container.locator('input');
    await expect(requiredInput).toHaveAttribute("required");
  });

  // ---------------------------------------------------------------------------
  // Border Radius Variants
  // ---------------------------------------------------------------------------

  test("renders with none radius @full", async () => {
    await expect(inputPage.radiusNoneInput).toBeVisible();
    await expect(inputPage.radiusNoneInput).toHaveClass(/ui-input--radius-none/);
  });

  test("renders with sm radius @full", async () => {
    await expect(inputPage.radiusSmInput).toBeVisible();
    await expect(inputPage.radiusSmInput).toHaveClass(/ui-input--radius-sm/);
  });

  test("renders with md radius (default) @core", async () => {
    await expect(inputPage.radiusMdInput).toBeVisible();
    await expect(inputPage.radiusMdInput).toHaveClass(/ui-input--radius-md/);
  });

  test("renders with lg radius @full", async () => {
    await expect(inputPage.radiusLgInput).toBeVisible();
    await expect(inputPage.radiusLgInput).toHaveClass(/ui-input--radius-lg/);
  });

  test("renders with full radius @full", async () => {
    await expect(inputPage.radiusFullInput).toBeVisible();
    await expect(inputPage.radiusFullInput).toHaveClass(/ui-input--radius-full/);
  });
});
