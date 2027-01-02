import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect, type Locator } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../../support/world';
import { DemoPage, MIN_TEXT_CONTRAST } from '../../../pages/DemoPage';
import { InputPage } from '../../../pages/InputPage';

// ── Reused generic steps for this feature ───────────────────────────────────
// "I use the {word} theme" → toast.steps.ts

type InputWorld = PlaywrightWorld & { inputPage: InputPage };

Given('I navigate to the Input demo page', async function (this: InputWorld) {
  this.inputPage = new InputPage(this.page);
  await this.inputPage.goto();
});

// ── Variants ────────────────────────────────────────────────────────────────

Then('the outline input should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.outlineInput).toBeVisible();
});

Then('the outline input should have the CSS class {string}', async function (this: InputWorld, cssClass: string) {
  await expect(this.inputPage.outlineInput).toHaveClass(new RegExp(cssClass));
});

Then('the filled input should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.filledInput).toBeVisible();
});

Then('the filled input should have the CSS class {string}', async function (this: InputWorld, cssClass: string) {
  await expect(this.inputPage.filledInput).toHaveClass(new RegExp(cssClass));
});

Then('the flushed input should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.flushedInput).toBeVisible();
});

Then('the flushed input should have the CSS class {string}', async function (this: InputWorld, cssClass: string) {
  await expect(this.inputPage.flushedInput).toHaveClass(new RegExp(cssClass));
});

Then('the unstyled input should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.unstyledInput).toBeVisible();
});

Then('the unstyled input should have the CSS class {string}', async function (this: InputWorld, cssClass: string) {
  await expect(this.inputPage.unstyledInput).toHaveClass(new RegExp(cssClass));
});

// ── Sizes ───────────────────────────────────────────────────────────────────

Then('the {string} size input should be visible', async function (this: InputWorld, size: string) {
  const inputs: Record<string, Locator> = { sm: this.inputPage.smInput, md: this.inputPage.mdInput, lg: this.inputPage.lgInput };
  await expect(inputs[size]).toBeVisible();
});

Then('the {string} size input should have the CSS class {string}', async function (this: InputWorld, size: string, cssClass: string) {
  const inputs: Record<string, Locator> = { sm: this.inputPage.smInput, md: this.inputPage.mdInput, lg: this.inputPage.lgInput };
  await expect(inputs[size]).toHaveClass(new RegExp(cssClass));
});

Then('the {string} size input should have a computed height of {string}', async function (this: InputWorld, size: string, expectedHeight: string) {
  const inputs: Record<string, Locator> = { sm: this.inputPage.smInput, md: this.inputPage.mdInput, lg: this.inputPage.lgInput };
  const height = await inputs[size].evaluate((el: Element) => getComputedStyle(el).height);
  expect(height).toBe(expectedHeight);
});

// ── States ──────────────────────────────────────────────────────────────────

Then('the invalid input should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.invalidInput).toBeVisible();
});

Then('the invalid input should have the CSS class {string}', async function (this: InputWorld, cssClass: string) {
  await expect(this.inputPage.invalidInput).toHaveClass(new RegExp(cssClass));
});

Then('the invalid input field should have attribute {string} with value {string}', async function (this: InputWorld, attr: string, value: string) {
  await expect(this.inputPage.invalidInput.locator('input')).toHaveAttribute(attr, value);
});

Then('the disabled input should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.disabledInput).toBeVisible();
});

Then('the disabled input should have the CSS class {string}', async function (this: InputWorld, cssClass: string) {
  await expect(this.inputPage.disabledInput).toHaveClass(new RegExp(cssClass));
});

Then('the disabled input field should be disabled', async function (this: InputWorld) {
  await expect(this.inputPage.disabledInput.locator('input')).toBeDisabled();
});

Then('the readonly input should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.readonlyInput).toBeVisible();
});

Then('the readonly input field should be readonly', async function (this: InputWorld) {
  const isReadOnly = await this.inputPage.readonlyInput.locator('input').evaluate((el) => (el as HTMLInputElement).readOnly);
  expect(isReadOnly).toBe(true);
});

// ── Password toggle ─────────────────────────────────────────────────────────

Then('the password input field should have type {string}', async function (this: InputWorld, type: string) {
  await expect(this.inputPage.passwordInput.locator('input')).toHaveAttribute('type', type);
});

