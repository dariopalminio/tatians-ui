import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LayoutWorld, layoutPage } from '../../../utils/layout-helpers';

type PushWorld = LayoutWorld & {
  scrollBefore?: number;
  classBefore?: string | null;
  xBefore?: number;
};

// ---------------------------------------------------------------------------
// Navigation — single precondition step, mirroring the icon-mode feature
// ---------------------------------------------------------------------------

Given('I navigate to the Layout demo page in push mode with the sidebar closed', async function (this: PushWorld) {
  const layout = layoutPage(this);
  await layout.gotoInMode('push');
  await layout.ensurePushSidebarClosed();
});

// ---------------------------------------------------------------------------
// Content position tracking
// ---------------------------------------------------------------------------

When('I configure the sidebar width to {int} pixels', async function (this: PushWorld, width: number) {
  await layoutPage(this).setSidebarWidth(width);
});

Then('the left sidebar width should reach at least {int} pixels', async function (this: PushWorld, minWidth: number) {
  const layout = layoutPage(this);
  await expect
    .poll(async () => {
      const box = await layout.sidebarBoundingBox();
      return box?.width ?? 0;
    }, { timeout: 5000, intervals: [100, 150, 200] })
    .toBeGreaterThanOrEqual(minWidth);
});

// ---------------------------------------------------------------------------
// Scroll preservation
// ---------------------------------------------------------------------------

When('I add content and scroll the main content area down', async function (this: PushWorld) {
  const layout = layoutPage(this);
  await layout.appendScrollSpacer();
  await layout.scrollAllContainersTo(420);
});

When('I record the current scroll position', async function (this: PushWorld) {
  const layout = layoutPage(this);
  await layout.waitForScrollBeyond(300);
  this.scrollBefore = await layout.effectiveScroll();
});

Then('the scroll position should not have changed significantly', async function (this: PushWorld) {
  const scrollAfter = await layoutPage(this).effectiveScroll();
  expect(scrollAfter).toBeGreaterThan(300);
  expect(Math.abs(scrollAfter - (this.scrollBefore ?? 0))).toBeLessThanOrEqual(40);
});

// ---------------------------------------------------------------------------
// Idempotency
// ---------------------------------------------------------------------------

When('I record the layout class and content position', async function (this: PushWorld) {
  const layout = layoutPage(this);
  await layout.settle();
  this.classBefore = await layout.layoutClass();
  const box = await layout.contentBoundingBox();
  this.xBefore = box?.x ?? 0;
});

When('I click the demo open sidebar button', async function (this: PushWorld) {
  await layoutPage(this).clickDemoOpenSidebarButton();
});

Then('the layout class and content position should be unchanged', async function (this: PushWorld) {
  const layout = layoutPage(this);
  const classAfter = await layout.layoutClass();
  const box = await layout.contentBoundingBox();
  const xAfter = box?.x ?? 0;
  expect(classAfter).toBe(this.classBefore);
  expect(xAfter).toBeCloseTo(this.xBefore ?? 0, 0);
  await expect(layout.layout).toHaveClass(/ui-app-layout--sidebar-open/);
});
