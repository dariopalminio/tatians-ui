import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class LayoutPage {
  readonly page: Page;
  readonly layout: Locator;
  readonly leftSidebar: Locator;
  readonly mainContent: Locator;
  readonly topbar: Locator;
  readonly footer: Locator;
  readonly modeSelect: Locator;
  readonly sidebarOpenButton: Locator;
  readonly sidebarIconOpenButton: Locator;
  readonly sidebarCloseButton: Locator;
  readonly sidebarMobileToggle: Locator;
  readonly sidebarFloatingDetector: Locator;
  readonly requestedModeBadge: Locator;
  readonly effectiveModeBadge: Locator;

  readonly scrollArea: Locator;

  constructor(page: Page) {
    this.page = page;
    this.layout = page.getByTestId("demo-layout");
    this.leftSidebar = page.getByTestId("main-left-sidebar");
    this.mainContent = page.getByTestId("main-content");
    this.scrollArea = page.getByTestId("main-scroll-area");
    this.topbar = page.getByTestId("main-topbar");
    this.footer = page.getByTestId("main-footer");
    this.modeSelect = page.locator("#mode-select");
    // Feature 019: Updated testId to match Topbar component
    this.sidebarOpenButton = page.getByTestId("sidebar-toggle-open");
    this.sidebarIconOpenButton = page.getByTestId("sidebar-icon-open-btn");
    this.sidebarCloseButton = page.getByTestId("sidebar-close-btn");
    this.sidebarMobileToggle = page.getByTestId("sidebar-mobile-toggle");
    this.sidebarFloatingDetector = page.getByTestId("sidebar-floating-detector");
    this.requestedModeBadge = page.getByText(/Requested:/);
    this.effectiveModeBadge = page.getByText(/Effective:/);
  }

  async goto(path = "/") {
    await gotoWithRetry(this.page, path);
    await this.layout.waitFor({ state: "visible", timeout: 10000 });
  }

  async selectMode(mode: "push" | "overlay" | "icon" | "none") {
    await this.modeSelect.selectOption(mode);
  }

  menuItemByKey(key: string): Locator {
    return this.page.getByTestId(`ui-menu-item-${key}`);
  }

  async hoverSidebarRail() {
    await this.leftSidebar.hover();
  }
}
