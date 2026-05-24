import { type Page, type Locator } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class AlertPage {
  readonly page: Page;

  // Color variants
  readonly colorDefault: Locator;
  readonly colorPrimary: Locator;
  readonly colorSecondary: Locator;
  readonly colorSuccess: Locator;
  readonly colorWarning: Locator;
  readonly colorDanger: Locator;

  // Visual variants
  readonly variantSolid: Locator;
  readonly variantBordered: Locator;
  readonly variantFlat: Locator;
  readonly variantFaded: Locator;

  // Radius variants
  readonly radiusNone: Locator;
  readonly radiusSm: Locator;
  readonly radiusMd: Locator;
  readonly radiusLg: Locator;
  readonly radiusFull: Locator;

  // Controlled alerts
  readonly controlled1: Locator;
  readonly controlled2: Locator;
  readonly alertNoClose: Locator;
  readonly customIcon: Locator;

  constructor(page: Page) {
    this.page = page;

    this.colorDefault = page.getByTestId("alert-color-default");
    this.colorPrimary = page.getByTestId("alert-color-primary");
    this.colorSecondary = page.getByTestId("alert-color-secondary");
    this.colorSuccess = page.getByTestId("alert-color-success");
    this.colorWarning = page.getByTestId("alert-color-warning");
    this.colorDanger = page.getByTestId("alert-color-danger");

    this.variantSolid = page.getByTestId("alert-variant-solid");
    this.variantBordered = page.getByTestId("alert-variant-bordered");
    this.variantFlat = page.getByTestId("alert-variant-flat");
    this.variantFaded = page.getByTestId("alert-variant-faded");

    this.radiusNone = page.getByTestId("alert-radius-none");
    this.radiusSm = page.getByTestId("alert-radius-sm");
    this.radiusMd = page.getByTestId("alert-radius-md");
    this.radiusLg = page.getByTestId("alert-radius-lg");
    this.radiusFull = page.getByTestId("alert-radius-full");

    this.controlled1 = page.getByTestId("alert-controlled-1");
    this.controlled2 = page.getByTestId("alert-controlled-2");
    this.alertNoClose = page.getByTestId("alert-no-close");
    this.customIcon = page.getByTestId("alert-custom-icon");
  }

  async goto() {
    await gotoWithRetry(this.page, "/alert");
    await this.colorDefault.waitFor({ state: "visible", timeout: 5000 });
  }

  getCloseButton(alertLocator: Locator): Locator {
    return alertLocator.getByRole("button", { name: "Close" });
  }
}
