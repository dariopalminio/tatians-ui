/**
 * CodePage - E2E Page Object for the Code demo page (/code).
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class CodePage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Code", level: 1 });
  }

  async goto() {
    await gotoWithRetry(this.page, "/code");
    await this.heading.waitFor({ state: "visible", timeout: 5000 });
  }

  /** Code sample addressed by its data-testid */
  codeElement(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  /** Code sample of a given radius variant */
  radiusVariant(radius: string): Locator {
    return this.page.getByTestId(`demo-radius-${radius}`);
  }

  /** Tag name rendered for a code sample — asserts the polymorphic `as` prop */
  async tagNameOf(testId: string): Promise<string> {
    return this.codeElement(testId).evaluate((node) => node.tagName.toLowerCase());
  }
}
