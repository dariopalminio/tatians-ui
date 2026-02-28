import { type Page, type Locator } from "@playwright/test";

export class ButtonPage {
  readonly page: Page;
  readonly primaryButton: Locator;
  readonly secondaryButton: Locator;
  readonly dangerButton: Locator;
  readonly smButton: Locator;
  readonly mdButton: Locator;
  readonly lgButton: Locator;
  readonly disabledButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.primaryButton = page.getByTestId("demo-btn-primary");
    this.secondaryButton = page.getByTestId("demo-btn-secondary");
    this.dangerButton = page.getByTestId("demo-btn-danger");
    this.smButton = page.getByTestId("demo-btn-size-sm");
    this.mdButton = page.getByTestId("demo-btn-size-md");
    this.lgButton = page.getByTestId("demo-btn-size-lg");
    this.disabledButton = page.getByTestId("demo-btn-disabled-primary");
  }

  async goto() {
    await this.page.goto("/button");
  }

  getButtonByVariant(variant: string): Locator {
    return this.page.getByTestId(`demo-btn-${variant}`);
  }
}