When('I click the password visibility toggle', async function (this: InputWorld) {
  await this.inputPage.passwordInput.locator("button[aria-label*='password']").click();
});

// ── Icons ───────────────────────────────────────────────────────────────────

Then('the left-icon input should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.leftIconInput).toBeVisible();
});

Then('the left icon element should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.leftIconInput.locator('.ui-input__icon--left')).toBeVisible();
});

Then('the right-icon input should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.rightIconInput).toBeVisible();
});

Then('the right icon element should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.rightIconInput.locator('.ui-input__icon--right')).toBeVisible();
});

// ── Keyboard navigation ─────────────────────────────────────────────────────

When('I focus the outline input field', async function (this: InputWorld) {
  await this.inputPage.outlineInput.locator('input').focus();
});

Then('the outline input field should be focused', async function (this: InputWorld) {
  await expect(this.inputPage.outlineInput.locator('input')).toBeFocused();
});

When('I type {string} into the outline input', async function (this: InputWorld, text: string) {
  await this.inputPage.outlineInput.locator('input').click();
  await this.inputPage.outlineInput.locator('input').fill(text);
});

Then('the outline input should have value {string}', async function (this: InputWorld, value: string) {
  await expect(this.inputPage.outlineInput.locator('input')).toHaveValue(value);
});

// ── Label association ───────────────────────────────────────────────────────

Then('the email label should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.emailLabel).toBeVisible();
});

When('I click the email label', async function (this: InputWorld) {
  await this.inputPage.emailLabel.click();
});

Then('the email input should be focused', async function (this: InputWorld) {
  await expect(this.inputPage.emailInput).toBeFocused();
});

Then('the username label should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.usernameLabel).toBeVisible();
});

When('I click the username label', async function (this: InputWorld) {
  await this.inputPage.usernameLabel.click();
});

Then('the username input should be focused', async function (this: InputWorld) {
  await expect(this.inputPage.usernameInput).toBeFocused();
});

// ── Helper text & errors ────────────────────────────────────────────────────

Then('the helper text should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.helperText).toBeVisible();
});

Then('the helper text should have the CSS class {string}', async function (this: InputWorld, cssClass: string) {
  await expect(this.inputPage.helperText).toHaveClass(new RegExp(cssClass));
});

Then('the error text should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.errorText).toBeVisible();
});

Then('the error text should have the CSS class {string}', async function (this: InputWorld, cssClass: string) {
  await expect(this.inputPage.errorText).toHaveClass(new RegExp(cssClass));
});

// ── Loading state ───────────────────────────────────────────────────────────

Then('the loading input should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.loadingInput).toBeVisible();
});

Then('the loading spinner should be visible', async function (this: InputWorld) {
  await expect(this.inputPage.loadingInput.locator('.ui-input__spinner')).toBeVisible();
});

// ── Border radius variants ──────────────────────────────────────────────────

Then('all input radius variants should be visible and have correct classes', async function (this: InputWorld, dataTable: DataTable) {
  const radiusInputs: Record<string, Locator> = {
    none: this.inputPage.radiusNoneInput,
    sm: this.inputPage.radiusSmInput,
    md: this.inputPage.radiusMdInput,
    lg: this.inputPage.radiusLgInput,
    full: this.inputPage.radiusFullInput,
  };
  const rows = dataTable.hashes();
  for (const row of rows) {
    const el = radiusInputs[row['radius']];
    await expect(el).toBeVisible();
    await expect(el).toHaveClass(new RegExp(row['class']));
  }
});

// ── ARIA attributes ─────────────────────────────────────────────────────────

Then('the required input field should have the {string} attribute', async function (this: InputWorld, attr: string) {
  await expect(this.inputPage.requiredInput.locator('input')).toHaveAttribute(attr);
});

// ── Accessibility ────────────────────────────────────────────────────────────

Then('the error message of the invalid input should be readable', async function (this: InputWorld) {
  const contrast = await new DemoPage(this.page).textContrast(this.inputPage.errorMessageSelector);
  expect(contrast).toBeGreaterThanOrEqual(MIN_TEXT_CONTRAST);
});

Then('the input demo section should have no accessibility violations', async function (this: InputWorld) {
  await this.inputPage.waitForNetworkIdle();
  const results = await new AxeBuilder({ page: this.page })
    .include("[data-testid='input-demo-section']")
    .analyze();
  expect(results.violations).toEqual([]);
});
