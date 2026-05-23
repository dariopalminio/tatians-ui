import { test, expect } from "@playwright/test";
import { gotoWithRetry } from "../../utils/navigation";

/**
 * Link Component E2E — 026-link-component
 *
 * Validates semantic rendering, color/size/underline variants,
 * isExternal, isDisabled, isBlock, polymorphic `as` prop,
 * and demo page navigation.
 */

test.describe("Link Component (library)", () => {
  test.beforeEach(async ({ page }) => {
    await gotoWithRetry(page, "/link");
  });

  // ---------------------------------------------------------------------------
  // Demo page
  // ---------------------------------------------------------------------------

  test("renders the Link demo page @core", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Link", level: 1 })).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // US1: Semantic rendering
  // ---------------------------------------------------------------------------

  test("renders as <a> by default @core", async ({ page }) => {
    const el = page.getByTestId("demo-basic-internal");
    await expect(el).toBeVisible();
    const tagName = await el.evaluate((node) => node.tagName.toLowerCase());
    expect(tagName).toBe("a");
  });

  test("applies base ui-link class @core", async ({ page }) => {
    const el = page.getByTestId("demo-basic-internal");
    await expect(el).toHaveClass(/ui-link/);
  });

  test("renders children text @core", async ({ page }) => {
    await expect(page.getByTestId("demo-basic-internal")).toHaveText("documentación");
  });

  test("sets href attribute on normal link @core", async ({ page }) => {
    const el = page.getByTestId("demo-basic-internal");
    await expect(el).toHaveAttribute("href", "/docs");
  });

  // ---------------------------------------------------------------------------
  // US2: Color variants
  // ---------------------------------------------------------------------------

  test("renders all color variants @full", async ({ page }) => {
    for (const color of ["foreground", "primary", "secondary", "success", "warning", "danger"]) {
      const el = page.getByTestId(`demo-color-${color}`);
      await expect(el).toBeVisible();
      await expect(el).toHaveClass(new RegExp(`ui-link--color-${color}`));
    }
  });

  // ---------------------------------------------------------------------------
  // US2: Size variants
  // ---------------------------------------------------------------------------

  test("renders all size variants @full", async ({ page }) => {
    for (const size of ["sm", "md", "lg"]) {
      const el = page.getByTestId(`demo-size-${size}`);
      await expect(el).toBeVisible();
      await expect(el).toHaveClass(new RegExp(`ui-link--size-${size}`));
    }
  });

  // ---------------------------------------------------------------------------
  // US2: Underline modes
  // ---------------------------------------------------------------------------

  test("renders all underline mode variants @full", async ({ page }) => {
    for (const mode of ["none", "hover", "always", "active", "focus"]) {
      const el = page.getByTestId(`demo-underline-${mode}`);
      await expect(el).toBeVisible();
      await expect(el).toHaveClass(new RegExp(`ui-link--underline-${mode}`));
    }
  });

  // ---------------------------------------------------------------------------
  // US2: isExternal
  // ---------------------------------------------------------------------------

  test("isExternal link has target=_blank and rel=noopener noreferrer @core", async ({ page }) => {
    const el = page.getByTestId("demo-external-valid");
    await expect(el).toHaveAttribute("target", "_blank");
    await expect(el).toHaveAttribute("rel", "noopener noreferrer");
  });

  test("isExternal without href does not set target=_blank @full", async ({ page }) => {
    const el = page.getByTestId("demo-external-no-href");
    await expect(el).not.toHaveAttribute("target", "_blank");
  });

  // ---------------------------------------------------------------------------
  // US2: isDisabled
  // ---------------------------------------------------------------------------

  test("disabled link has aria-disabled and removes href @core", async ({ page }) => {
    const el = page.getByTestId("demo-disabled");
    await expect(el).toHaveAttribute("aria-disabled", "true");
    await expect(el).not.toHaveAttribute("href");
  });

  test("disabled link has ui-link--disabled class @core", async ({ page }) => {
    const el = page.getByTestId("demo-disabled");
    await expect(el).toHaveClass(/ui-link--disabled/);
  });

  test("disabled external link does not open new tab @full", async ({ page }) => {
    const el = page.getByTestId("demo-ext-disabled");
    await expect(el).not.toHaveAttribute("target", "_blank");
    await expect(el).toHaveAttribute("aria-disabled", "true");
  });

  // ---------------------------------------------------------------------------
  // US2: isBlock
  // ---------------------------------------------------------------------------

  test("block link has ui-link--block class @full", async ({ page }) => {
    const el = page.getByTestId("demo-block-1");
    await expect(el).toHaveClass(/ui-link--block/);
  });

  // ---------------------------------------------------------------------------
  // US3: Polymorphic as prop
  // ---------------------------------------------------------------------------

  test("as='span' renders a span element @full", async ({ page }) => {
    const el = page.getByTestId("demo-as-span");
    const tagName = await el.evaluate((node) => node.tagName.toLowerCase());
    expect(tagName).toBe("span");
    await expect(el).toHaveClass(/ui-link/);
  });

  test("as='button' renders a button element @full", async ({ page }) => {
    const el = page.getByTestId("demo-as-button");
    const tagName = await el.evaluate((node) => node.tagName.toLowerCase());
    expect(tagName).toBe("button");
    await expect(el).toHaveClass(/ui-link/);
  });

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  test("Link page is reachable from sidebar menu @full", async ({ page }) => {
    await gotoWithRetry(page, "/");
    const sidebarToggle = page.getByTestId("sidebar-toggle-btn");
    if (await sidebarToggle.isVisible()) {
      await sidebarToggle.click();
    }
    await page.getByTestId("ui-menu-item-link").click();
    await expect(page.getByRole("heading", { name: "Link", level: 1 })).toBeVisible();
  });
});
