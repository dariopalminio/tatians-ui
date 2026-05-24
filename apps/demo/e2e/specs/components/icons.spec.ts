import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { IconsPage } from "../../pages/IconsPage";

test.describe("Icons Component", () => {
  let iconsPage: IconsPage;

  test.beforeEach(async ({ page }) => {
    iconsPage = new IconsPage(page);
    await iconsPage.gotoIcons();
  });

  test("icon library grid renders", { tag: "@smoke" }, async () => {
    await expect(iconsPage.iconLibraryGrid).toBeVisible();
  });

  test("MenuBarIcon standalone section renders", { tag: "@smoke" }, async () => {
    await expect(iconsPage.menubarStandaloneSection).toBeVisible();
  });

  test("outline and filled variants both render", { tag: "@core" }, async () => {
    await expect(iconsPage.iconOutline).toBeVisible();
    await expect(iconsPage.iconFilled).toBeVisible();
  });

  test("all 4 size variants are visible (16/24/32/48)", { tag: "@core" }, async () => {
    await expect(iconsPage.menuBarIcon16).toBeVisible();
    await expect(iconsPage.menuBarIcon24).toBeVisible();
    await expect(iconsPage.menuBarIcon32).toBeVisible();
    await expect(iconsPage.menuBarIcon48).toBeVisible();
  });

  test("all 5 color swatches render", { tag: "@core" }, async () => {
    await expect(iconsPage.menuBarIconBlack).toBeVisible();
    await expect(iconsPage.menuBarIconBlue).toBeVisible();
    await expect(iconsPage.menuBarIconRed).toBeVisible();
    await expect(iconsPage.menuBarIconGreen).toBeVisible();
    await expect(iconsPage.menuBarIconYellow).toBeVisible();
  });

  test("MenuBarIcon button variants (primary/secondary/danger/success) all visible", { tag: "@core" }, async () => {
    await expect(iconsPage.menuBarButtonPrimary).toBeVisible();
    await expect(iconsPage.menubarBtnSecondary).toBeVisible();
    await expect(iconsPage.menubarBtnDanger).toBeVisible();
    await expect(iconsPage.menubarBtnSuccess).toBeVisible();
  });

  test("disabled button+icon pair has aria-disabled", { tag: "@core" }, async () => {
    await expect(iconsPage.menuBarButtonDisabled).toBeDisabled();
    await expect(iconsPage.menuBarButtonDisabled).toHaveAttribute("aria-disabled", "true");
  });

  test("should not have accessibility violations", { tag: "@full" }, async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .include('[data-testid="menubar-icon-button-demo"]')
      .disableRules(["color-contrast"])
      .analyze();
    expect(results.violations).toEqual([]);
  });

});
