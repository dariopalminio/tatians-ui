/**
 * MenuPage - E2E Page Object for the sidebar Menu rendered by the demo shell.
 *
 * The menu is part of the layout, so it is reachable from every demo page.
 */

import { type Locator, type Page } from "@playwright/test";

export class MenuPage {
  readonly page: Page;
  readonly menu: Locator;
  readonly sidebarToggle: Locator;
  /** Demo-only layout mode control: a bare <select> with no accessible label */
  readonly modeSelect: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menu = page.getByTestId("ui-menu");
    this.sidebarToggle = page.getByTestId("sidebar-toggle-btn");
    this.modeSelect = page.locator("#mode-select");
  }

  itemByKey(key: string): Locator {
    return this.page.getByTestId(`ui-menu-item-${key}`);
  }

  toggleByKey(key: string): Locator {
    return this.page.getByTestId(`ui-menu-toggle-${key}`);
  }

  item(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  /** Force the layout into push mode so the sidebar menu is rendered inline */
  async forcePushMode() {
    if ((await this.modeSelect.count()) === 0) return;
    await this.modeSelect.selectOption("push");
    await this.page.waitForFunction(
      () => document.querySelector<HTMLSelectElement>("#mode-select")?.value === "push",
      undefined,
      { timeout: 5000 },
    );
  }

  /** Bring the menu on screen: push mode + open the sidebar when it is collapsed */
  async ensureVisible() {
    await this.forcePushMode();
    if (await this.menu.isVisible()) return;
    if (await this.sidebarToggle.isVisible()) {
      await this.sidebarToggle.click();
    }
    await this.menu.waitFor({ state: "visible", timeout: 5000 });
  }

  /**
   * Expand the sidebar when it is collapsed.
   * sidebar-toggle-btn is always rendered by the Topbar when a sidebar is present
   * (Topbar.tsx:209); it is visible when sidebarOpen=false.
   */
  async openSidebarIfCollapsed() {
    if (!(await this.sidebarToggle.isVisible())) return;
    await this.sidebarToggle.click();
    // Wait until the menu loses the collapsed class (items at depth>0 become available in DOM)
    await this.page
      .locator('[data-testid="ui-menu"]:not(.ui-menu--collapsed)')
      .waitFor({ state: "attached", timeout: 3000 });
  }

  async toggleGroup(key: string) {
    await this.toggleByKey(key).click();
  }

  /**
   * Click a menu item, expanding its parent submenu first when the item is hidden.
   * Strategy: snapshot all collapsed toggle testIds, then for each derive the submenu key
   * and look for the item inside that submenu's ul (items are in DOM even when hidden).
   */
  async expandAndClickItem(testId: string) {
    const item = this.item(testId);

    if (!(await item.isVisible())) {
      const collapsedToggleIds: string[] = await this.page
        .locator('[aria-expanded="false"][data-testid^="ui-menu-toggle-"]')
        .evaluateAll((els) =>
          els.map((el) => el.getAttribute("data-testid") ?? "").filter(Boolean),
        );

      for (const toggleId of collapsedToggleIds) {
        const submenuKey = toggleId.replace("ui-menu-toggle-", "");
        const submenuId = `ui-menu-submenu-${submenuKey}`;
        const itemInsideSubmenu = await this.page
          .locator(`#${submenuId} [data-testid="${testId}"]`)
          .count();

        if (itemInsideSubmenu > 0) {
          await this.page.getByTestId(toggleId).click();
          await item.waitFor({ state: "visible", timeout: 3000 });
          break;
        }
      }
    }

    await item.click();
  }
}
