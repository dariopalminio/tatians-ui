import { expect, test, type Locator } from '@playwright/test';
import { LayoutPage } from '@/tests/e2e/pages/LayoutPage';

const PUSH_WIDTH_DEFAULT = 280;

async function configurePushMode(layoutPage: LayoutPage, expectedEffectiveMode: 'push' | 'overlay' = 'push') {
  const { page } = layoutPage;

  await layoutPage.goto('/layout-page');
  await page.locator('#mode-select').selectOption('push');
  await expect(page.locator('#mode-select')).toHaveValue('push');
  await expect(layoutPage.layout).toHaveClass(new RegExp(`ui-app-layout--sidebar-${expectedEffectiveMode}`));
}

async function ensureClosed(layoutPage: LayoutPage) {
  const { page, layout } = layoutPage;

  if (await layout.evaluate((node) => node.classList.contains('ui-app-layout--sidebar-open'))) {
    await page.getByTestId('sidebar-toggle-btn').click();
  }

  await expect(layout).toHaveClass(/ui-app-layout--sidebar-closed/);
}

async function openFromTopbar(layoutPage: LayoutPage) {
  const topbarOpen = layoutPage.sidebarOpenButton;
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

async function effectiveVerticalScroll(page: import('@playwright/test').Page, content: Locator) {
  const [windowScroll, contentScroll, scrollAreaScroll] = await Promise.all([
    page.evaluate(() => window.scrollY),
    content.evaluate((node) => (node as HTMLElement).scrollTop),
    // main-scroll-area is the actual overflow container since Feature 027 restructured Layout
    page.evaluate(() => {
      const el = document.querySelector<HTMLElement>('[data-testid="main-scroll-area"]');
      return el ? el.scrollTop : 0;
    }),
  ]);

  return Math.max(windowScroll, contentScroll, scrollAreaScroll);
}

test.describe('@sidebar @push-mode @interaction Sidebar Push Mode - Apertura', () => {
  let layoutPage: LayoutPage;

  test.beforeEach(async ({ page }) => {
    layoutPage = new LayoutPage(page);
  });

  test('abre push por botón de topbar, desplaza contenido y alterna controles @core', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await configurePushMode(layoutPage, 'push');
    await ensureClosed(layoutPage);

    const mainContent = layoutPage.mainContent;
    const initialX = await xOf(mainContent);
    const layout = layoutPage.layout;

    await layout.evaluate((node) => {
      (node as HTMLElement).style.setProperty('--ui-sidebar-width', '280px');
    });

    await openFromTopbar(layoutPage);

    const sidebar = layoutPage.leftSidebar;

    await expect(layout).toHaveClass(/ui-app-layout--sidebar-open/);
    await expect(sidebar).toHaveClass(/ui-sidebar--open/);
    await waitForSidebarMinWidth(sidebar, PUSH_WIDTH_DEFAULT - 2);

    const openedWidth = await widthOf(sidebar);
    expect(openedWidth).toBeGreaterThanOrEqual(PUSH_WIDTH_DEFAULT - 2);
    expect(openedWidth).toBeLessThanOrEqual(PUSH_WIDTH_DEFAULT + 2);

    const openedX = await xOf(mainContent);
    expect(openedX).toBeGreaterThan(initialX + 250);

    await expect(layoutPage.sidebarCloseButton).toBeVisible();
    await expect(layoutPage.sidebarOpenButton).toHaveCount(0);
  });

  test('abre push manteniendo datos y posición de scroll en contenido principal @full', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await configurePushMode(layoutPage, 'push');
    await ensureClosed(layoutPage);

    const mainContent = layoutPage.mainContent;
    await expect(page.locator('label[for="mode-select"]')).toBeVisible();

    await mainContent.evaluate((node) => {
      const element = node as HTMLElement;

      const spacer = document.createElement('div');
      spacer.setAttribute('data-testid', 'push-scroll-spacer');
      spacer.style.height = '2800px';
      spacer.textContent = 'scroll spacer';
      element.appendChild(spacer);
    });

    await page.evaluate(() => window.scrollTo({ top: 420, behavior: 'auto' }));
    await mainContent.evaluate((node) => {
      (node as HTMLElement).scrollTo({ top: 420, behavior: 'auto' });
    });
    // Also scroll the actual scroll container (main-scroll-area, added in Feature 027)
    await page.evaluate(() => {
      const el = document.querySelector<HTMLElement>('[data-testid="main-scroll-area"]');
      if (el) el.scrollTop = 420;
    });

    await expect
      .poll(async () => effectiveVerticalScroll(page, mainContent), {
        timeout: 3000,
        intervals: [100, 150, 200],
      })
      .toBeGreaterThan(300);

    const beforeScroll = await effectiveVerticalScroll(page, mainContent);

    await openFromTopbar(layoutPage);

    await expect(page.locator('label[for="mode-select"]')).toBeVisible();
    const afterScroll = await effectiveVerticalScroll(page, mainContent);
    expect(afterScroll).toBeGreaterThan(300);
    expect(Math.abs(afterScroll - beforeScroll)).toBeLessThanOrEqual(40);
  });

  test('abre push con atajo de teclado si la app lo soporta (Ctrl+B) @full', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await configurePushMode(layoutPage, 'push');
    await ensureClosed(layoutPage);

    const layout = layoutPage.layout;
    await page.keyboard.press('Control+b');

    const opened = await layout.evaluate((node) => node.classList.contains('ui-app-layout--sidebar-open'));
    test.skip(!opened, 'La demo actual no expone atajo de teclado para abrir sidebar (escenario opcional).');

    await expect(layout).toHaveClass(/ui-app-layout--sidebar-open/);
    await expect(layoutPage.leftSidebar).toHaveClass(/ui-sidebar--open/);
  });

  test('si ya está abierto, reintento de apertura mantiene estado y layout sin cambios @full', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await configurePushMode(layoutPage, 'push');
    await ensureClosed(layoutPage);

    await openFromTopbar(layoutPage);

    const layout = layoutPage.layout;
    const mainContent = layoutPage.mainContent;

    await expect(layout).toHaveClass(/ui-app-layout--sidebar-open/);
    await page.waitForTimeout(250);

    const xBefore = await xOf(mainContent);
    const classBefore = await layout.getAttribute('class');

    await page.getByTestId('demo-btn-open-sidebar').click();
    await page.waitForTimeout(250);

    const xAfter = await xOf(mainContent);
    const classAfter = await layout.getAttribute('class');

    expect(classAfter).toBe(classBefore);
    expect(xAfter).toBeCloseTo(xBefore, 0);
    await expect(layout).toHaveClass(/ui-app-layout--sidebar-open/);
  });

  for (const width of [240, 280, 320, 384]) {
    test(`abre push con ancho configurado ${width}px y ajusta espacio restante @full`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await configurePushMode(layoutPage, 'push');
      await ensureClosed(layoutPage);

      const layout = layoutPage.layout;
      const sidebar = layoutPage.leftSidebar;
      const mainContent = layoutPage.mainContent;

      await layout.evaluate((node, configuredWidth) => {
        (node as HTMLElement).style.setProperty('--ui-sidebar-width', `${configuredWidth}px`);
      }, width);

      const beforeWidth = await widthOf(mainContent);
      await openFromTopbar(layoutPage);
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
    { viewport: 768, expectedMode: 'overlay' },
    { viewport: 375, expectedMode: 'overlay' },
  ]) {
    test(`abre sidebar en viewport ${item.viewport}px y aplica modo esperado ${item.expectedMode} @full`, async ({ page }) => {
      await page.setViewportSize({ width: item.viewport, height: 900 });
      await configurePushMode(layoutPage, item.expectedMode as 'push' | 'overlay');
      await ensureClosed(layoutPage);

      if (item.viewport < 768) {
        await layoutPage.sidebarMobileToggle.click();
      } else {
        await openFromTopbar(layoutPage);
      }

      const layout = layoutPage.layout;
      await expect(layout).toHaveClass(new RegExp(`ui-app-layout--sidebar-${item.expectedMode}`));
      await expect(layout).toHaveClass(/ui-app-layout--sidebar-open/);
    });
  }
});
