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

  // ── FEAT-027: size variants ─────────────────────────────────────────────────
  // size="small" — track 28×16px, thumb 12×12px, label "Compact mode"
  readonly smallSwitch: Locator;
  readonly smallSwitchControl: Locator;

  // size="medium" (explicit default) — track 40×22px, thumb 18×18px, label "Standard mode"
  readonly mediumSwitch: Locator;
  readonly mediumSwitchControl: Locator;

  // size="large" — track 52×28px, thumb 24×24px, label "Large mode"
  readonly largeSwitch: Locator;
  readonly largeSwitchControl: Locator;

  // ── FEAT-027: labelPlacement variant ───────────────────────────────────────
  // labelPlacement="left" — label "WiFi" positioned to the left of the control
  readonly labelLeftSwitch: Locator;
  readonly labelLeftSwitchControl: Locator;

  // ── FEAT-027: aria-label (no visible label) ────────────────────────────────
  // aria-label="Activar notificaciones" — no Switch.Content child
  readonly noLabelSwitch: Locator;
  readonly noLabelSwitchControl: Locator;

  // ── FEAT-028: controlled mode ────────────────────────────────────────────────
  readonly controlledSwitch: Locator;
  readonly controlledSwitchControl: Locator;
  readonly controlledValueDisplay: Locator;

  // ── FEAT-028: uncontrolled with defaultSelected ──────────────────────────────
  readonly uncontrolled28Switch: Locator;
  readonly uncontrolled28SwitchControl: Locator;

  // ── FEAT-028: switch with description ───────────────────────────────────────
  readonly descriptionSwitch: Locator;
  readonly descriptionSwitchControl: Locator;
  readonly descriptionElement: Locator;

  // ── FEAT-029: thumbIcon and SwitchGroup orientation ──────────────────────────
  // Switch with thumbIcon — a sun/moon icon centred inside the thumb
  readonly thumbIconSwitch: Locator;
  readonly thumbIconControl: Locator;
  readonly thumbIconElement: Locator;

  // SwitchGroup with orientation="horizontal"
  readonly groupHorizontal: Locator;

  // SwitchGroup without orientation (default: vertical)
  readonly groupVertical: Locator;

  constructor(page: Page) {
    this.page = page;

    this.defaultSwitch = page.getByTestId("switch-demo-default");
    this.defaultSwitchControl = this.defaultSwitch.getByRole("switch");

    this.checkedSwitch = page.getByTestId("switch-demo-checked");
    this.checkedSwitchControl = this.checkedSwitch.getByRole("switch");

    this.disabledOffSwitch = page.getByTestId("switch-demo-disabled-off");
    this.disabledOffControl = this.disabledOffSwitch.getByRole("switch");

    // FEAT-027 locators
    this.smallSwitch = page.getByTestId("switch-demo-small");
    this.smallSwitchControl = this.smallSwitch.getByRole("switch");

    this.mediumSwitch = page.getByTestId("switch-demo-medium");
    this.mediumSwitchControl = this.mediumSwitch.getByRole("switch");

    this.largeSwitch = page.getByTestId("switch-demo-large");
    this.largeSwitchControl = this.largeSwitch.getByRole("switch");

    this.labelLeftSwitch = page.getByTestId("switch-demo-label-left");
    this.labelLeftSwitchControl = this.labelLeftSwitch.getByRole("switch");

    this.noLabelSwitch = page.getByTestId("switch-demo-no-label");
    this.noLabelSwitchControl = this.noLabelSwitch.getByRole("switch");

    // FEAT-028 locators
    this.controlledSwitch = page.getByTestId("switch-demo-controlled");
    this.controlledSwitchControl = this.controlledSwitch.getByRole("switch");
    this.controlledValueDisplay = page.getByTestId("switch-demo-controlled-value");

    this.uncontrolled28Switch = page.getByTestId("switch-demo-uncontrolled28");
    this.uncontrolled28SwitchControl = this.uncontrolled28Switch.getByRole("switch");

    this.descriptionSwitch = page.getByTestId("switch-demo-description");
    this.descriptionSwitchControl = this.descriptionSwitch.getByRole("switch");
    this.descriptionElement = this.descriptionSwitch.locator(".ui-switch__description");

    // FEAT-029 locators
    this.thumbIconSwitch = page.getByTestId("switch-demo-thumb-icon-switch");
    this.thumbIconControl = page.getByTestId("switch-demo-thumb-icon-control");
    this.thumbIconElement = this.thumbIconSwitch.locator("span.ui-switch__thumb-icon");

    this.groupHorizontal = page.getByTestId("switch-demo-group-horizontal");
    this.groupVertical = page.getByTestId("switch-demo-group-vertical");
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

  // ── FEAT-027 helpers ────────────────────────────────────────────────────────

  /** Returns true if the root element of the given switch container has the BEM class. */
  async switchRootHasClass(switchContainer: Locator, bemClass: string): Promise<boolean> {
    // The root element of the Switch compound is the direct child of the container
    // identified by data-testid — it is the element that receives modifier classes.
    const classList = await switchContainer.evaluate(
      (el) => Array.from(el.classList)
    );
    return classList.includes(bemClass);
  }

  /** Returns the aria-label attribute value of the control (button[role="switch"]). */
  async getControlAriaLabel(control: Locator): Promise<string | null> {
    return control.getAttribute("aria-label");
  }

  /** Returns true when the switch container has no visible Switch.Content element. */
  async switchHasNoVisibleLabelElement(switchContainer: Locator): Promise<boolean> {
    // Switch.Content renders a <span> with class "ui-switch__content".
    // If absent the switch was composed without Switch.Content.
    const contentEl = switchContainer.locator(".ui-switch__content");
    const count = await contentEl.count();
    return count === 0;
  }
}
