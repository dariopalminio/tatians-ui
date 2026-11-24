import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LayoutWorld, layoutPage } from '../../../utils/layout-helpers';

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

Given('I navigate to the Layout demo page', async function (this: LayoutWorld) {
  await layoutPage(this).goto();
});

// ---------------------------------------------------------------------------
// Viewport
// ---------------------------------------------------------------------------

Given('I set the viewport to {int} by {int}', async function (this: LayoutWorld, width: number, height: number) {
  await layoutPage(this).setViewport(width, height);
});

// ---------------------------------------------------------------------------
// Layout mode selection
// ---------------------------------------------------------------------------

When('I select the layout mode {string}', async function (this: LayoutWorld, mode: string) {
  await layoutPage(this).selectMode(mode);
});

// ---------------------------------------------------------------------------
// Sidebar open/close via topbar
// ---------------------------------------------------------------------------

When('I open the sidebar via the topbar button', async function (this: LayoutWorld) {
  await layoutPage(this).openSidebarViaTopbar();
});

When('I ensure the push sidebar is closed', async function (this: LayoutWorld) {
  await layoutPage(this).ensurePushSidebarClosed();
});

// ---------------------------------------------------------------------------
// Layout structure assertions
// ---------------------------------------------------------------------------

Then('the topbar should be visible', async function (this: LayoutWorld) {
  await expect(layoutPage(this).topbar).toBeVisible();
});

Then('the main content area should be visible', async function (this: LayoutWorld) {
  await expect(layoutPage(this).mainContent).toBeVisible();
});

Then('the footer should be visible', async function (this: LayoutWorld) {
  await expect(layoutPage(this).footer).toBeVisible();
});

Then('the layout element should be visible', async function (this: LayoutWorld) {
  await expect(layoutPage(this).layout).toBeVisible();
});

// ---------------------------------------------------------------------------
// Mode badge assertions
// ---------------------------------------------------------------------------

Then('the requested mode should show {string}', async function (this: LayoutWorld, mode: string) {
  await expect(layoutPage(this).requestedMode(mode)).toBeVisible();
});

Then('the effective mode should show {string}', async function (this: LayoutWorld, mode: string) {
  await expect(layoutPage(this).effectiveMode(mode)).toBeVisible();
});

// ---------------------------------------------------------------------------
// Layout CSS class assertions
// ---------------------------------------------------------------------------

Then('the layout should have CSS class {string}', async function (this: LayoutWorld, cssClass: string) {
  await expect(layoutPage(this).layout).toHaveClass(new RegExp(cssClass));
});

// ---------------------------------------------------------------------------
// Sidebar element assertions
// ---------------------------------------------------------------------------

Then('the left sidebar should not be attached to the DOM', async function (this: LayoutWorld) {
  await expect(layoutPage(this).leftSidebar).not.toBeAttached();
});

Then('the left sidebar should be visible', async function (this: LayoutWorld) {
  await expect(layoutPage(this).leftSidebar).toBeVisible();
});

Then('the sidebar should have CSS class {string}', async function (this: LayoutWorld, cssClass: string) {
  await expect(layoutPage(this).leftSidebar).toHaveClass(new RegExp(cssClass));
});

Then('the sidebar open button should not be visible', async function (this: LayoutWorld) {
  await expect(layoutPage(this).sidebarOpenButton).not.toBeVisible();
});

Then('the sidebar open button should be visible', async function (this: LayoutWorld) {
  await expect(layoutPage(this).sidebarOpenButton).toBeVisible();
});

Then('the sidebar open button count should be 0', async function (this: LayoutWorld) {
  await expect(layoutPage(this).sidebarOpenButton).toHaveCount(0);
});

Then('the sidebar close button should be visible', async function (this: LayoutWorld) {
  await expect(layoutPage(this).sidebarCloseButton).toBeVisible();
});

Then('the sidebar close button should be hidden', async function (this: LayoutWorld) {
  await expect(layoutPage(this).sidebarCloseButton).toBeHidden();
});

// ---------------------------------------------------------------------------
// None-mode specific assertions
// ---------------------------------------------------------------------------

Then('the main content should fill most of the viewport width', async function (this: LayoutWorld) {
  const layout = layoutPage(this);
  const contentBox = await layout.contentBoundingBox();
  const viewport = layout.viewportSize();
  if (contentBox && viewport) {
    expect(contentBox.width).toBeGreaterThan(viewport.width * 0.95);
  }
});

Then('there should be no overlay residuals on the page', async function (this: LayoutWorld) {
  await expect(layoutPage(this).overlayResiduals).toHaveCount(0);
});

Then('there should be no sidebar navigation elements', async function (this: LayoutWorld) {
  await expect(layoutPage(this).sidebarNavElements).toHaveCount(0);
});
