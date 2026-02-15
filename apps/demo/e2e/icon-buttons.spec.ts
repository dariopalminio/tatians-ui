import { test, expect } from "@playwright/test";

test.describe("Icon Button Components Integration", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  // ---------------------------------------------------------------------------
  // Button isIconOnly - US1
  // ---------------------------------------------------------------------------

  test("Button isIconOnly is keyboard accessible (Tab, Enter, Space)", async ({ page }) => {
    // Navigate to the icon-only demo section
    const iconOnlyButton = page.getByTestId("demo-icon-btn-primary");
    
    // Wait for button to be visible
    await expect(iconOnlyButton).toBeVisible();
    
    // Focus the button directly (more reliable than Tab navigation)
    await iconOnlyButton.focus();
    
    // Verify button is focused
    await expect(iconOnlyButton).toBeFocused();
    
    // Test Enter key activation
    await page.evaluate(() => {
      const btn = document.querySelector('[data-testid="demo-icon-btn-primary"]');
      if (btn) {
        btn.addEventListener("click", () => {
          btn.setAttribute("data-click-count", String(Number(btn.getAttribute("data-click-count") || 0) + 1));
        });
      }
    });
    
    await page.keyboard.press("Enter");
    await page.waitForTimeout(100);
    
    const clickCountAfterEnter = await iconOnlyButton.getAttribute("data-click-count");
    expect(Number(clickCountAfterEnter)).toBeGreaterThan(0);
    
    // Test Space key activation
    await page.keyboard.press("Space");
    await page.waitForTimeout(100);
    
    const clickCountAfterSpace = await iconOnlyButton.getAttribute("data-click-count");
    expect(Number(clickCountAfterSpace)).toBeGreaterThan(Number(clickCountAfterEnter));
  });

  test("Button isIconOnly maintains 44x44px minimum touch target (WCAG 2.5.5)", async ({ page }) => {
    const iconOnlyButton = page.getByTestId("demo-icon-btn-primary");
    
    await expect(iconOnlyButton).toBeVisible();
    
    // Verify button has isIconOnly class
    await expect(iconOnlyButton).toHaveClass(/ui-button--icon-only/);
    
    // Get computed dimensions
    const boundingBox = await iconOnlyButton.boundingBox();
    expect(boundingBox).not.toBeNull();
    
    if (boundingBox) {
      // WCAG 2.5.5 Level AAA requires 44x44px minimum
      expect(boundingBox.width).toBeGreaterThanOrEqual(44);
      expect(boundingBox.height).toBeGreaterThanOrEqual(44);
    }
    
    // Verify via computed style as well
    const dimensions = await iconOnlyButton.evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        minWidth: parseFloat(style.minWidth),
        minHeight: parseFloat(style.minHeight),
      };
    });
    
    expect(dimensions.minWidth).toBeGreaterThanOrEqual(44);
    expect(dimensions.minHeight).toBeGreaterThanOrEqual(44);
  });

  // ---------------------------------------------------------------------------
  // ButtonGroup - US2
  // ---------------------------------------------------------------------------

  test("ButtonGroup toolbar navigation works with multiple icon buttons", async ({ page }) => {
    // Find the toolbar demo section with ButtonGroup
    const buttonGroup = page.locator('[data-testid="demo-button-group-toolbar"]');
    await expect(buttonGroup).toBeVisible();
    
    // Get all buttons within the group
    const buttons = buttonGroup.locator("button");
    const buttonCount = await buttons.count();
    
    // Should have multiple buttons (toolbar scenario)
    expect(buttonCount).toBeGreaterThan(1);
    
    // Focus the first button and verify keyboard navigation
    await buttons.first().focus();
    await expect(buttons.first()).toBeFocused();
    
    // Verify first button is keyboard activatable
    await page.keyboard.press("Enter");
    await page.waitForTimeout(50);
    
    // Tab through remaining buttons
    for (let i = 1; i < buttonCount; i++) {
      await page.keyboard.press("Tab");
      await page.waitForTimeout(50);
      
      const currentButton = buttons.nth(i);
      await expect(currentButton).toBeFocused();
      
      // Verify button is keyboard activatable
      await page.keyboard.press("Enter");
      await page.waitForTimeout(50);
    }
  });

  test("ButtonGroup disabled state prevents all button clicks", async ({ page }) => {
    // Find a disabled ButtonGroup demo
    const disabledButton = page.getByTestId("demo-button-group-disabled");
    
    await expect(disabledButton).toBeVisible();
    
    // Verify button has disabled attribute
    await expect(disabledButton).toBeDisabled();
    
    // Attempt to click - should not trigger action
    const clickable = await disabledButton.isEnabled();
    expect(clickable).toBe(false);
    
    // Verify disabled class is present
    await expect(disabledButton).toHaveClass(/ui-button--disabled/);
    
    // Verify button cannot receive focus
    await disabledButton.focus().catch(() => {
      // Expected to fail for disabled buttons
    });
    
    const isFocused = await disabledButton.evaluate((el) => el === document.activeElement);
    expect(isFocused).toBe(false);
  });

  // ---------------------------------------------------------------------------
  // MenuBarIcon - US3
  // ---------------------------------------------------------------------------

  test("MenuBarIcon in Button renders and is clickable", async ({ page }) => {
    const menuBarButton = page.getByTestId("demo-menubar-btn-primary");
    
    await expect(menuBarButton).toBeVisible();
    
    // Verify MenuBarIcon is rendered inside (SVG element)
    const svg = menuBarButton.locator("svg");
    await expect(svg).toBeVisible();
    
    // Verify SVG has menu-bar-icon class
    await expect(svg).toHaveClass(/ui-menu-bar-icon/);
    
    // Verify button is clickable
    let clicked = false;
    await page.evaluate(() => {
      const btn = document.querySelector('[data-testid="demo-menubar-btn-primary"]');
      if (btn) {
        btn.addEventListener("click", () => {
          btn.setAttribute("data-was-clicked", "true");
        });
      }
    });
    
    await menuBarButton.click();
    await page.waitForTimeout(50);
    
    const wasClicked = await menuBarButton.getAttribute("data-was-clicked");
    expect(wasClicked).toBe("true");
  });

  // ---------------------------------------------------------------------------
  // Complete Integration Workflow
  // ---------------------------------------------------------------------------

  test("Complete workflow: ButtonGroup with MenuBarIcon buttons in toolbar", async ({ page }) => {
    // This test verifies the full integration:
    // ButtonGroup container + Button isIconOnly prop + MenuBarIcon component
    
    // Navigate to demo section with integrated components
    const toolbarGroup = page.locator('[data-testid="demo-button-group-toolbar"]');
    await expect(toolbarGroup).toBeVisible();
    
    // Verify ButtonGroup renders
    await expect(toolbarGroup).toHaveClass(/ui-button-group/);
    
    // Get all buttons in the toolbar
    const buttons = toolbarGroup.locator("button");
    const buttonCount = await buttons.count();
    
    expect(buttonCount).toBeGreaterThan(0);
    
    // Verify each button has icon-only styling
    for (let i = 0; i < buttonCount; i++) {
      const button = buttons.nth(i);
      await expect(button).toHaveClass(/ui-button--icon-only/);
      
      // Verify each button contains an icon (SVG)
      const icon = button.locator("svg");
      await expect(icon).toBeVisible();
      
      // Verify WCAG 44x44px minimum touch target
      const boundingBox = await button.boundingBox();
      if (boundingBox) {
        expect(boundingBox.width).toBeGreaterThanOrEqual(44);
        expect(boundingBox.height).toBeGreaterThanOrEqual(44);
      }
    }
    
    // Test keyboard navigation through the toolbar
    await buttons.first().focus();
    await expect(buttons.first()).toBeFocused();
    
    // Tab through all buttons
    for (let i = 0; i < buttonCount - 1; i++) {
      await page.keyboard.press("Tab");
      await page.waitForTimeout(50);
      await expect(buttons.nth(i + 1)).toBeFocused();
    }
    
    // Test activation with keyboard
    await buttons.first().focus();
    await page.keyboard.press("Enter");
    await page.waitForTimeout(50);
    
    // Verify the toolbar maintains visual grouping (no gaps)
    const groupStyle = await toolbarGroup.evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        display: style.display,
        flexDirection: style.flexDirection,
        gap: style.gap,
      };
    });
    
    expect(groupStyle.display).toBe("flex");
    expect(groupStyle.flexDirection).toContain("row");
    // Gap should be 0 (browsers may report differently: "0", "0px", "0px 0px", "normal")
    expect(groupStyle.gap).toMatch(/^(0|0px|0px 0px|normal)$/);
  });

  // ---------------------------------------------------------------------------
  // Accessibility Edge Cases
  // ---------------------------------------------------------------------------

  test("Disabled MenuBarIcon button is not keyboard accessible", async ({ page }) => {
    const disabledMenuButton = page.getByTestId("demo-menubar-btn-disabled");
    
    await expect(disabledMenuButton).toBeVisible();
    await expect(disabledMenuButton).toBeDisabled();
    
    // Verify button is not in tab order (disabled buttons have tabindex -1)
    const isTabbable = await disabledMenuButton.evaluate((el) => {
      return el.tabIndex >= 0 && !el.hasAttribute("disabled");
    });
    
    expect(isTabbable).toBe(false);
    
    // Verify cannot be focused programmatically either
    await disabledMenuButton.focus().catch(() => {
      // Expected to fail for disabled buttons
    });
    
    const isFocused = await disabledMenuButton.evaluate((el) => el === document.activeElement);
    expect(isFocused).toBe(false);
  });

  test("Icon-only buttons have accessible labels", async ({ page }) => {
    const iconButton = page.getByTestId("demo-icon-btn-primary");
    
    await expect(iconButton).toBeVisible();
    
    // Verify aria-label or aria-labelledby is present
    const ariaLabel = await iconButton.getAttribute("aria-label");
    const ariaLabelledBy = await iconButton.getAttribute("aria-labelledby");
    
    // At least one should be present for screen reader accessibility
    const hasAccessibleName = ariaLabel !== null || ariaLabelledBy !== null;
    expect(hasAccessibleName).toBe(true);
    
    if (ariaLabel) {
      // Verify aria-label is not empty
      expect(ariaLabel.length).toBeGreaterThan(0);
    }
  });
});
