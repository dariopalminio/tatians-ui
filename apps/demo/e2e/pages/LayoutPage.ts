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

  // Feature 008: Floating mode controls
  readonly floatingModeCheckbox: Locator;
  readonly floatingIndicator: Locator;
  readonly floatingStatusText: Locator;
  readonly floatingBackdrop: Locator;
  readonly floatingPinnedIndicator: Locator;

  // Feature 009: Open Type control
  readonly openTypeCheckbox: Locator;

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

    // Feature 008: Floating mode
    this.floatingModeCheckbox = page.getByTestId("floating-mode-checkbox");
    this.floatingIndicator = this.topbar.locator('span[title="Sidebar is currently in floating preview mode"]');
    this.floatingStatusText = page.locator('dt:has-text("Floating Active:")');
    this.floatingBackdrop = page.getByTestId("sidebar-floating-backdrop");
    this.floatingPinnedIndicator = this.topbar.locator('span[title="Sidebar is pinned in floating mode (click-opened)"]');

    // Feature 009: Open Type control
    this.openTypeCheckbox = page.getByTestId("open-type-checkbox");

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

  async toggleFloatingMode() {
    await this.floatingModeCheckbox.click();
  }

  /**
   * Trigger floating mode by hovering the "Open sidebar" button in the Topbar.
   * This button has onMouseEnter/onMouseLeave handlers connected to
   * the useSidebarFloating hook, making it the reliable hover target.
   */
  async hoverFloatingDetector() {
    await this.sidebarOpenButton.hover();
    // Wait for hoverOpenDelay (150ms) + buffer
    await this.page.waitForTimeout(400);
  }

  async hoverSidebar() {
    await this.sidebar.hover({ position: { x: 30, y: 200 }, force: true });
    await this.page.waitForTimeout(250);
  }

  async unhoverSidebar() {
    // Move mouse far from sidebar to trigger mouseLeave.
    // Don't hover on content because the floating backdrop may cover it.
    await this.page.mouse.move(900, 400);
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

  async isSidebarFloating(): Promise<boolean> {
    const classList = await this.sidebar.getAttribute("class") ?? "";
    return classList.includes("ui-sidebar--floating");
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