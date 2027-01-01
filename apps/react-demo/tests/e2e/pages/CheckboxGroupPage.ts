import { type Page, type Locator } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class CheckboxGroupPage {
  readonly page: Page;

  // Cities playground
  readonly citiesGroup: Locator;
  readonly cityBuenosAires: Locator;
  readonly cityLondon: Locator;
  readonly citySydney: Locator;
  readonly cityTokyo: Locator;
  readonly cityParis: Locator;

  // Orientation demos
  readonly verticalGroup: Locator;
  readonly horizontalGroup: Locator;

  // State demos
  readonly disabledGroup: Locator;
  readonly validationGroup: Locator;

  /** Error message of the validation group, as a selector for the contrast audit. */
  readonly errorMessageSelector =
    '[data-testid="checkbox-group-demo-validation"] .ui-checkbox-group__description';

  constructor(page: Page) {
    this.page = page;

    this.citiesGroup = page.getByTestId("checkbox-group-demo-cities");
    this.cityBuenosAires = page.getByTestId("checkbox-group-demo-city-buenos-aires");
    this.cityLondon = page.getByTestId("checkbox-group-demo-city-london");
    this.citySydney = page.getByTestId("checkbox-group-demo-city-sydney");
    this.cityTokyo = page.getByTestId("checkbox-group-demo-city-tokyo");
    this.cityParis = page.getByTestId("checkbox-group-demo-city-paris");

    this.verticalGroup = page.getByTestId("checkbox-group-demo-vertical");
    this.horizontalGroup = page.getByTestId("checkbox-group-demo-horizontal");

    this.disabledGroup = page.getByTestId("checkbox-group-demo-disabled");
    this.validationGroup = page.getByTestId("checkbox-group-demo-validation");
  }

  async goto() {
    await gotoWithRetry(this.page, "/checkbox-group");
    await this.citiesGroup.waitFor({ state: "visible", timeout: 5000 });
  }

  getColorGroup(color: string): Locator {
    return this.page.getByTestId(`checkbox-group-demo-color-${color}`);
  }

  /** Mensaje de validación del grupo, que el componente renderiza dentro del propio grupo */
  getValidationMessage(message: string): Locator {
    return this.validationGroup.getByText(message);
  }

  getCityCheckboxInput(cityLocator: Locator): Locator {
    return cityLocator.locator('input[type="checkbox"]');
  }

  getDisabledGroupCheckboxes(): Locator {
    return this.disabledGroup.locator('input[type="checkbox"]');
  }
}
