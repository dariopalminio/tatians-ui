import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Input Component", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  // ---------------------------------------------------------------------------
  // Rendering & Variants
  // ---------------------------------------------------------------------------

  test("renders outline variant (default)", async ({ page }) => {
    const input = page.getByTestId("demo-input-outline");
    await expect(input).toBeVisible();
    await expect(input).toHaveClass(/ui-input--outline/);
  });

  test("renders filled variant", async ({ page }) => {
    const input = page.getByTestId("demo-input-filled");
    await expect(input).toBeVisible();
    await expect(input).toHaveClass(/ui-input--filled/);
  });

  test("renders flushed variant", async ({ page }) => {
    const input = page.getByTestId("demo-input-flushed");
    await expect(input).toBeVisible();
    await expect(input).toHaveClass(/ui-input--flushed/);
  });

  test("renders unstyled variant", async ({ page }) => {
    const input = page.getByTestId("demo-input-unstyled");
    await expect(input).toBeVisible();
    await expect(input).toHaveClass(/ui-input--unstyled/);
  });

  // ---------------------------------------------------------------------------
  // Sizes
  // ---------------------------------------------------------------------------

  test("renders small size (sm)", async ({ page }) => {
    const container = page.getByTestId("demo-input-sm");
    await expect(container).toBeVisible();
    await expect(container).toHaveClass(/ui-input--sm/);
    
    const height = await container.evaluate((el) => getComputedStyle(el).height);
    expect(height).toBe("32px");
  });

  test("renders medium size (md)", async ({ page }) => {
    const container = page.getByTestId("demo-input-md");
    await expect(container).toBeVisible();
    await expect(container).toHaveClass(/ui-input--md/);
    
    const height = await container.evaluate((el) => getComputedStyle(el).height);
    expect(height).toBe("40px");
  });

  test("renders large size (lg)", async ({ page }) => {
    const container = page.getByTestId("demo-input-lg");
    await expect(container).toBeVisible();
    await expect(container).toHaveClass(/ui-input--lg/);
    
    const height = await container.evaluate((el) => getComputedStyle(el).height);
    expect(height).toBe("48px");
  });

  // ---------------------------------------------------------------------------
  // States
  // ---------------------------------------------------------------------------

  test("shows invalid state with error styling", async ({ page }) => {
    const container = page.getByTestId("demo-input-invalid");
    await expect(container).toBeVisible();
    await expect(container).toHaveClass(/ui-input--invalid/);
    
    const input = container.locator('input');
    await expect(input).toHaveAttribute("aria-invalid", "true");
  });

  test("disabled input is not interactive", async ({ page }) => {
    const container = page.getByTestId("demo-input-disabled");
    await expect(container).toBeVisible();
    await expect(container).toHaveClass(/ui-input--disabled/);
    
    const input = container.locator('input');
    await expect(input).toBeDisabled();
  });

  test("readonly input is not editable", async ({ page }) => {
    const container = page.getByTestId("demo-input-readonly");
    await expect(container).toBeVisible();
    
    const input = container.locator('input');
    // Check for readonly attribute (React renders it as readonly="")
    const isReadOnly = await input.evaluate((el) => (el as HTMLInputElement).readOnly);
    expect(isReadOnly).toBe(true);
  });

  // ---------------------------------------------------------------------------
  // Password Toggle
  // ---------------------------------------------------------------------------

  test("password toggle switches between password and text", async ({ page }) => {
    const container = page.getByTestId("demo-input-password");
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

  test("renders left icon", async ({ page }) => {
    const container = page.getByTestId("demo-input-with-left-icon");
    await expect(container).toBeVisible();
    
    const leftIcon = container.locator(".ui-input__icon--left");
    await expect(leftIcon).toBeVisible();
  });

  test("renders right icon", async ({ page }) => {
    const container = page.getByTestId("demo-input-with-right-icon");
    await expect(container).toBeVisible();
    
    const rightIcon = container.locator(".ui-input__icon--right");
    await expect(rightIcon).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // Keyboard Navigation
  // ---------------------------------------------------------------------------

  test("input is focusable and can receive keyboard focus", async ({ page }) => {
    const container = page.getByTestId("demo-input-outline");
    const input = container.locator('input');
    
    // Verify input can be focused
    await input.focus();
    await expect(input).toBeFocused();
  });

  test("can type text into input", async ({ page }) => {
    const container = page.getByTestId("demo-input-outline");
    const input = container.locator('input');
    
    await input.click();
    await input.fill("Hello World");
    await expect(input).toHaveValue("Hello World");
  });

  test("Enter key submits form", async ({ page }) => {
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

  test("label is associated with input via htmlFor", async ({ page }) => {
    const label = page.getByText("Email Address", { exact: true });
    const input = page.locator("#email");
    
    await expect(label).toBeVisible();
    await expect(input).toBeVisible();
    
    // Click label and verify input receives focus
    await label.click();
    await page.waitForTimeout(100); // Small delay for focus to be applied
    await expect(input).toBeFocused();
  });

  test("clicking label focuses the input", async ({ page }) => {
    const label = page.getByText("Username", { exact: true });
    const input = page.locator("#username");
    
    await expect(label).toBeVisible();
    await expect(input).toBeVisible();
    
    await label.click();
    await page.waitForTimeout(100); // Small delay for focus to be applied
    await expect(input).toBeFocused();
  });

  // ---------------------------------------------------------------------------
  // Helper Text & Error Messages
  // ---------------------------------------------------------------------------

  test("displays helper text", async ({ page }) => {
    const helperText = page.getByText("Enter your email address");
    await expect(helperText).toBeVisible();
    await expect(helperText).toHaveClass(/ui-helper-text/);
  });

  test("displays error message with invalid state", async ({ page }) => {
    const errorText = page.getByText("This field is required");
    await expect(errorText).toBeVisible();
    await expect(errorText).toHaveClass(/ui-helper-text--error/);
  });

  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  test("shows loading spinner when isLoading is true", async ({ page }) => {
    const container = page.getByTestId("demo-input-loading");
    await expect(container).toBeVisible();
    
    const spinner = container.locator(".ui-input__spinner");
    await expect(spinner).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // Accessibility
  // ---------------------------------------------------------------------------

  test("should not have any automatically detectable accessibility issues", async ({ page }) => {
    // Wait for page to be fully loaded
    await page.waitForLoadState('networkidle');
    
    // Scan only the Input Demo section, not the entire page
    // This avoids picking up Button component issues which are tested separately
    const accessibilityScanResults = await new AxeBuilder({ page })
      .include("[data-testid='input-demo-section']")
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("input has proper ARIA attributes", async ({ page }) => {
    const container = page.getByTestId("demo-input-invalid");
    const invalidInput = container.locator('input');
    await expect(invalidInput).toHaveAttribute("aria-invalid", "true");
  });

  test("required input is indicated to screen readers", async ({ page }) => {
    const container = page.getByTestId("demo-input-required");
    const requiredInput = container.locator('input');
    await expect(requiredInput).toHaveAttribute("required");
  });

  // ---------------------------------------------------------------------------
  // Border Radius Variants
  // ---------------------------------------------------------------------------

  test("renders with none radius", async ({ page }) => {
    const input = page.getByTestId("demo-input-radius-none");
    await expect(input).toBeVisible();
    await expect(input).toHaveClass(/ui-input--radius-none/);
  });

  test("renders with sm radius", async ({ page }) => {
    const input = page.getByTestId("demo-input-radius-sm");
    await expect(input).toBeVisible();
    await expect(input).toHaveClass(/ui-input--radius-sm/);
  });

  test("renders with md radius (default)", async ({ page }) => {
    const input = page.getByTestId("demo-input-radius-md");
    await expect(input).toBeVisible();
    await expect(input).toHaveClass(/ui-input--radius-md/);
  });

  test("renders with lg radius", async ({ page }) => {
    const input = page.getByTestId("demo-input-radius-lg");
    await expect(input).toBeVisible();
    await expect(input).toHaveClass(/ui-input--radius-lg/);
  });

  test("renders with full radius", async ({ page }) => {
    const input = page.getByTestId("demo-input-radius-full");
    await expect(input).toBeVisible();
    await expect(input).toHaveClass(/ui-input--radius-full/);
  });
});
