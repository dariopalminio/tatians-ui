import { type Page, type Locator } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class InputPage {
  readonly page: Page;

  /** Error message of the invalid input, as a selector for the contrast audit. */
  readonly errorMessageSelector = "#email-error";

  readonly outlineInput: Locator;
  readonly filledInput: Locator;
  readonly flushedInput: Locator;
  readonly unstyledInput: Locator;
  readonly smInput: Locator;
  readonly mdInput: Locator;
  readonly lgInput: Locator;
  readonly invalidInput: Locator;
  readonly disabledInput: Locator;
  readonly readonlyInput: Locator;
  readonly passwordInput: Locator;
  readonly leftIconInput: Locator;
  readonly rightIconInput: Locator;
  readonly emailLabel: Locator;
  readonly emailInput: Locator;
  readonly usernameLabel: Locator;
  readonly usernameInput: Locator;
  readonly helperText: Locator;
  readonly errorText: Locator;
  readonly loadingInput: Locator;
  readonly requiredInput: Locator;
  readonly radiusNoneInput: Locator;
  readonly radiusSmInput: Locator;
  readonly radiusMdInput: Locator;
  readonly radiusLgInput: Locator;
  readonly radiusFullInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.outlineInput = page.getByTestId("demo-input-outline");
    this.filledInput = page.getByTestId("demo-input-filled");
    this.flushedInput = page.getByTestId("demo-input-flushed");
    this.unstyledInput = page.getByTestId("demo-input-unstyled");
    this.smInput = page.getByTestId("demo-input-sm");
    this.mdInput = page.getByTestId("demo-input-md");
    this.lgInput = page.getByTestId("demo-input-lg");
    this.invalidInput = page.getByTestId("demo-input-invalid");
    this.disabledInput = page.getByTestId("demo-input-disabled");
    this.readonlyInput = page.getByTestId("demo-input-readonly");
    this.passwordInput = page.getByTestId("demo-input-password");
    this.leftIconInput = page.getByTestId("demo-input-with-left-icon");
    this.rightIconInput = page.getByTestId("demo-input-with-right-icon");
    this.emailLabel = page.getByText("Email Address", { exact: true });
    this.emailInput = page.getByTestId("demo-input-email").locator("input");
    this.usernameLabel = page.getByText("Username", { exact: true });
    this.usernameInput = page.getByTestId("demo-input-username").locator("input");
    this.helperText = page.getByText("Enter your email address");
    this.errorText = page.getByText("This field is required");
    this.loadingInput = page.getByTestId("demo-input-loading");
    this.requiredInput = page.getByTestId("demo-input-required");
    this.radiusNoneInput = page.getByTestId("demo-input-radius-none");
    this.radiusSmInput = page.getByTestId("demo-input-radius-sm");
    this.radiusMdInput = page.getByTestId("demo-input-radius-md");
    this.radiusLgInput = page.getByTestId("demo-input-radius-lg");
    this.radiusFullInput = page.getByTestId("demo-input-radius-full");
  }

  async goto() {
    await gotoWithRetry(this.page, "/input");
    await this.outlineInput.waitFor({ state: "visible", timeout: 5000 });
  }

  /** Let the page settle before running the accessibility audit */
  async waitForNetworkIdle() {
    await this.page.waitForLoadState("networkidle");
  }
}
