import { test, expect } from "@playwright/test";

test.describe("Tooltip Component", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tooltip");
    await page.waitForSelector(".ui-tooltip", { timeout: 5000 });
  });

  // ---------------------------------------------------------------------------
  // Renders
  // ---------------------------------------------------------------------------

  test("tooltip page renders without errors @core", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /tooltip component/i })).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // Hover activation
  // ---------------------------------------------------------------------------

  test("shows tooltip content when hovering a trigger (delay=0) @core", async ({ page }) => {
    // The first ui-tooltip has delay=0 (Placement demo - "Top" button)
    const firstTrigger = page.locator(".ui-tooltip").first();
    await firstTrigger.hover();

    // Tooltip content should appear
    await expect(page.getByRole("tooltip").first()).toBeVisible({ timeout: 2000 });
  });

  test("tooltip content disappears when mouse leaves trigger @core", async ({ page }) => {
    const firstTrigger = page.locator(".ui-tooltip").first();
    await firstTrigger.hover();
    await expect(page.getByRole("tooltip").first()).toBeVisible({ timeout: 2000 });

    // Move mouse away to body
    await page.mouse.move(0, 0);
    await expect(page.getByRole("tooltip").first()).not.toBeVisible({ timeout: 2000 });
  });

  // ---------------------------------------------------------------------------
  // Placement classes
  // ---------------------------------------------------------------------------

  test("top placement tooltip has correct CSS class @full", async ({ page }) => {
    // First tooltip in the Placement demo is "Top"
    const firstWrapper = page.locator(".ui-tooltip").first();
    await firstWrapper.hover();

    const tooltipContent = page.getByRole("tooltip").first();
    await expect(tooltipContent).toBeVisible({ timeout: 2000 });
    await expect(tooltipContent).toHaveClass(/ui-tooltip__content--top/);
  });

  // ---------------------------------------------------------------------------
  // data-testid
  // ---------------------------------------------------------------------------

  test("tooltip content renders with data-testid attribute @core", async ({ page }) => {
    const firstWrapper = page.locator(".ui-tooltip").first();
    await firstWrapper.hover();

    // The first tooltip in demo has default testId="ui-tooltip"
    const content = page.locator("[data-testid$='-content']").first();
    await expect(content).toBeVisible({ timeout: 2000 });
  });

  // ---------------------------------------------------------------------------
  // isDisabled
  // ---------------------------------------------------------------------------

  test("disabled tooltip does not appear on hover @full", async ({ page }) => {
    // The "Disabled" section has isDisabled=true on its tooltip
    const disabledSection = page.getByText("Disabled").last();
    await disabledSection.scrollIntoViewIfNeeded();

    // Find the Tooltip wrapper in the disabled section
    const disabledWrapper = page
      .locator("section")
      .filter({ hasText: "Disabled" })
      .locator(".ui-tooltip")
      .first();

    if (await disabledWrapper.isVisible()) {
      await disabledWrapper.hover();
      // Wait briefly - no tooltip should appear
      await page.waitForTimeout(300);
      const tooltips = page.getByRole("tooltip");
      await expect(tooltips).toHaveCount(0);
    }
  });

  // ---------------------------------------------------------------------------
  // ARIA
  // ---------------------------------------------------------------------------

  test("visible tooltip has role='tooltip' @core", async ({ page }) => {
    const firstWrapper = page.locator(".ui-tooltip").first();
    await firstWrapper.hover();

    const tooltip = page.getByRole("tooltip").first();
    await expect(tooltip).toBeVisible({ timeout: 2000 });
    await expect(tooltip).toHaveAttribute("role", "tooltip");
  });

  test("visible tooltip content has an id attribute @full", async ({ page }) => {
    const firstWrapper = page.locator(".ui-tooltip").first();
    await firstWrapper.hover();

    const tooltip = page.getByRole("tooltip").first();
    await expect(tooltip).toBeVisible({ timeout: 2000 });
    const id = await tooltip.getAttribute("id");
    expect(id).toBeTruthy();
  });

  // ---------------------------------------------------------------------------
  // Escape key
  // ---------------------------------------------------------------------------

  test("pressing Escape closes the tooltip @core", async ({ page }) => {
    const firstWrapper = page.locator(".ui-tooltip").first();
    await firstWrapper.hover();

    await expect(page.getByRole("tooltip").first()).toBeVisible({ timeout: 2000 });

    await page.keyboard.press("Escape");

    await expect(page.getByRole("tooltip").first()).not.toBeVisible({ timeout: 1000 });
  });
});
