import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../support/world';
import { ModalPage } from '../../pages/ModalPage';

type ModalWorld = PlaywrightWorld & { modalPage: ModalPage };

Given('I navigate to the Modal demo page', async function (this: ModalWorld) {
  this.modalPage = new ModalPage(this.page);
  await this.modalPage.goto();
});

When('I open the basic modal', async function (this: ModalWorld) {
  await this.modalPage.openBasic();
});

Then('the basic modal should be visible', async function (this: ModalWorld) {
  await expect(this.modalPage.basicModal).toBeVisible();
});

Then('the basic modal should be hidden', async function (this: ModalWorld) {
  await expect(this.modalPage.basicModal).toBeHidden();
});

When('I click the confirm button', async function (this: ModalWorld) {
  await this.modalPage.confirmButton.click();
});

When('I click the cancel button', async function (this: ModalWorld) {
  await this.modalPage.cancelButton.click();
});

When('I press Escape', async function (this: ModalWorld) {
  await this.page.keyboard.press('Escape');
});

When('I click outside the modal content', async function (this: ModalWorld) {
  await this.modalPage.basicModal.click({ position: { x: 5, y: 5 } });
});

When('I open the {string} size modal', async function (this: ModalWorld, size: string) {
  await this.modalPage.getSizeOpenButton(size).click();
});

Then('the {string} size modal should be visible', async function (this: ModalWorld, size: string) {
  await expect(this.modalPage.getSizeModal(size)).toBeVisible();
});

Then('the {string} size modal should be hidden', async function (this: ModalWorld, size: string) {
  await expect(this.modalPage.getSizeModal(size)).toBeHidden();
});

When('I open the {string} placement modal', async function (this: ModalWorld, placement: string) {
  await this.modalPage.getPlacementOpenButton(placement).click();
});

Then('the {string} placement modal should be visible', async function (this: ModalWorld, placement: string) {
  await expect(this.modalPage.getPlacementModal(placement)).toBeVisible();
});

Then('the {string} placement modal should be hidden', async function (this: ModalWorld, placement: string) {
  await expect(this.modalPage.getPlacementModal(placement)).toBeHidden();
});

When('I open the non-dismissable modal', async function (this: ModalWorld) {
  await this.modalPage.openNonDismissable.click();
});

Then('the non-dismissable modal should be visible', async function (this: ModalWorld) {
  await expect(this.modalPage.nonDismissableModal).toBeVisible();
});

Then('the non-dismissable modal should still be visible', async function (this: ModalWorld) {
  await expect(this.modalPage.nonDismissableModal).toBeVisible();
});

Then('the non-dismissable modal should be hidden', async function (this: ModalWorld) {
  await expect(this.modalPage.nonDismissableModal).toBeHidden();
});

Then('I close the non-dismissable modal via confirm button', async function (this: ModalWorld) {
  await this.modalPage.nonDismissableConfirm.click();
});

When('I click outside the non-dismissable modal content', async function (this: ModalWorld) {
  await this.modalPage.nonDismissableModal.click({ position: { x: 5, y: 5 }, force: true });
});

When('I tab through the modal {int} times', async function (this: ModalWorld, times: number) {
  for (let i = 0; i < times; i++) {
    await this.page.keyboard.press('Tab');
  }
});

Then('the focused element should be inside the basic modal', async function (this: ModalWorld) {
  const isInsideModal = await this.page.evaluate(() => {
    const activeEl = document.activeElement;
    const modal = document.querySelector('[data-testid="modal-demo-basic"]');
    return modal?.contains(activeEl) ?? false;
  });
  expect(isInsideModal).toBe(true);
});

Then('I close the basic modal via cancel button', async function (this: ModalWorld) {
  await this.modalPage.cancelButton.click();
});

Then('the basic modal should have no accessibility violations', async function (this: ModalWorld) {
  const results = await new AxeBuilder({ page: this.page })
    .include('[data-testid="modal-demo-basic"]')
    .disableRules(['color-contrast', 'aria-dialog-name'])
    .analyze();
  expect(results.violations).toEqual([]);
});
