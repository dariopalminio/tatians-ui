import { expect, test, type Locator, type Page } from '@playwright/test';

const PUSH_WIDTH_DEFAULT = 280;

function isConnectionRefusedError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return (
    message.includes('NS_ERROR_CONNECTION_REFUSED') ||
    message.includes('ERR_CONNECTION_REFUSED') ||
    message.includes('net::ERR_CONNECTION_REFUSED')
  );
}

async function gotoWithRetry(page: Page, path: string, attempts = 3) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      await page.goto(path, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await expect(page.locator('#mode-select')).toBeVisible({ timeout: 10000 });
      return;
    } catch (error) {
      if (attempt === attempts || !isConnectionRefusedError(error)) {
        throw error;
      }

      await page.waitForTimeout(800 * attempt);
    }
  }
}

async function configurePushMode(page: Page, expectedEffectiveMode: 'push' | 'overlay' = 'push') {
  await gotoWithRetry(page, '/');
  await page.locator('#mode-select').selectOption('push');
  await expect(page.locator('#mode-select')).toHaveValue('push');
  await expect(page.getByTestId('demo-layout')).toHaveClass(new RegExp(`ui-app-layout--sidebar-${expectedEffectiveMode}`));
}

async function ensureClosed(page: Page) {
  const layout = page.getByTestId('demo-layout');
  if (await layout.evaluate((node) => node.classList.contains('ui-app-layout--sidebar-open'))) {
    await page.getByRole('button', { name: '✕ Close Sidebar' }).click();
  }

  await expect(layout).toHaveClass(/ui-app-layout--sidebar-closed/);
}

async function openFromTopbar(page: Page) {
  const topbarOpen = page.getByTestId('sidebar-open-btn');
  await expect(topbarOpen).toBeVisible();
  await topbarOpen.dispatchEvent('click');
}

async function waitForSidebarMinWidth(sidebar: Locator, minWidth: number) {
  await expect
    .poll(async () => widthOf(sidebar), {
      timeout: 5000,
      intervals: [100, 150, 200],
    })
    .toBeGreaterThanOrEqual(minWidth);
}

async function widthOf(locator: Locator) {
  return locator.evaluate((node) => {
    const rect = node.getBoundingClientRect();
    return rect.width;
  });
}

async function xOf(locator: Locator) {
  return locator.evaluate((node) => {
    const rect = node.getBoundingClientRect();
    return rect.x;
  });
}

