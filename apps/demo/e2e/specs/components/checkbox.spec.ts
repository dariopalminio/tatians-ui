import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Checkbox Component", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/checkbox");
  });

  test("renders interactable checkbox", async ({ page }) => {
    const checkbox = page.getByRole("checkbox", { name: "Interactive Checkbox" });
    await expect(checkbox).toBeVisible();
    await expect(checkbox).not.toBeChecked();

    // Click to check
    await checkbox.click();
    await expect(checkbox).toBeChecked();

    // Click to uncheck
    await checkbox.click();
    await expect(checkbox).not.toBeChecked();
  });

  test("toggles on Space key press", async ({ page }) => {
    const checkbox = page.getByRole("checkbox", { name: "Interactive Checkbox" });
    
    // Focus and press Space
    await checkbox.focus();
    await page.keyboard.press("Space");
    await expect(checkbox).toBeChecked();

    // Press Space again
    await page.keyboard.press("Space");
    await expect(checkbox).not.toBeChecked();
  });

  test("disabled checkbox is not interactable", async ({ page }) => {
    // There is a "Disabled Unchecked" checkbox in the States section
    const checkbox = page.getByRole("checkbox", { name: "Disabled Unchecked" });
    
    await expect(checkbox).toBeVisible();
    await expect(checkbox).toBeDisabled();
    
    // Playwright's click() checks for interactability and would fail/timeout
    // So we use force: true to simulate a click that ignores checks, 
    // but the checkbox state should NOT change because of the 'disabled' attribute on input
    await checkbox.click({ force: true });
    await expect(checkbox).not.toBeChecked();
  });

  test("renders size variants", async ({ page }) => {
    await expect(page.getByRole("checkbox", { name: "Small (16px)" })).toBeVisible();
    await expect(page.getByRole("checkbox", { name: "Medium (20px)" })).toBeVisible();
    await expect(page.getByRole("checkbox", { name: "Large (24px)" })).toBeVisible();
  });

  test("renders checked state with colors", async ({ page }) => {
    const primaryCheckbox = page.getByRole("checkbox", { name: "Primary" });
    await expect(primaryCheckbox).toBeChecked();
    // Visual validation would be snapshot testing, but here we just check functional state
  });

  test("renders line-through style when checked", async ({ page }) => {
    // Enable line-through via the playground control
    const lineThroughToggle = page.getByLabel("Line Through");
    await lineThroughToggle.check();

    const checkbox = page.getByRole("checkbox", { name: "Interactive Checkbox" });
    await checkbox.check();

    const label = page.getByText("Interactive Checkbox");
    await expect(label).toHaveCSS("text-decoration-line", "line-through");
  });

  test("should not have accessibility violations", async ({ page }) => {
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
});
