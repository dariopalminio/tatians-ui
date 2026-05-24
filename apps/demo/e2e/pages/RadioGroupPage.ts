import { type Page, type Locator } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class RadioGroupPage {
  readonly page: Page;

  // Playground
  readonly playgroundGroup: Locator;
  readonly monthlyOption: Locator;
  readonly annualOption: Locator;
  readonly lifetimeOption: Locator;

  // Orientation demos
  readonly verticalGroup: Locator;
  readonly horizontalGroup: Locator;

  // State demos
  readonly disabledGroup: Locator;
  readonly readonlyGroup: Locator;
  readonly invalidGroup: Locator;
  readonly renderPropGroup: Locator;

  constructor(page: Page) {
    this.page = page;

    this.playgroundGroup = page.getByTestId("radio-group-demo");
    this.monthlyOption = page.getByTestId("radio-group-demo-monthly");
    this.annualOption = page.getByTestId("radio-group-demo-annual");
    this.lifetimeOption = page.getByTestId("radio-group-demo-lifetime");

    this.verticalGroup = page.getByTestId("radio-group-demo-vertical");
    this.horizontalGroup = page.getByTestId("radio-group-demo-horizontal");

    this.disabledGroup = page.getByTestId("radio-group-demo-disabled");
    this.readonlyGroup = page.getByTestId("radio-group-demo-readonly");
    this.invalidGroup = page.getByTestId("radio-group-demo-invalid");
    this.renderPropGroup = page.getByTestId("radio-group-demo-render-prop");
  }

  async goto() {
    await gotoWithRetry(this.page, "/radio-group");
    await this.monthlyOption.waitFor({ state: "visible", timeout: 5000 });
  }

  getRadioInput(optionLocator: Locator): Locator {
    return optionLocator.getByRole("radio");
  }
}
