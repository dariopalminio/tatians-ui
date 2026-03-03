import { type Page, type Locator } from "@playwright/test";

export class LayoutPage {
  readonly page: Page;

  // Layout components
  readonly appLayout: Locator;
  readonly sidebar: Locator;
  readonly topbar: Locator;
  readonly content: Locator;
  readonly footer: Locator;

  // Sidebar controls
  readonly sidebarCloseButton: Locator;
  readonly sidebarOpenButton: Locator;
  readonly sidebarMobileToggle: Locator;
  readonly floatingDetector: Locator;
  readonly backdrop: Locator;

  // Navigation items
  readonly navLinks: Locator;
  readonly layoutNavLink: Locator;
  readonly themeNavLink: Locator;
  readonly buttonNavLink: Locator;

  // Theme toggle
  readonly themeToggle: Locator;

  constructor(page: Page) {
    this.page = page;

    // Layout structure
    this.appLayout = page.getByTestId("demo-layout");
    this.sidebar = page.getByTestId("main-left-sidebar");
    this.topbar = page.getByTestId("main-topbar");
    this.content = page.getByTestId("main-content");
    this.footer = page.getByTestId("main-footer");

    // Sidebar controls
    this.sidebarCloseButton = this.sidebar.getByTestId("sidebar-close-btn");
    this.sidebarOpenButton = this.topbar.getByTestId("sidebar-open-btn");
    this.sidebarMobileToggle = this.topbar.getByTestId("sidebar-mobile-toggle");
    this.floatingDetector = page.getByTestId("sidebar-floating-detector");
    this.backdrop = page.getByTestId("sidebar-backdrop");

    // Navigation (inside sidebar)
    this.navLinks = this.sidebar.locator('nav a');
    this.layoutNavLink = this.sidebar.locator('nav a[href="/"]');
    this.themeNavLink = this.sidebar.locator('nav a[href="/theme"]');
    this.buttonNavLink = this.sidebar.locator('nav a[href="/button"]');

    // Theme
    this.themeToggle = page.getByTestId("theme-toggle");
  }

  async goto() {
    await this.page.goto("/");
    await this.page.waitForLoadState("networkidle");
  }

  async waitForLayoutReady() {
    await this.appLayout.waitFor({ state: "visible", timeout: 15000 });
    await this.topbar.waitFor({ state: "visible", timeout: 15000 });
    await this.content.waitFor({ state: "visible", timeout: 15000 });
  }

  async openSidebar() {
    await this.sidebarOpenButton.click();
    await this.page.waitForTimeout(400);
  }

  async closeSidebar() {
    await this.sidebarCloseButton.click();
    await this.page.waitForTimeout(400);
  }

  async openMobileDrawer() {
    await this.sidebarMobileToggle.click();
    await this.page.waitForTimeout(400);
  }

  async pressEscape() {
    await this.page.keyboard.press("Escape");
    await this.page.waitForTimeout(400);
  }

  async setViewportSize(width: number, height: number) {
    await this.page.setViewportSize({ width, height });
    await this.page.waitForTimeout(400);
  }

  async isSidebarCollapsed(): Promise<boolean> {
    const classList = await this.sidebar.getAttribute("class") ?? "";
    return classList.includes("ui-sidebar--collapsed");
  }

  async isSidebarOpen(): Promise<boolean> {
    const classList = await this.sidebar.getAttribute("class") ?? "";
    if (classList.includes("ui-sidebar--drawer")) {
      return classList.includes("ui-sidebar--open");
    }
    return !classList.includes("ui-sidebar--collapsed");
  }

  async getSidebarWidth(): Promise<number> {
    const box = await this.sidebar.boundingBox();
    return box?.width ?? 0;
  }

  async getTopbarPosition(): Promise<{ top: number }> {
    const box = await this.topbar.boundingBox();
    return { top: box?.y ?? 0 };
  }
}