import { test, expect } from "@playwright/test";
import { gotoWithRetry } from "../../utils/navigation";

/**
 * Code Component E2E — 025-code-component
 *
 * Validates inline rendering, radius variants, special characters and
 * demo page navigation from the library in the demo app.
 */

test.describe("Code Component (library)", () => {
  test.beforeEach(async ({ page }) => {
    await gotoWithRetry(page, "/code");
  });

  // ---------------------------------------------------------------------------
  // US3: Demo page navigation
  // ---------------------------------------------------------------------------

  test("renders the Code demo page @core", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Code", level: 1 })).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // US1: Inline render
  // ---------------------------------------------------------------------------

  test("renders inline code elements with correct tag @core", async ({ page }) => {
    const el = page.getByTestId("demo-install");
    await expect(el).toBeVisible();
    await expect(el).toHaveText("npm install @tatians-react-ui-lib/ui");
    // Verify it's a <code> element
    const tagName = await el.evaluate((node) => node.tagName.toLowerCase());
    expect(tagName).toBe("code");
  });

  test("applies base ui-code class @core", async ({ page }) => {
    const el = page.getByTestId("demo-install");
    await expect(el).toHaveClass(/ui-code/);
  });

  test("renders special characters as literal text @core", async ({ page }) => {
    await expect(page.getByTestId("demo-special-obj")).toContainText("{ key: 'value', count: 42 }");
    await expect(page.getByTestId("demo-special-jsx")).toContainText("<Component");
    await expect(page.getByTestId("demo-special-arrow")).toContainText("(x) => x * 2");
  });

  test("renders empty Code without error @core", async ({ page }) => {
    await expect(page.getByTestId("demo-empty")).toBeVisible();
  });

  test("renders multiple inline instances independently @full", async ({ page }) => {
    await expect(page.getByTestId("demo-multi-1")).toHaveText("Card");
    await expect(page.getByTestId("demo-multi-2")).toHaveText("CardHeader");
    await expect(page.getByTestId("demo-multi-3")).toHaveText("CardBody");
    await expect(page.getByTestId("demo-multi-4")).toHaveText("CardFooter");
  });

  // ---------------------------------------------------------------------------
  // US2: Radius variants
  // ---------------------------------------------------------------------------

  test("applies radius-md class by default @core", async ({ page }) => {
    const el = page.getByTestId("demo-install");
    await expect(el).toHaveAttribute("data-radius", "md");
    await expect(el).toHaveClass(/ui-code--radius-md/);
  });

  test("renders all radius variants with correct data-radius @full", async ({ page }) => {
    for (const r of ["none", "sm", "md", "lg", "full"]) {
      const el = page.getByTestId(`demo-radius-${r}`);
      await expect(el).toBeVisible();
      await expect(el).toHaveAttribute("data-radius", r);
      await expect(el).toHaveClass(new RegExp(`ui-code--radius-${r}`));
    }
  });

  // ---------------------------------------------------------------------------
  // US3: Navigation (2-click flow)
  // ---------------------------------------------------------------------------

  test("Code page is reachable from sidebar menu in 1 click @full", async ({ page }) => {
    await gotoWithRetry(page, "/");
    const sidebarToggle = page.getByTestId("sidebar-toggle-btn");
    if (await sidebarToggle.isVisible()) {
      await sidebarToggle.click();
    }
    await page.getByTestId("ui-menu-item-code").click();
    await expect(page.getByRole("heading", { name: "Code", level: 1 })).toBeVisible();
  });
});
