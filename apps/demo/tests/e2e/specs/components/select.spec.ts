import { test, expect } from "@playwright/test";
import { gotoWithRetry } from "../../utils/navigation";

/**
 * Select Component E2E — 028-select-component
 *
 * Validates single/multiple selection, static/dynamic options, sections,
 * controlled state and basic keyboard interaction.
 */

test.describe("Select Component (library)", () => {
  test.beforeEach(async ({ page }) => {
    await gotoWithRetry(page, "/select");
  });

  // ---------------------------------------------------------------------------
  // Page render
  // ---------------------------------------------------------------------------

  test("renders the Select demo page @smoke", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "Select", level: 1 })
    ).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // US1: Single selection
  // ---------------------------------------------------------------------------

  test("opens dropdown on trigger click @smoke", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-simple").getByRole("combobox");
    await trigger.click();
    await expect(page.getByRole("listbox").first()).toBeVisible();
  });

  test("selects an option and shows it in trigger @smoke", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-simple").getByRole("combobox");
    await trigger.click();
    await page.getByRole("option", { name: "Mexico" }).click();
    await expect(trigger).toHaveText("Mexico");
  });

  test("closes dropdown after selecting in single mode @smoke", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-simple").getByRole("combobox");
    await trigger.click();
    await page.getByRole("option", { name: "Canada" }).click();
    await expect(page.getByRole("listbox")).not.toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // US1: Multiple selection
  // ---------------------------------------------------------------------------

  test("keeps dropdown open after selecting in multiple mode @core", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-multiple").getByRole("combobox");
    await trigger.click();
    const listbox = page.getByRole("listbox");
    await listbox.getByRole("option", { name: "TypeScript" }).click();
    await expect(listbox).toBeVisible();
  });

  test("shows comma-separated values after multiple selections @core", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-multiple").getByRole("combobox");
    await trigger.click();
    const listbox = page.getByRole("listbox");
    await listbox.getByRole("option", { name: "TypeScript" }).click();
    await listbox.getByRole("option", { name: "Go" }).click();
    await expect(trigger).toContainText("TypeScript");
    await expect(trigger).toContainText("Go");
  });

  // ---------------------------------------------------------------------------
  // US2: Sections
  // ---------------------------------------------------------------------------

  test("renders section headings in dropdown @core", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-sections").getByRole("combobox");
    await trigger.click();
    await expect(page.getByText("Frontend")).toBeVisible();
    await expect(page.getByText("Backend")).toBeVisible();
    await expect(page.getByText("Databases")).toBeVisible();
  });

  test("can select item from section @core", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-sections").getByRole("combobox");
    await trigger.click();
    await page.getByRole("option", { name: "React" }).click();
    await expect(trigger).toHaveText("React");
  });

  // ---------------------------------------------------------------------------
  // US2: Dynamic options
  // ---------------------------------------------------------------------------

  test("renders dynamic options and updates list @core", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-dynamic").getByRole("combobox");
    await trigger.click();
    // Default 3 options
    const listbox = page.getByTestId("demo-select-dynamic").getByRole("listbox");
    await expect(listbox.getByRole("option")).toHaveCount(3);

    // Close listbox before clicking the external count button.
    // Use Escape (now handled via document-level keydown in Select) or click trigger.
    await page.keyboard.press("Escape");
    await expect(listbox).not.toBeVisible();

    // Load 5 options
    await page.getByRole("button", { name: "5 options" }).click();
    await trigger.click();
    await expect(listbox.getByRole("option")).toHaveCount(5);
  });

  test("shows empty state when no dynamic options @core", async ({ page }) => {
    await page.getByRole("button", { name: "Empty" }).click();
    const trigger = page.getByTestId("demo-select-dynamic").getByRole("combobox");
    await trigger.click();
    await expect(page.getByText("No options available")).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // US3: Controlled selection
  // ---------------------------------------------------------------------------

  test("reflects externally set value in trigger @core", async ({ page }) => {
    // Click "active" button — use exact to avoid matching "inactive"
    await page.getByRole("button", { name: "active", exact: true }).click();
    const trigger = page.getByTestId("demo-select-controlled").getByRole("combobox");
    await expect(trigger).toHaveText("Active");
  });

  test("updates trigger when external control changes value @core", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-controlled").getByRole("combobox");
    await page.getByRole("button", { name: "active", exact: true }).click();
    await expect(trigger).toHaveText("Active");
    await page.getByRole("button", { name: "inactive", exact: true }).click();
    await expect(trigger).toHaveText("Inactive");
  });

  // ---------------------------------------------------------------------------
  // US3: Controlled open state
  // ---------------------------------------------------------------------------

  test("opens dropdown via external button in controlled mode @full", async ({ page }) => {
    await page.getByTestId("demo-external-open-toggle").click();
    // Scope to the controlled-open Select to avoid strict-mode violations
    const controlledSelect = page.getByTestId("demo-select-controlled-open");
    await expect(controlledSelect.getByRole("listbox")).toBeVisible();
  });

  test("closes dropdown via external button in controlled mode @full", async ({ page }) => {
    const toggleBtn = page.getByTestId("demo-external-open-toggle");
    const controlledSelect = page.getByTestId("demo-select-controlled-open");
    await toggleBtn.click(); // open
    await expect(controlledSelect.getByRole("listbox")).toBeVisible();
    await toggleBtn.click(); // close
    await expect(controlledSelect.getByRole("listbox")).not.toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // Accessibility
  // ---------------------------------------------------------------------------

  test("trigger has role=combobox and aria-haspopup=listbox @core", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-simple").getByRole("combobox");
    await expect(trigger).toHaveAttribute("aria-haspopup", "listbox");
  });

  test("aria-expanded reflects open state @core", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-simple").getByRole("combobox");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  test("listbox options have role=option @core", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-simple").getByRole("combobox");
    await trigger.click();
    const options = page.getByRole("option");
    await expect(options.first()).toBeVisible();
  });

  test("opens with ArrowDown key @core", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-simple").getByRole("combobox");
    await trigger.focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("listbox")).toBeVisible();
  });

  test("closes listbox with Escape key @core", async ({ page }) => {
    const trigger = page.getByTestId("demo-select-simple").getByRole("combobox");
    await trigger.click();
    await expect(page.getByRole("listbox")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).not.toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  test("Select page is reachable from sidebar @full", async ({ page }) => {
    await gotoWithRetry(page, "/");
    const sidebarToggle = page.getByTestId("sidebar-toggle-btn");
    if (await sidebarToggle.isVisible()) {
      await sidebarToggle.click();
    }
    await page.getByTestId("ui-menu-item-select").click();
    await expect(
      page.getByRole("heading", { name: "Select", level: 1 })
    ).toBeVisible();
  });
});
