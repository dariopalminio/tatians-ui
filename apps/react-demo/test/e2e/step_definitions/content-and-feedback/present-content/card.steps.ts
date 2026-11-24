import { Given, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { HomePage } from '../../../pages/HomePage';

type HomeWorld = PlaywrightWorld & { homePage: HomePage };

Given('I navigate to the Home page', async function (this: HomeWorld) {
  this.homePage = new HomePage(this.page);
  await this.homePage.goto();
});

Then('the components section should be visible', async function (this: HomeWorld) {
  await expect(this.homePage.section('components')).toBeVisible();
});

Then('the card image preview should be visible', async function (this: HomeWorld) {
  await expect(
    this.homePage.sectionImage('components', 'Preview of a product dashboard card'),
  ).toBeVisible();
});

Then('the first card in the components section should have the CSS class {string}', async function (this: HomeWorld, cssClass: string) {
  await expect(this.homePage.cardsIn('components', cssClass).first()).toBeVisible();
});

Then('the components section should contain the text {string}', async function (this: HomeWorld, text: string) {
  await expect(this.homePage.sectionText('components', text)).toBeVisible();
});

Then('the components section should contain a link matching {string}', async function (this: HomeWorld, text: string) {
  await expect(this.homePage.sectionText('components', new RegExp(text))).toBeVisible();
});

Then('the principles section should be visible', async function (this: HomeWorld) {
  await expect(this.homePage.section('principles')).toBeVisible();
});

Then('the principles section should have at least one card with the CSS class {string}', async function (this: HomeWorld, cssClass: string) {
  expect(await this.homePage.cardsIn('principles', cssClass).count()).toBeGreaterThan(0);
});

Then('the principles section should contain the text {string}', async function (this: HomeWorld, text: string) {
  await expect(this.homePage.sectionText('principles', text)).toBeVisible();
});

Then('the AI section should be visible', async function (this: HomeWorld) {
  await expect(this.homePage.section('ai')).toBeVisible();
});

Then('the first card in the AI section should have the CSS class {string}', async function (this: HomeWorld, cssClass: string) {
  await expect(this.homePage.cardsIn('ai', cssClass).first()).toBeVisible();
});

Then('the AI section should contain the text {string}', async function (this: HomeWorld, text: string) {
  await expect(this.homePage.sectionText('ai', text)).toBeVisible();
});
