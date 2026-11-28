/**
 * SelectPage - E2E Page Object for the Select demo page (/select).
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export type SelectVariant =
  | "simple"
  | "multiple"
  | "sections"
  | "dynamic"
  | "controlled"
  | "controlled-open";

export class SelectPage {
  readonly page: Page;
  readonly simpleTrigger: Locator;
  readonly listboxes: Locator;
  readonly dynamicListbox: Locator;
  readonly controlledOpenListbox: Locator;
  readonly externalOpenToggle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.simpleTrigger = this.trigger("simple");
    this.listboxes = page.getByRole("listbox");
    this.dynamicListbox = page.getByTestId("demo-select-dynamic").getByRole("listbox");
    this.controlledOpenListbox = page
      .getByTestId("demo-select-controlled-open")
      .getByRole("listbox");
    this.externalOpenToggle = page.getByTestId("demo-external-open-toggle");
  }

  async goto() {
    await gotoWithRetry(this.page, "/select");
    await this.simpleTrigger.waitFor({ state: "visible", timeout: 5000 });
  }

  /** Combobox trigger of a demo variant */
  trigger(variant: SelectVariant): Locator {
    return this.page.getByTestId(`demo-select-${variant}`).getByRole("combobox");
  }

  /** First listbox on the page — several demos can be mounted at once */
  get firstListbox(): Locator {
    return this.listboxes.first();
  }

  /** Option addressed by accessible name, anywhere on the page */
  optionByName(name: string): Locator {
    return this.page.getByRole("option", { name });
  }

  /** Option addressed by accessible name, scoped to the open listbox */
  listboxOptionByName(name: string): Locator {
    return this.listboxes.getByRole("option", { name });
  }

  /** Options of the dynamic demo listbox */
  get dynamicListboxOptions(): Locator {
    return this.dynamicListbox.getByRole("option");
  }

  /** Any element rendered with the given ARIA role — used for generic role assertions */
  byRole(role: "option" | "listbox" | "combobox"): Locator {
    return this.page.getByRole(role);
  }

  /** Section heading inside a grouped listbox (rendered as plain text, no heading role) */
  sectionHeading(name: string): Locator {
    return this.page.getByText(name);
  }

  button(name: string, exact = false): Locator {
    return this.page.getByRole("button", { name, exact });
  }

  async openSelect(variant: SelectVariant) {
    await this.trigger(variant).click();
  }

  async focusTrigger(variant: SelectVariant) {
    await this.trigger(variant).focus();
  }

  async chooseOption(name: string) {
    await this.optionByName(name).click();
  }

  async chooseListboxOption(name: string) {
    await this.listboxOptionByName(name).click();
  }

  async clickButton(name: string, exact = false) {
    await this.button(name, exact).click();
  }

  async clickExternalOpenToggle() {
    await this.externalOpenToggle.click();
  }

  async pressKey(key: string) {
    await this.page.keyboard.press(key);
  }

  /** Press Escape and wait until the dynamic listbox has actually closed */
  async closeDynamicListboxWithEscape() {
    await this.pressKey("Escape");
    await this.dynamicListbox.waitFor({ state: "hidden", timeout: 5000 });
  }
}
