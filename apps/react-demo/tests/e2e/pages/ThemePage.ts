import { type Page, type Locator } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class ThemePage {
  readonly page: Page;

  readonly paletteDemo: Locator;
  readonly copyTokenBgSurface: Locator;
  readonly copyColorBgSurface: Locator;
  readonly copyTokenActionPrimary: Locator;
  readonly copyColorActionPrimary: Locator;

  constructor(page: Page) {
    this.page = page;
    this.paletteDemo = page.getByTestId("theme-palette-demo");
    this.copyTokenBgSurface = page.getByTestId("copy-token---ui-bg-surface");
    this.copyColorBgSurface = page.getByTestId("copy-color---ui-bg-surface");
    this.copyTokenActionPrimary = page.getByTestId("copy-token---ui-action-primary");
    this.copyColorActionPrimary = page.getByTestId("copy-color---ui-action-primary");
  }

  async goto() {
    await gotoWithRetry(this.page, "/theme");
    await this.paletteDemo.waitFor({ state: "visible", timeout: 5000 });
  }

  getAllCopyColorButtons(): Locator {
    return this.page.locator('[data-testid^="copy-color-"]');
  }
}
