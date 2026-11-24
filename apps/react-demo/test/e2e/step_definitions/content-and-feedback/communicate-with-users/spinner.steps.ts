import { Given } from '@cucumber/cucumber';
import { PlaywrightWorld } from '../../../support/world';
import { SpinnerPage } from '../../../pages/SpinnerPage';

// ── Reused generic Then steps for this feature ──────────────────────────────
// "the element {string} should be visible"                          → link.steps.ts
// "the element {string} should have the CSS class {string}"         → link.steps.ts
// "the element {string} should have attribute {string} with value {string}" → link.steps.ts

type SpinnerWorld = PlaywrightWorld & { spinnerPage: SpinnerPage };

Given('I navigate to the Spinner demo page', async function (this: SpinnerWorld) {
  this.spinnerPage = new SpinnerPage(this.page);
  await this.spinnerPage.goto();
});
