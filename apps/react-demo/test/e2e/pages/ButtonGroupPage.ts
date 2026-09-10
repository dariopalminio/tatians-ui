import { type Page, type Locator } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class ButtonGroupPage {
  readonly page: Page;

  // Text button group
  readonly textGroupContainer: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly deleteButton: Locator;

  // Icon-only toolbar
  readonly toolbarGroup: Locator;
  readonly boldButton: Locator;
  readonly italicButton: Locator;
  readonly underlineButton: Locator;

  // Alignment toolbar
  readonly alignmentGroup: Locator;
  readonly alignLeft: Locator;
  readonly alignCenter: Locator;
  readonly alignRight: Locator;

  // Disabled state
  readonly disabledGroupContainer: Locator;
  readonly disabledBoldButton: Locator;

  // Mixed sizes
  readonly mixedSizesGroup: Locator;
  readonly smallButton: Locator;
  readonly mediumButton: Locator;
  readonly largeButton: Locator;

  // Mixed colors
  readonly mixedColorsGroup: Locator;
  readonly colorPrimaryButton: Locator;
  readonly colorSecondaryButton: Locator;
  readonly colorDangerButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.textGroupContainer = page.getByTestId("button-group-text-demo");
    this.saveButton = page.getByTestId("demo-group-save");
    this.cancelButton = page.getByTestId("demo-group-cancel");
    this.deleteButton = page.getByTestId("demo-group-delete");

    this.toolbarGroup = page.getByTestId("demo-button-group-toolbar");
    this.boldButton = page.getByTestId("demo-group-bold");
    this.italicButton = page.getByTestId("demo-group-italic");
    this.underlineButton = page.getByTestId("demo-group-underline");

    this.alignmentGroup = page.getByTestId("demo-button-group-alignment");
    this.alignLeft = page.getByTestId("demo-group-align-left");
    this.alignCenter = page.getByTestId("demo-group-align-center");
    this.alignRight = page.getByTestId("demo-group-align-right");

    this.disabledGroupContainer = page.getByTestId("demo-group-disabled");
    this.disabledBoldButton = page.getByTestId("demo-button-group-disabled");

    this.mixedSizesGroup = page.getByTestId("demo-button-group-mixed-sizes");
    this.smallButton = page.getByTestId("demo-button-grouped-small");
    this.mediumButton = page.getByTestId("demo-button-grouped-medium");
    this.largeButton = page.getByTestId("demo-button-grouped-large");

    this.mixedColorsGroup = page.getByTestId("demo-button-group-mixed-colors");
    this.colorPrimaryButton = page.getByTestId("demo-button-grouped-color-primary");
    this.colorSecondaryButton = page.getByTestId("demo-button-grouped-color-secondary");
    this.colorDangerButton = page.getByTestId("demo-button-grouped-color-danger");
  }

  async goto() {
    await gotoWithRetry(this.page, "/button-group");
    await this.saveButton.waitFor({ state: "visible", timeout: 5000 });
  }
}