test.describe('@sidebar @push-mode @interaction Sidebar Push Mode - Apertura', () => {
  test('abre push por botón de topbar, desplaza contenido y alterna controles', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await configurePushMode(page, 'push');
    await ensureClosed(page);

    const mainContent = page.getByTestId('main-content');
    const initialX = await xOf(mainContent);
    const layout = page.getByTestId('demo-layout');

    await layout.evaluate((node) => {
      (node as HTMLElement).style.setProperty('--ui-sidebar-width', '280px');
    });

    await openFromTopbar(page);

    const sidebar = page.getByTestId('main-left-sidebar');

    await expect(layout).toHaveClass(/ui-app-layout--sidebar-open/);
    await expect(sidebar).toHaveClass(/ui-sidebar--open/);
    await waitForSidebarMinWidth(sidebar, PUSH_WIDTH_DEFAULT - 2);

    const openedWidth = await widthOf(sidebar);
    expect(openedWidth).toBeGreaterThanOrEqual(PUSH_WIDTH_DEFAULT - 2);
    expect(openedWidth).toBeLessThanOrEqual(PUSH_WIDTH_DEFAULT + 2);

    const openedX = await xOf(mainContent);
    expect(openedX).toBeGreaterThan(initialX + 250);

    await expect(page.getByTestId('sidebar-close-btn')).toBeVisible();
    await expect(page.getByTestId('sidebar-open-btn')).toHaveCount(0);
  });

  test('abre push manteniendo datos y posición de scroll en contenido principal', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await configurePushMode(page, 'push');
    await ensureClosed(page);

    const mainContent = page.getByTestId('main-content');
    await expect(page.locator('label[for="mode-select"]')).toBeVisible();

    await mainContent.evaluate((node) => {
      const element = node as HTMLElement;

      const spacer = document.createElement('div');
      spacer.setAttribute('data-testid', 'push-scroll-spacer');
      spacer.style.height = '2800px';
      spacer.textContent = 'scroll spacer';
      element.appendChild(spacer);
    });

    await page.evaluate(() => window.scrollTo(0, 420));
    const beforeScroll = await page.evaluate(() => window.scrollY);
    expect(beforeScroll).toBeGreaterThan(300);

    await openFromTopbar(page);

    await expect(page.locator('label[for="mode-select"]')).toBeVisible();
    const afterScroll = await page.evaluate(() => window.scrollY);
    expect(afterScroll).toBe(beforeScroll);
  });

  test('abre push con atajo de teclado si la app lo soporta (Ctrl+B)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await configurePushMode(page, 'push');
    await ensureClosed(page);

    const layout = page.getByTestId('demo-layout');
    await page.keyboard.press('Control+b');

    const opened = await layout.evaluate((node) => node.classList.contains('ui-app-layout--sidebar-open'));
    test.skip(!opened, 'La demo actual no expone atajo de teclado para abrir sidebar (escenario opcional).');

    await expect(layout).toHaveClass(/ui-app-layout--sidebar-open/);
    await expect(page.getByTestId('main-left-sidebar')).toHaveClass(/ui-sidebar--open/);
  });

  test('si ya está abierto, reintento de apertura mantiene estado y layout sin cambios', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await configurePushMode(page, 'push');
    await ensureClosed(page);

    await openFromTopbar(page);

    const layout = page.getByTestId('demo-layout');
    const mainContent = page.getByTestId('main-content');

    await expect(layout).toHaveClass(/ui-app-layout--sidebar-open/);
    await page.waitForTimeout(250);

    const xBefore = await xOf(mainContent);
    const classBefore = await layout.getAttribute('class');

    await page.getByRole('button', { name: '☰ Open Sidebar' }).click();
    await page.waitForTimeout(250);

    const xAfter = await xOf(mainContent);
    const classAfter = await layout.getAttribute('class');

    expect(classAfter).toBe(classBefore);
    expect(xAfter).toBeCloseTo(xBefore, 0);
    await expect(layout).toHaveClass(/ui-app-layout--sidebar-open/);
  });

  for (const width of [240, 280, 320, 384]) {
    test(`abre push con ancho configurado ${width}px y ajusta espacio restante`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await configurePushMode(page, 'push');
      await ensureClosed(page);

      const layout = page.getByTestId('demo-layout');
      const sidebar = page.getByTestId('main-left-sidebar');
      const mainContent = page.getByTestId('main-content');

      await layout.evaluate((node, configuredWidth) => {
        (node as HTMLElement).style.setProperty('--ui-sidebar-width', `${configuredWidth}px`);
      }, width);

      const beforeWidth = await widthOf(mainContent);
      await openFromTopbar(page);
      await waitForSidebarMinWidth(sidebar, width - 2);
      const afterWidth = await widthOf(mainContent);
      const sidebarWidth = await widthOf(sidebar);

      expect(sidebarWidth).toBeGreaterThanOrEqual(width - 2);
      expect(sidebarWidth).toBeLessThanOrEqual(width + 2);

      const consumed = beforeWidth - afterWidth;
      expect(consumed).toBeGreaterThanOrEqual(width - 24);
      expect(consumed).toBeLessThanOrEqual(width + 24);
    });
  }

  for (const item of [
    { viewport: 1280, expectedMode: 'push' },
    { viewport: 1024, expectedMode: 'push' },
    { viewport: 768, expectedMode: 'push' },
    { viewport: 375, expectedMode: 'overlay' },
  ]) {
    test(`abre sidebar en viewport ${item.viewport}px y aplica modo esperado ${item.expectedMode}`, async ({ page }) => {
      await page.setViewportSize({ width: item.viewport, height: 900 });
      await configurePushMode(page, item.expectedMode as 'push' | 'overlay');
      await ensureClosed(page);

      if (item.viewport < 768) {
        await page.getByTestId('sidebar-mobile-toggle').click();
      } else {
        await openFromTopbar(page);
      }

      const layout = page.getByTestId('demo-layout');
      await expect(layout).toHaveClass(new RegExp(`ui-app-layout--sidebar-${item.expectedMode}`));
      await expect(layout).toHaveClass(/ui-app-layout--sidebar-open/);
    });
  }
});
