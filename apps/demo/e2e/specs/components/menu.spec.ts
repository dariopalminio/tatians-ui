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

  const openButton = page.getByTestId("sidebar-toggle-open");
  const mobileToggle = page.getByTestId("sidebar-mobile-toggle");

  if (await openButton.isVisible()) {
    await openButton.click();
  } else if (await mobileToggle.isVisible()) {
    await mobileToggle.click();
  }

  await expect(menu).toBeVisible();
}

test.describe("Menu component", () => {
  test("renders menu in sidebar and supports expand/collapse", async ({ page }) => {
    await gotoWithRetry(page, "/");

    await ensureMenuVisible(page);
    await expect(page.getByTestId("ui-menu")).toBeVisible();
    await expect(page.getByTestId("ui-menu-item-layout")).toBeVisible();

    const toggle = page.getByTestId("ui-menu-toggle-components");
    await toggle.click();

    await expect(page.getByTestId("ui-menu-item-button")).toBeVisible();
  });

  test("supports data-testid contract", async ({ page }) => {
    await gotoWithRetry(page, "/");

    await ensureMenuVisible(page);
    await expect(page.getByTestId("ui-menu")).toBeVisible();
    await expect(page.getByTestId("ui-menu-toggle-components")).toBeVisible();
    await expect(page.getByTestId("ui-menu-item-layout")).toBeVisible();
  });
});
