import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';

type PushWorld = PlaywrightWorld & {
  scrollBefore?: number;
  classBefore?: string | null;
  xBefore?: number;
};

async function getEffectiveScroll(page: import('@playwright/test').Page): Promise<number> {
  const [windowScroll, contentScroll, scrollAreaScroll] = await Promise.all([
    page.evaluate(() => window.scrollY),
    page.getByTestId('main-content').evaluate((node) => (node as HTMLElement).scrollTop),
    page.evaluate(() => {
      const el = document.querySelector<HTMLElement>('[data-testid="main-scroll-area"]');
      return el ? el.scrollTop : 0;
    }),
  ]);
  return Math.max(windowScroll, contentScroll, scrollAreaScroll);
}

// ---------------------------------------------------------------------------
// Content position tracking
// ---------------------------------------------------------------------------

When('I configure the sidebar width to {int} pixels', async function (this: PlaywrightWorld, width: number) {
  await this.page.getByTestId('demo-layout').evaluate((node, w) => {
    (node as HTMLElement).style.setProperty('--ui-sidebar-width', `${w}px`);
  }, width);
});

Then('the left sidebar width should reach at least {int} pixels', async function (this: PlaywrightWorld, minWidth: number) {
  await expect
    .poll(async () => {
      const box = await this.page.getByTestId('main-left-sidebar').boundingBox();
      return box?.width ?? 0;
    }, { timeout: 5000, intervals: [100, 150, 200] })
    .toBeGreaterThanOrEqual(minWidth);
});

// ---------------------------------------------------------------------------
// Scroll preservation
// ---------------------------------------------------------------------------

When('I add content and scroll the main content area down', async function (this: PlaywrightWorld) {
  const content = this.page.getByTestId('main-content');
  await content.evaluate((node) => {
    const element = node as HTMLElement;
    const spacer = document.createElement('div');
    spacer.setAttribute('data-testid', 'push-scroll-spacer');
    spacer.style.height = '2800px';
    spacer.textContent = 'scroll spacer';
    element.appendChild(spacer);
  });
  await this.page.evaluate(() => window.scrollTo({ top: 420, behavior: 'auto' }));
  await this.page.getByTestId('main-content').evaluate((node) => {
    (node as HTMLElement).scrollTo({ top: 420, behavior: 'auto' });
  });
  await this.page.evaluate(() => {
    const el = document.querySelector<HTMLElement>('[data-testid="main-scroll-area"]');
    if (el) el.scrollTop = 420;
  });
});

When('I record the current scroll position', async function (this: PushWorld) {
  await expect
    .poll(async () => getEffectiveScroll(this.page), {
      timeout: 3000,
      intervals: [100, 150, 200],
    })
    .toBeGreaterThan(300);
  this.scrollBefore = await getEffectiveScroll(this.page);
});

Then('the scroll position should not have changed significantly', async function (this: PushWorld) {
  const scrollAfter = await getEffectiveScroll(this.page);
  expect(scrollAfter).toBeGreaterThan(300);
  expect(Math.abs(scrollAfter - (this.scrollBefore ?? 0))).toBeLessThanOrEqual(40);
});

// ---------------------------------------------------------------------------
// Idempotency
// ---------------------------------------------------------------------------

When('I record the layout class and content position', async function (this: PushWorld) {
  await this.page.waitForTimeout(250);
  this.classBefore = await this.page.getByTestId('demo-layout').getAttribute('class');
  const box = await this.page.getByTestId('main-content').boundingBox();
  this.xBefore = box?.x ?? 0;
});

When('I click the demo open sidebar button', async function (this: PlaywrightWorld) {
  await this.page.getByTestId('demo-btn-open-sidebar').click();
  await this.page.waitForTimeout(250);
});

Then('the layout class and content position should be unchanged', async function (this: PushWorld) {
  const classAfter = await this.page.getByTestId('demo-layout').getAttribute('class');
  const box = await this.page.getByTestId('main-content').boundingBox();
  const xAfter = box?.x ?? 0;
  expect(classAfter).toBe(this.classBefore);
  expect(xAfter).toBeCloseTo(this.xBefore ?? 0, 0);
  await expect(this.page.getByTestId('demo-layout')).toHaveClass(/ui-app-layout--sidebar-open/);
});
