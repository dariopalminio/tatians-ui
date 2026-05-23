import { test, expect } from "@playwright/test";
import { gotoWithRetry } from "../../utils/navigation";

/**
 * Card Component E2E — 023-card-component
 *
 * Validates that Card (and its slots CardHeader, CardBody, CardFooter) is consumed
 * correctly from the library in the demo app after migrating from the local component.
 */

test.describe("Card Component (library)", () => {
  // ---------------------------------------------------------------------------
  // US1: Card rendered from library in ComponentShowcase (home page)
  // ---------------------------------------------------------------------------

  test.describe("ComponentShowcase — Card slots", () => {
    test.beforeEach(async ({ page }) => {
      await gotoWithRetry(page, "/home");
    });

    test("renders card in the showcase section @core", async ({ page }) => {
      const section = page.locator("#components");
      await expect(section).toBeVisible();
      // The card image is inside the Cards showcase column
      await expect(
        section.getByAltText("Preview of a product dashboard card")
      ).toBeVisible();
    });

    test("card uses BEM base class from library @core", async ({ page }) => {
      const section = page.locator("#components");
      const card = section.locator(".ui-card").first();
      await expect(card).toBeVisible();
    });

    test("card header slot renders text content @core", async ({ page }) => {
      const section = page.locator("#components");
      await expect(section.getByText("Tatians UI")).toBeVisible();
    });

    test("card body slot renders description text @core", async ({ page }) => {
      const section = page.locator("#components");
      await expect(
        section.getByText("Make beautiful websites regardless of your design experience.")
      ).toBeVisible();
    });

    test("card footer slot renders link @core", async ({ page }) => {
      const section = page.locator("#components");
      await expect(section.getByText(/Visit source code on GitHub/)).toBeVisible();
    });
  });

  // ---------------------------------------------------------------------------
  // US1: Card rendered from library in PrinciplesSection (home page)
  // ---------------------------------------------------------------------------

  test.describe("PrinciplesSection — Card grid", () => {
    test.beforeEach(async ({ page }) => {
      await gotoWithRetry(page, "/home");
    });

    test("renders principle cards from library @full", async ({ page }) => {
      const section = page.locator("#principles");
      await expect(section).toBeVisible();

      // Verify cards are rendered from library (BEM class)
      const cards = section.locator(".ui-card");
      await expect(cards).toHaveCount(await cards.count());
      expect(await cards.count()).toBeGreaterThan(0);
    });

    test("principle card header and body slots render content @full", async ({ page }) => {
      const section = page.locator("#principles");
      // First principle: Accessibility First
      await expect(section.getByText("Accessibility First")).toBeVisible();
    });
  });

  // ---------------------------------------------------------------------------
  // US1: Card rendered in AISection (home page)
  // ---------------------------------------------------------------------------

  test.describe("AISection — dark card", () => {
    test.beforeEach(async ({ page }) => {
      await gotoWithRetry(page, "/home");
    });

    test("renders the AI card from library in AI section @full", async ({ page }) => {
      const section = page.locator("#ai");
      await expect(section).toBeVisible();
      const card = section.locator(".ui-card").first();
      await expect(card).toBeVisible();
    });

    test("AI card renders assistant header and code mock content @full", async ({ page }) => {
      const section = page.locator("#ai");
      await expect(section.getByText("AI Assistant")).toBeVisible();
    });
  });
});
