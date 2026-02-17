import { type Page, type Locator } from "@playwright/test";

export class IconsPage {
  readonly page: Page;

  // ButtonGroup page (/button-group) locators
  readonly iconOnlyButton: Locator;
  readonly buttonGroupToolbar: Locator;
  readonly buttonGroupDisabled: Locator;

  // MenuBarIcon page (/icons) locators
  readonly menuBarButtonPrimary: Locator;
  readonly menuBarButtonDisabled: Locator;

  constructor(page: Page) {
    this.page = page;
    this.iconOnlyButton = page.getByTestId("demo-group-bold");
    this.buttonGroupToolbar = page.getByTestId("demo-button-group-toolbar");
    this.buttonGroupDisabled = page.getByTestId("demo-button-group-disabled");
    this.menuBarButtonPrimary = page.getByTestId("demo-menubar-btn-primary");
    this.menuBarButtonDisabled = page.getByTestId("demo-menubar-btn-disabled");
  }

  /** Navigate to the ButtonGroup demo page */
  async goto() {
    await this.page.goto("/button-group");
  }

  /** Navigate to the MenuBarIcon / Icons demo page */
  async gotoIcons() {
    await this.page.goto("/icons");
    await this.page.waitForLoadState("networkidle");
  }
}
