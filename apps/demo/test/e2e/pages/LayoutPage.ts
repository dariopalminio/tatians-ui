import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export type SidebarMode = "push" | "overlay" | "icon" | "none";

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
  readonly backdrop: Locator;
  readonly demoOpenSidebarButton: Locator;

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
    // Unified topbar toggle — scoped to topbar to avoid collisions with demo page buttons.
    // aria-label reflects state: "Open sidebar" when closed, "Close sidebar" when open.
    const topbar = page.getByTestId('main-topbar');
    this.sidebarOpenButton = topbar.getByRole('button', { name: 'Open sidebar' });
    this.sidebarIconOpenButton = topbar.getByRole('button', { name: 'Open sidebar' });
    this.sidebarCloseButton = topbar.getByRole('button', { name: 'Close sidebar' });
    this.sidebarMobileToggle = page.getByTestId("sidebar-toggle-btn");
    this.sidebarFloatingDetector = page.getByTestId("sidebar-floating-detector");
    this.requestedModeBadge = page.getByText(/Requested:/);
    this.effectiveModeBadge = page.getByText(/Effective:/);
    this.backdrop = page.getByTestId("ui-sidebar-backdrop");
    this.demoOpenSidebarButton = page.getByTestId("demo-btn-open-sidebar");
  }

  async goto(path = "/layout-page") {
    await gotoWithRetry(this.page, path);
    await this.layout.waitFor({ state: "visible", timeout: 10000 });
  }

  /** Open the layout demo already switched to a given sidebar mode */
  async gotoInMode(mode: SidebarMode, viewport = { width: 1280, height: 900 }) {
    await this.setViewport(viewport.width, viewport.height);
    await this.goto();
    // The mode control is not rendered on narrow viewports
    if (!(await this.modeSelect.isVisible().catch(() => false))) return;
    await this.modeSelect.selectOption(mode);
    await this.requestedMode(mode).waitFor({ state: "visible", timeout: 5000 });
  }

  async setViewport(width: number, height: number) {
    await this.page.setViewportSize({ width, height });
  }

  async selectMode(mode: SidebarMode | string) {
    await this.modeSelect.selectOption(mode);
    // Allow the React state update and the layout transition to settle
    await this.page.waitForTimeout(300);
  }

  requestedMode(mode: string): Locator {
    return this.page.getByText(new RegExp(`Requested: ${mode}`));
  }

  effectiveMode(mode: string): Locator {
    return this.page.getByText(new RegExp(`Effective: ${mode}`));
  }

  menuItemByKey(key: string): Locator {
    return this.page.getByTestId(`ui-menu-item-${key}`);
  }

  menuToggleByKey(key: string): Locator {
    return this.page.getByTestId(`ui-menu-toggle-${key}`);
  }

  /** Text label of a menu item — hidden while the sidebar rail is collapsed */
  menuItemLabel(key: string): Locator {
    return this.page.locator(`[data-testid="ui-menu-item-${key}"] .ui-menu__label`);
  }

  /**
   * Every currently visible "Open sidebar" control, unscoped.
   * Uses the :visible pseudo-class because the assertion is about how many are
   * on screen at once, across topbar and sidebar.
   */
  get visibleOpenSidebarButtons(): Locator {
    return this.page.locator('button[aria-label="Open sidebar"]:visible');
  }

  get overlayResiduals(): Locator {
    return this.page.locator('[data-testid*="overlay"]');
  }

  get sidebarNavElements(): Locator {
    return this.page.locator('[role="navigation"][aria-label*="idebar"]');
  }

  // ── Actions ────────────────────────────────────────────────────────────────

  async hoverSidebarRail() {
    await this.leftSidebar.hover();
  }

  /** Move the pointer to the far top-right, outside the sidebar hover area */
  async moveMouseAwayFromSidebar() {
    await this.page.mouse.move(1200, 20);
  }

  async clickMenuToggle(key: string) {
    await this.menuToggleByKey(key).click();
  }

  /**
   * Dispatch a raw click on a menu item, bypassing Playwright's actionability
   * checks — used to prove that a disabled item ignores the event.
   */
  async dispatchClickOnMenuItem(key: string) {
    await this.menuItemByKey(key).dispatchEvent("click");
  }

  async openSidebarViaTopbar() {
    await this.sidebarOpenButton.waitFor({ state: "visible", timeout: 5000 });
    // dispatchEvent bypasses the CSS transition that can intercept a real click
    await this.sidebarOpenButton.dispatchEvent("click");
  }

  async clickSidebarOpenButton() {
    await this.sidebarOpenButton.click({ force: true });
  }

  /** Focus the topbar close button and activate it from the keyboard */
  async pressKeyOnSidebarCloseButton(key: string) {
    await this.sidebarCloseButton.focus();
    await this.page.keyboard.press(key);
  }

  async clickSidebarToggle() {
    await this.sidebarMobileToggle.waitFor({ state: "visible", timeout: 5000 });
    await this.sidebarMobileToggle.click();
    await this.page.waitForTimeout(500);
  }

  async clickBackdrop() {
    await this.backdrop.click();
    await this.page.waitForTimeout(500);
  }

  async clickDemoOpenSidebarButton() {
    await this.demoOpenSidebarButton.click();
    await this.page.waitForTimeout(250);
  }

  /** Close the push sidebar when it is open, and wait until the layout reflects it */
  async ensurePushSidebarClosed() {
    const isOpen = await this.layout.evaluate((node) =>
      node.classList.contains("ui-app-layout--sidebar-open"),
    );
    if (isOpen) {
      await this.sidebarMobileToggle.click();
    }
    await this.page.waitForFunction(
      () =>
        document
          .querySelector('[data-testid="demo-layout"]')
          ?.classList.contains("ui-app-layout--sidebar-closed") ?? false,
      undefined,
      { timeout: 5000 },
    );
  }

  /** Override the sidebar width token to exercise a custom width */
  async setSidebarWidth(width: number) {
    await this.layout.evaluate((node, w) => {
      (node as HTMLElement).style.setProperty("--ui-sidebar-width", `${w}px`);
    }, width);
  }

  // ── State readers ──────────────────────────────────────────────────────────

  currentUrl(): string {
    return this.page.url();
  }

  async layoutClass(): Promise<string | null> {
    return this.layout.getAttribute("class");
  }

  async sidebarBoundingBox() {
    return this.leftSidebar.boundingBox();
  }

  async contentBoundingBox() {
    return this.mainContent.boundingBox();
  }

  viewportSize() {
    return this.page.viewportSize();
  }

  /** Wait for the layout transition to settle before sampling its geometry */
  async settle(ms = 250) {
    await this.page.waitForTimeout(ms);
  }

  // ── Scrolling ──────────────────────────────────────────────────────────────

  /** Make the main content tall enough to scroll */
  async appendScrollSpacer(height = 2800) {
    await this.mainContent.evaluate((node, px) => {
      const spacer = document.createElement("div");
      spacer.setAttribute("data-testid", "push-scroll-spacer");
      spacer.style.height = `${px}px`;
      spacer.textContent = "scroll spacer";
      (node as HTMLElement).appendChild(spacer);
    }, height);
  }

  /**
   * Scroll every candidate scroll container to the same offset: which one owns
   * the scroll depends on the active layout mode.
   */
  async scrollAllContainersTo(top: number) {
    await this.page.evaluate((y) => window.scrollTo({ top: y, behavior: "auto" }), top);
    await this.mainContent.evaluate((node, y) => {
      (node as HTMLElement).scrollTo({ top: y, behavior: "auto" });
    }, top);
    await this.page.evaluate((y) => {
      const el = document.querySelector<HTMLElement>('[data-testid="main-scroll-area"]');
      if (el) el.scrollTop = y;
    }, top);
  }

  /** Largest scroll offset across the candidate scroll containers */
  async effectiveScroll(): Promise<number> {
    const [windowScroll, contentScroll, scrollAreaScroll] = await Promise.all([
      this.page.evaluate(() => window.scrollY),
      this.mainContent.evaluate((node) => (node as HTMLElement).scrollTop),
      this.page.evaluate(() => {
        const el = document.querySelector<HTMLElement>('[data-testid="main-scroll-area"]');
        return el ? el.scrollTop : 0;
      }),
    ]);
    return Math.max(windowScroll, contentScroll, scrollAreaScroll);
  }

  /** Wait until the content has really scrolled past a threshold */
  async waitForScrollBeyond(threshold: number, timeout = 3000) {
    await this.page.waitForFunction(
      (min) => {
        const content = document.querySelector<HTMLElement>('[data-testid="main-content"]');
        const scrollArea = document.querySelector<HTMLElement>('[data-testid="main-scroll-area"]');
        return (
          Math.max(window.scrollY, content?.scrollTop ?? 0, scrollArea?.scrollTop ?? 0) > min
        );
      },
      threshold,
      { timeout },
    );
  }
}
