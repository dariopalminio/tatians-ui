import { test, expect, type Page } from "@playwright/test";
import { gotoWithRetry } from "../../utils/navigation";

async function forcePushMode(page: Page) {
  const modeSelect = page.locator('#mode-select');

  if ((await modeSelect.count()) === 0) {
    return;
  }

  await modeSelect.selectOption('push');
  await expect(modeSelect).toHaveValue('push');
}

async function ensureMenuVisible(page: Page) {
  const menu = page.getByTestId("ui-menu");

  await forcePushMode(page);

  if (await menu.isVisible()) {
    return;
  }

  const sidebarToggle = page.getByTestId("sidebar-toggle-btn");

  if (await sidebarToggle.isVisible()) {
    await sidebarToggle.click();
  }

  await expect(menu).toBeVisible();
}

test.describe("Menu component", () => {
  test("renders menu in sidebar and supports expand/collapse @smoke", async ({ page }) => {
    await gotoWithRetry(page, "/");

    await ensureMenuVisible(page);
    await expect(page.getByTestId("ui-menu")).toBeVisible();
    await expect(page.getByTestId("ui-menu-item-layout")).toBeVisible();

    const toggle = page.getByTestId("ui-menu-toggle-components");
    await toggle.click();

    await expect(page.getByTestId("ui-menu-item-button")).toBeVisible();
  });

  test("supports data-testid contract @core", async ({ page }) => {
    await gotoWithRetry(page, "/");

    await ensureMenuVisible(page);
    await expect(page.getByTestId("ui-menu")).toBeVisible();
    await expect(page.getByTestId("ui-menu-toggle-components")).toBeVisible();
    await expect(page.getByTestId("ui-menu-item-layout")).toBeVisible();
  });
});
