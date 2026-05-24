import { type Page, type Locator } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class DividerPage {
  readonly page: Page;

  readonly horizontalDivider: Locator;
  readonly verticalDivider: Locator;
  readonly dividerAsHr: Locator;
  readonly dividerAsDiv: Locator;

  constructor(page: Page) {
    this.page = page;
    this.horizontalDivider = page.getByTestId("divider-demo-horizontal");
    this.verticalDivider = page.getByTestId("divider-demo-vertical");
    this.dividerAsHr = page.getByTestId("divider-demo-as-hr");
    this.dividerAsDiv = page.getByTestId("divider-demo-as-div");
  }

  async goto() {
    await gotoWithRetry(this.page, "/divider");
    await this.horizontalDivider.waitFor({ state: "visible", timeout: 5000 });
  }
}
