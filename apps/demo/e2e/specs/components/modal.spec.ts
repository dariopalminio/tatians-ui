import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { ModalPage } from "../../pages/ModalPage";

test.describe("Modal Component", () => {
  let modalPage: ModalPage;

  test.beforeEach(async ({ page }) => {
    modalPage = new ModalPage(page);
    await modalPage.goto();
  });

  test("clicking open-basic shows the modal", { tag: "@smoke" }, async () => {
    await modalPage.openBasic();
    await expect(modalPage.basicModal).toBeVisible();
  });

  test("clicking confirm closes basic modal", { tag: "@smoke" }, async () => {
    await modalPage.openBasic();
    await modalPage.confirmButton.click();
    await expect(modalPage.basicModal).toBeHidden();
  });

  test("clicking cancel closes basic modal", { tag: "@smoke" }, async () => {
    await modalPage.openBasic();
    await modalPage.cancelButton.click();
    await expect(modalPage.basicModal).toBeHidden();
  });

  test("Escape key closes basic modal", { tag: "@core" }, async ({ page }) => {
    await modalPage.openBasic();
    await page.keyboard.press("Escape");
    await expect(modalPage.basicModal).toBeHidden();
  });

  test("clicking outside modal content closes basic modal", { tag: "@core" }, async () => {
    await modalPage.openBasic();
    // The wrapper (modal-demo-basic) sits above the backdrop (z-index 101 vs 100).
    // Dismiss by clicking the wrapper at the top-left corner, outside the centered content.
    await modalPage.basicModal.click({ position: { x: 5, y: 5 } });
    await expect(modalPage.basicModal).toBeHidden();
  });

  test("opens each size variant xs through full", { tag: "@core" }, async ({ page }) => {
    const sizes = ["xs", "sm", "md", "lg", "xl", "2xl", "full"];
    for (const size of sizes) {
      await modalPage.getSizeOpenButton(size).click();
      await expect(modalPage.getSizeModal(size)).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(modalPage.getSizeModal(size)).toBeHidden();
    }
  });

  test("opens each placement variant", { tag: "@core" }, async ({ page }) => {
    const placements = ["auto", "top", "bottom", "center", "top-center", "bottom-center"];
    for (const placement of placements) {
      await modalPage.getPlacementOpenButton(placement).click();
      await expect(modalPage.getPlacementModal(placement)).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(modalPage.getPlacementModal(placement)).toBeHidden();
    }
  });

  test("non-dismissable modal does NOT close on Escape", { tag: "@core" }, async ({ page }) => {
    await modalPage.openNonDismissable.click();
    await expect(modalPage.nonDismissableModal).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(modalPage.nonDismissableModal).toBeVisible();
    // cleanup
    await modalPage.nonDismissableConfirm.click();
  });

  test("non-dismissable modal does NOT close when clicking outside content", { tag: "@core" }, async () => {
    await modalPage.openNonDismissable.click();
    await expect(modalPage.nonDismissableModal).toBeVisible();
    // Click wrapper at corner (outside modal content) — should NOT close
    await modalPage.nonDismissableModal.click({ position: { x: 5, y: 5 }, force: true });
    await expect(modalPage.nonDismissableModal).toBeVisible();
    // cleanup
    await modalPage.nonDismissableConfirm.click();
  });

  test("non-dismissable modal closes via confirm button", { tag: "@core" }, async () => {
    await modalPage.openNonDismissable.click();
    await expect(modalPage.nonDismissableModal).toBeVisible();
    await modalPage.nonDismissableConfirm.click();
    await expect(modalPage.nonDismissableModal).toBeHidden();
  });

  test("focus is trapped inside modal when open", { tag: "@full" }, async ({ page }) => {
    await modalPage.openBasic();
    // Tab through focusable elements several times — focus must stay inside modal
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press("Tab");
    }
    const isInsideModal = await page.evaluate(() => {
      const activeEl = document.activeElement;
      const modal = document.querySelector('[data-testid="modal-demo-basic"]');
      return modal?.contains(activeEl) ?? false;
    });
    expect(isInsideModal).toBe(true);
    // cleanup
    await modalPage.cancelButton.click();
  });

  test("should not have accessibility violations when modal is open", { tag: "@full" }, async ({ page }) => {
    await modalPage.openBasic();
    const results = await new AxeBuilder({ page })
      .include('[data-testid="modal-demo-basic"]')
      .disableRules(["color-contrast", "aria-dialog-name"])
      .analyze();
    expect(results.violations).toEqual([]);
  });

});
