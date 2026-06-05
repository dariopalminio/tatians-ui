import { type Page, type Locator } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class SwitchPage {
  readonly page: Page;

  // Default switch — starts off (defaultSelected=false), label "Enable notifications"
  readonly defaultSwitch: Locator;
  readonly defaultSwitchControl: Locator;

  // Pre-checked switch — starts on (defaultSelected=true), label "Dark mode"
  readonly checkedSwitch: Locator;
  readonly checkedSwitchControl: Locator;

  // Disabled switch — off state (isDisabled=true, no defaultSelected)
  readonly disabledOffSwitch: Locator;
  readonly disabledOffControl: Locator;

  constructor(page: Page) {
    this.page = page;

    this.defaultSwitch = page.getByTestId("switch-demo-default");
    this.defaultSwitchControl = this.defaultSwitch.getByRole("switch");

    this.checkedSwitch = page.getByTestId("switch-demo-checked");
    this.checkedSwitchControl = this.checkedSwitch.getByRole("switch");

    this.disabledOffSwitch = page.getByTestId("switch-demo-disabled-off");
    this.disabledOffControl = this.disabledOffSwitch.getByRole("switch");
  }

  async goto() {
    await gotoWithRetry(this.page, "/switch");
    await this.defaultSwitch.waitFor({ state: "visible", timeout: 5000 });
  }

  async clickDefaultSwitch() {
    await this.defaultSwitchControl.click();
  }

  async focusAndPressSpace(control: Locator) {
    await control.focus();
    await this.page.keyboard.press("Space");
  }
}
