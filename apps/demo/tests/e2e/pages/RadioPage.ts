import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class RadioPage {
  readonly page: Page;
  readonly root: Locator;
  readonly heading: Locator;
  readonly monthlyRadioRoot: Locator;
  readonly monthlyRadio: Locator;
  readonly annualRadioRoot: Locator;
  readonly annualRadio: Locator;
  readonly lifetimeRadioRoot: Locator;
  readonly lifetimeRadio: Locator;
  readonly selectedValue: Locator;
  readonly disabledToggle: Locator;
  readonly readOnlyToggle: Locator;
  readonly invalidToggle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.root = page.getByTestId("radio-page");
    this.heading = page.getByRole("heading", { name: "Radio Component" });
    this.monthlyRadioRoot = page.getByTestId("radio-demo-monthly");
    this.monthlyRadio = this.monthlyRadioRoot.getByRole("radio");
    this.annualRadioRoot = page.getByTestId("radio-demo-annual");
    this.annualRadio = this.annualRadioRoot.getByRole("radio");
    this.lifetimeRadioRoot = page.getByTestId("radio-demo-lifetime");
    this.lifetimeRadio = this.lifetimeRadioRoot.getByRole("radio");
    this.selectedValue = page.getByTestId("radio-demo-selected-value");
    this.disabledToggle = page.getByTestId("radio-demo-control-disabled");
    this.readOnlyToggle = page.getByTestId("radio-demo-control-readonly");
    this.invalidToggle = page.getByTestId("radio-demo-control-invalid");
  }

  async goto() {
    await gotoWithRetry(this.page, "/radio");
    await this.monthlyRadio.waitFor({ state: "visible", timeout: 5000 });
  }

  async selectPlan(plan: "monthly" | "annual" | "lifetime") {
    switch (plan) {
      case "monthly":
        await this.monthlyRadio.click();
        break;
      case "annual":
        await this.annualRadio.click();
        break;
      case "lifetime":
        await this.lifetimeRadio.click();
        break;
    }
  }

  async setDisabled(disabled: boolean) {
    if ((await this.disabledToggle.isChecked()) !== disabled) {
      await this.disabledToggle.click();
    }
  }

  async setReadOnly(readOnly: boolean) {
    if ((await this.readOnlyToggle.isChecked()) !== readOnly) {
      await this.readOnlyToggle.click();
    }
  }

  async setInvalid(invalid: boolean) {
    if ((await this.invalidToggle.isChecked()) !== invalid) {
      await this.invalidToggle.click();
    }
  }
}