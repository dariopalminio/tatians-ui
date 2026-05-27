import { expect, test } from '@playwright/test';
import { LayoutPage } from '@/tests/e2e/pages/LayoutPage';

test.describe('Sidebar - None Mode', () => {
  let layoutPage: LayoutPage;

  test.beforeEach(async ({ page }) => {
    layoutPage = new LayoutPage(page);
  });

  test.describe('@sidebar @none-mode @critical', () => {
    test('Renderizado inicial del layout modo none @core', async ({ page }) => {
      // Given: el layout está configurado con sidebarMode = "none"
      await layoutPage.goto('/layout-page');
      await layoutPage.modeSelect.selectOption('none');

      // When: el usuario carga la aplicación (ya cargada)
      await page.waitForTimeout(300); // Esperar transición

      // Then: el sidebar NO debe estar presente en el DOM
      await expect(layoutPage.leftSidebar).not.toBeAttached();

      // And: el botón de apertura ☰ NO debe estar visible en la topbar
      await expect(layoutPage.sidebarOpenButton).not.toBeVisible();

      // And: el contenido principal debe ocupar el 100% del ancho disponible
      const contentBox = await layoutPage.mainContent.boundingBox();
      const viewportSize = page.viewportSize();
      
      if (contentBox && viewportSize) {
        // El contenido debe ocupar prácticamente todo el viewport (considerando topbar/footer)
        expect(contentBox.width).toBeGreaterThan(viewportSize.width * 0.95);
      }
    });
  });

  test.describe('@sidebar @none-mode @critical @transition', () => {
    test('Cambio programático a modo none @core', async ({ page }) => {
      // Given: el layout estaba en modo "push" con sidebar abierto
      await layoutPage.goto('/layout-page');
      await layoutPage.modeSelect.selectOption('push');
      await page.waitForTimeout(300);

      // Verificar que el sidebar existe en modo push (puede estar cerrado inicialmente)
      await expect(layoutPage.leftSidebar).toBeAttached();
      
      // Abrir el sidebar en modo push
      const sidebarOpenButton = layoutPage.sidebarOpenButton;
      if (await sidebarOpenButton.isVisible()) {
        await sidebarOpenButton.click();
        await page.waitForTimeout(500); // Esperar animación de apertura
      }

      // Verificar que el sidebar ahora está visible y abierto
      await expect(layoutPage.leftSidebar).toBeVisible();
      await expect(layoutPage.layout).toHaveClass(/ui-app-layout--sidebar-open/);

      // Capturar mensajes de consola para verificar que no hay errores
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });

      // When: la aplicación cambia sidebarMode a "none" dinámicamente
      await layoutPage.modeSelect.selectOption('none');
      await page.waitForTimeout(500); // Esperar animación

      // Then: el sidebar debe ocultarse/eliminarse del DOM
      await expect(layoutPage.leftSidebar).not.toBeAttached();

      // And: el botón ☰ debe desaparecer de la topbar
      await expect(layoutPage.sidebarOpenButton).not.toBeVisible();

      // And: el contenido principal debe expandirse al 100% suavemente
      const contentBox = await layoutPage.mainContent.boundingBox();
      const viewportSize = page.viewportSize();
      
      if (contentBox && viewportSize) {
        expect(contentBox.width).toBeGreaterThan(viewportSize.width * 0.95);
      }

      // And: no deben haber elementos residuales ni errores en consola
      expect(consoleErrors).toEqual([]);
      
      // Verificar que no hay overlays residuales
      const overlays = page.locator('[data-testid*="overlay"]');
      await expect(overlays).toHaveCount(0);
    });
  });

  test.describe('@sidebar @none-mode @responsive', () => {
    test('Modo none en diferentes viewports @full', async ({ page }) => {
      // Given: el modo none está activo
      await layoutPage.goto('/layout-page');
      await layoutPage.modeSelect.selectOption('none');
      await page.waitForTimeout(300);

      // Verificar en viewport desktop (por defecto)
      await expect(layoutPage.leftSidebar).not.toBeAttached();
      await expect(layoutPage.sidebarOpenButton).not.toBeVisible();

      // When: el usuario cambia el tamaño de la ventana a móvil (375px)
      await page.setViewportSize({ width: 375, height: 667 });
      await page.waitForTimeout(300);

      // Then: el contenido principal debe mantener el 100% del ancho
      const mobileContentBox = await layoutPage.mainContent.boundingBox();
      if (mobileContentBox) {
        expect(mobileContentBox.width).toBeGreaterThan(350); // Casi todo el viewport mobile
      }

      // And: no debe aparecer sidebar ni botón ☰ en ningún breakpoint
      await expect(layoutPage.leftSidebar).not.toBeAttached();
      await expect(layoutPage.sidebarOpenButton).not.toBeVisible();
      await expect(layoutPage.sidebarMobileToggle).not.toBeVisible();

      // Probar breakpoint tablet (768px)
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.waitForTimeout(300);

      await expect(layoutPage.leftSidebar).not.toBeAttached();
      await expect(layoutPage.sidebarOpenButton).not.toBeVisible();

      // Probar breakpoint desktop (1440px)
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.waitForTimeout(300);

      await expect(layoutPage.leftSidebar).not.toBeAttached();
      await expect(layoutPage.sidebarOpenButton).not.toBeVisible();

      const desktopContentBox = await layoutPage.mainContent.boundingBox();
      if (desktopContentBox) {
        expect(desktopContentBox.width).toBeGreaterThan(1400); // Casi todo el viewport desktop
      }
    });
  });

  test.describe('Additional None Mode Validations', () => {
    test('should not render any sidebar-related aria attributes when mode is none @full', async ({ page }) => {
      await layoutPage.goto('/layout-page');
      await layoutPage.modeSelect.selectOption('none');
      await page.waitForTimeout(300);

      // No debe haber elementos con roles de navigation relacionados al sidebar
      const navigationElements = page.locator('[role="navigation"][aria-label*="idebar"]');
      await expect(navigationElements).toHaveCount(0);
    });

    test('should maintain layout structure without sidebar in mode none @core', async ({ page }) => {
      await layoutPage.goto('/layout-page');
      await layoutPage.modeSelect.selectOption('none');
      await page.waitForTimeout(300);

      // Verificar que la estructura básica del layout se mantiene
      await expect(layoutPage.layout).toBeVisible();
      await expect(layoutPage.topbar).toBeVisible();
      await expect(layoutPage.mainContent).toBeVisible();
      await expect(layoutPage.footer).toBeVisible();

      // Verificar indicadores de modo actual en la UI de demo
      await expect(layoutPage.requestedModeBadge).toContainText('Requested: none');
      await expect(layoutPage.effectiveModeBadge).toContainText('Effective: none');
    });
  });
});
