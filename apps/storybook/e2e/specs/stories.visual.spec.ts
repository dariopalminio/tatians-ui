import { expect, test } from "@playwright/test";
import { VISUAL_CASES } from "../stories";

const NOW = new Date("2027-01-01T12:00:00Z");

for (const theme of ["light", "dark"] as const) {
  test.describe(theme, () => {
    test.use({ colorScheme: theme });

    for (const { id, prepare, viewport } of VISUAL_CASES) {
      test(id, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        // Some stories show the current time
        await page.clock.setFixedTime(NOW);

        await page.goto(`/iframe.html?id=${id}&viewMode=story`);
        // Storybook adds this class when the story renders, and another one when it fails
        await expect(page.locator("body")).toHaveClass(/sb-show-main/);

        await page.evaluate((value) => {
          document.documentElement.dataset.theme = value;
          document.body.style.background = "var(--ui-bg-surface)";
          document.body.style.color = "var(--ui-fg-default)";
        }, theme);
        await prepare?.(page);

        const target = viewport ? page : page.locator("#storybook-root");
        await expect(target).toHaveScreenshot(`${id}-${theme}.png`);
      });
    }
  });
}
