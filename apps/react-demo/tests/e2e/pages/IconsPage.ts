import { type Page, type Locator } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class IconsPage {
  readonly page: Page;

  // ButtonGroup page (/button-group) locators
  readonly iconOnlyButton: Locator;
  readonly buttonGroupToolbar: Locator;
  readonly buttonGroupDisabled: Locator;

  // MenuBarIcon page (/icons) locators
  readonly menuBarButtonPrimary: Locator;
  readonly menuBarButtonDisabled: Locator;

  // Icons page — library grid
  readonly iconLibraryGrid: Locator;
  readonly menubarStandaloneSection: Locator;
  readonly iconOutline: Locator;
  readonly iconFilled: Locator;

  // Icons page — size variants
  readonly menuBarIcon16: Locator;
  readonly menuBarIcon24: Locator;
  readonly menuBarIcon32: Locator;
  readonly menuBarIcon48: Locator;

  // Icons page — color swatches
  readonly menuBarIconBlack: Locator;
  readonly menuBarIconBlue: Locator;
  readonly menuBarIconRed: Locator;
  readonly menuBarIconGreen: Locator;
  readonly menuBarIconYellow: Locator;

  // Icons page — buttons with icons
  readonly menubarButtonSection: Locator;
  readonly menubarBtnSecondary: Locator;
  readonly menubarBtnDanger: Locator;
  readonly menubarBtnSuccess: Locator;
  readonly menubarIconDisabled: Locator;

  constructor(page: Page) {
    this.page = page;
    this.iconOnlyButton = page.getByTestId("demo-group-bold");
    this.buttonGroupToolbar = page.getByTestId("demo-button-group-toolbar");
    this.buttonGroupDisabled = page.getByTestId("demo-button-group-disabled");
    this.menuBarButtonPrimary = page.getByTestId("demo-menubar-btn-primary");
    this.menuBarButtonDisabled = page.getByTestId("demo-menubar-btn-disabled");

    this.iconLibraryGrid = page.getByTestId("library-icons-small-demo");
    this.menubarStandaloneSection = page.getByTestId("menubar-icon-standalone-demo");
    this.iconOutline = page.getByTestId("icon-outline");
    this.iconFilled = page.getByTestId("icon-filled");

    this.menuBarIcon16 = page.getByTestId("menu-bar-icon-16");
    this.menuBarIcon24 = page.getByTestId("menu-bar-icon-24");
    this.menuBarIcon32 = page.getByTestId("menu-bar-icon-32");
    this.menuBarIcon48 = page.getByTestId("menu-bar-icon-48");

    this.menuBarIconBlack = page.getByTestId("menu-bar-icon-black");
    this.menuBarIconBlue = page.getByTestId("menu-bar-icon-blue");
    this.menuBarIconRed = page.getByTestId("menu-bar-icon-red");
    this.menuBarIconGreen = page.getByTestId("menu-bar-icon-green");
    this.menuBarIconYellow = page.getByTestId("menu-bar-icon-yellow");

    this.menubarButtonSection = page.getByTestId("menubar-icon-button-demo");
    this.menubarBtnSecondary = page.getByTestId("demo-menubar-btn-secondary");
    this.menubarBtnDanger = page.getByTestId("demo-menubar-btn-danger");
    this.menubarBtnSuccess = page.getByTestId("demo-menubar-btn-success");
    this.menubarIconDisabled = page.getByTestId("demo-menubar-icon-disabled");
  }

  /** Navigate to the ButtonGroup demo page */
  async goto() {
    await gotoWithRetry(this.page, "/button-group");
    await this.iconOnlyButton.waitFor({ state: "visible", timeout: 5000 });
  }

  /** Navigate to the MenuBarIcon / Icons demo page */
  async gotoIcons() {
    await gotoWithRetry(this.page, "/icons");
    await this.iconLibraryGrid.waitFor({ state: "visible", timeout: 5000 });
  }

  /** Send a key to the focused element */
  async pressKey(key: string) {
    await this.page.keyboard.press(key);
  }

  /** Let the click handler registered in the previous step run before reading its counter */
  async settle(ms: number) {
    await this.page.waitForTimeout(ms);
  }
}
