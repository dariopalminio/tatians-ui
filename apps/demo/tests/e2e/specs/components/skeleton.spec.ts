import { test, expect } from "@playwright/test";
import { gotoWithRetry } from "../../utils/navigation";

/**
 * Skeleton Component E2E — 024-skeleton-component
 *
 * Validates loading state, content reveal, data-loaded attribute and
 * consumption from the library in the demo app.
 */

test.describe("Skeleton Component (library)", () => {
  test.beforeEach(async ({ page }) => {
    await gotoWithRetry(page, "/skeleton");
  });

  // ---------------------------------------------------------------------------
  // US1: Loading state & data-loaded
  // ---------------------------------------------------------------------------

  test("renders the skeleton page @core", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Skeleton", level: 1 })).toBeVisible();
  });

  test("skeleton placeholder is visible while loading @core", async ({ page }) => {
    const sk = page.getByTestId("sk-title-loading");
    await expect(sk).toBeVisible();
    await expect(sk).toHaveAttribute("data-loaded", "false");
    await expect(sk).toHaveClass(/ui-skeleton--loading/);
  });

  test("skeleton without children shows placeholder @core", async ({ page }) => {
    const sk = page.getByTestId("sk-no-children-rect");
    await expect(sk).toBeVisible();
    await expect(sk).toHaveAttribute("data-loaded", "false");
  });

  test("loaded skeleton reveals content and removes loading class @core", async ({ page }) => {
    const sk = page.getByTestId("sk-title-loaded");
    await expect(sk).toHaveAttribute("data-loaded", "true");
    await expect(sk).not.toHaveClass(/ui-skeleton--loading/);
    await expect(sk.getByText("Tatians UI Library")).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // US1: Toggle — loading → loaded transition
  // ---------------------------------------------------------------------------

  test("toggles loading state on button click @core", async ({ page }) => {
    const btn = page.getByTestId("btn-toggle-1");
    const avatar = page.getByTestId("sk-avatar");

    // Initially loading
    await expect(avatar).toHaveAttribute("data-loaded", "false");

    // Load
    await btn.click();
    await expect(avatar).toHaveAttribute("data-loaded", "true");
    await expect(avatar).not.toHaveClass(/ui-skeleton--loading/);

    // Reset
    await btn.click();
    await expect(avatar).toHaveAttribute("data-loaded", "false");
    await expect(avatar).toHaveClass(/ui-skeleton--loading/);
  });

  // ---------------------------------------------------------------------------
  // US2: Multiple independent instances
  // ---------------------------------------------------------------------------

  test("multiple skeleton instances operate independently @full", async ({ page }) => {
    const btnCol1 = page.getByTestId("btn-toggle-col1");
    const btnCol2 = page.getByTestId("btn-toggle-col2");
    const sk1 = page.getByTestId("sk-multi-1");
    const sk2 = page.getByTestId("sk-multi-2");
    const sk3 = page.getByTestId("sk-multi-3");

    // Initially all loading
    await expect(sk1).toHaveAttribute("data-loaded", "false");
    await expect(sk2).toHaveAttribute("data-loaded", "false");
    await expect(sk3).toHaveAttribute("data-loaded", "false");

    // Load col 1 only
    await btnCol1.click();
    await expect(sk1).toHaveAttribute("data-loaded", "true");
    await expect(sk2).toHaveAttribute("data-loaded", "false");
    await expect(sk3).toHaveAttribute("data-loaded", "false");

    // Load col 2 as well
    await btnCol2.click();
    await expect(sk1).toHaveAttribute("data-loaded", "true");
    await expect(sk2).toHaveAttribute("data-loaded", "true");
    await expect(sk3).toHaveAttribute("data-loaded", "false");
  });

  // ---------------------------------------------------------------------------
  // US3: Consumption from library — Hero section
  // ---------------------------------------------------------------------------

  test("Hero uses Skeleton from library (data-loaded present) @full", async ({ page }) => {
    await gotoWithRetry(page, "/home");
    // The Hero renders Skeleton elements with data-loaded attribute from the library
    const skeletons = page.locator("[data-loaded]");
    const count = await skeletons.count();
    expect(count).toBeGreaterThan(0);
  });

  test("Hero skeleton auto-reveals content after delay @full", async ({ page }) => {
    await gotoWithRetry(page, "/home");
    // Wait for the 2000ms auto-load timer in Hero
    await page.waitForTimeout(2500);
    const loaded = page.locator("[data-loaded='true']");
    await expect(loaded.first()).toBeVisible();
  });
});
