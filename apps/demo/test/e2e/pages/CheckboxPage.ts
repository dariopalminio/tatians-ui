import { type Page, type Locator } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class CheckboxPage {
  readonly page: Page;

  // Interactive playground
  readonly interactiveCheckbox: Locator;
  /** Texto de la etiqueta del checkbox interactivo — es donde aplica lineThrough */
  readonly interactiveCheckboxLabel: Locator;
  readonly disableToggle: Locator;
  readonly lineThroughToggle: Locator;

  // Size variants
  readonly smallCheckbox: Locator;
  readonly mediumCheckbox: Locator;
  readonly largeCheckbox: Locator;

  // Color variants (Primary is the one typically tested)
  readonly primaryColorCheckbox: Locator;

  // States
  readonly disabledUncheckedCheckbox: Locator;
  readonly disabledCheckedCheckbox: Locator;

  constructor(page: Page) {
    this.page = page;

    // Interactive playground - uses testId
    this.interactiveCheckbox = page.getByTestId("checkbox-demo-interactive");
    this.interactiveCheckboxLabel = this.interactiveCheckbox.getByText("Interactive Checkbox");

    // Controls below interactive checkbox - now use testIds
    this.disableToggle = page.getByTestId("checkbox-demo-control-disable");
    this.lineThroughToggle = page.getByTestId("checkbox-demo-control-line-through");

    // Size variants - use testIds
    this.smallCheckbox = page.getByTestId("checkbox-demo-size-sm");
    this.mediumCheckbox = page.getByTestId("checkbox-demo-size-md");
    this.largeCheckbox = page.getByTestId("checkbox-demo-size-lg");

    // Color variant (Primary)
    this.primaryColorCheckbox = page.getByTestId("checkbox-demo-color-primary");

    // States
    this.disabledUncheckedCheckbox = page.getByTestId("checkbox-demo-state-disabled-unchecked");
    this.disabledCheckedCheckbox = page.getByTestId("checkbox-demo-state-disabled-checked");
  }

  async goto() {
    await gotoWithRetry(this.page, "/checkbox");
    await this.interactiveCheckbox.waitFor({ state: "visible", timeout: 5000 });
  }

  async toggleInteractiveCheckbox() {
    await this.interactiveCheckbox.click();
  }

  async focusAndPressSpace(checkbox: Locator) {
    const input = checkbox.locator('input[type="checkbox"]');
    await input.focus();
    await this.page.keyboard.press("Space");
  }

  async enableDisable() {
    await this.disableToggle.check();
  }

  async enableLineThrough() {
    await this.lineThroughToggle.check();
  }

  async checkboxByTestId(testId: string): Promise<Locator> {
    return this.page.getByTestId(testId);
  }
}

