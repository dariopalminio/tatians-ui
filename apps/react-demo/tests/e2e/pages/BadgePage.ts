/**
 * BadgePage - E2E Page Object for the Badge demo page (/badge).
 *
 * Every Badge of the demo is addressed by its root testId. Its indicator is
 * `{testId}-indicator`, rendered by the component, and its child is
 * `{testId}-child`, rendered by the demo. The gallery has one Badge for each
 * combination of color and variant, `badge-gallery-{color}-{variant}`.
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";
import { DemoPage } from "./DemoPage";

const COLORS = ["default", "primary", "secondary", "success", "warning", "danger"] as const;
const VARIANTS = ["solid", "flat", "faded"] as const;

type BadgeVariant = (typeof VARIANTS)[number];

/** Tokens that color each variant, without the `--ui-badge-{color}-` prefix. */
const VARIANT_TOKENS: Record<BadgeVariant, { background: string; text: string }> = {
  solid: { background: "solid-bg", text: "solid-fg" },
  flat: { background: "flat-bg", text: "fg" },
  faded: { background: "faded-bg", text: "fg" },
};

/** Computed look of an indicator. */
export interface BadgeLook {
  background: string;
  text: string;
  border: string;
}

/** Look of one counter of the gallery, with the colors that its tokens define. */
export interface GalleryLook extends BadgeLook {
  color: string;
  variant: string;
  defined: { background: string; text: string };
}

/** Size and corner radius of an indicator, in pixels. */
export interface BadgeOutline {
  width: number;
  height: number;
  /** Radius as drawn: it never exceeds half of the shortest side. */
  radius: number;
}

type MarkedWindow = Window & { __isBadgePageMarked?: boolean };

export class BadgePage {
  readonly page: Page;
  readonly heading: Locator;

  /** Scope of the accessibility audit: the 18 counters and the status dot. */
  readonly gallerySelector = '[data-testid="badge-gallery"]';
  readonly galleryTestIds = COLORS.flatMap((color) =>
    VARIANTS.map((variant) => `badge-gallery-${color}-${variant}`)
  );

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Badge", level: 1, exact: true });
  }

  async goto() {
    await gotoWithRetry(this.page, "/badge");
    await this.heading.waitFor({ state: "visible", timeout: 5000 });
  }

  // ── Locators ──────────────────────────────────────────────────────────────

  badge(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  indicator(testId: string): Locator {
    return this.badge(testId).getByTestId(`${testId}-indicator`);
  }

  /** Text that the indicator shows, as opposed to its accessible description. */
  indicatorText(testId: string, text: string): Locator {
    return this.indicator(testId).getByText(text, { exact: true });
  }

  child(testId: string): Locator {
    return this.badge(testId).getByTestId(`${testId}-child`);
  }

  /** Number of times the button of the Badge has been activated. */
  activations(testId: string): Locator {
    return this.page.getByTestId(`${testId}-activations`);
  }

  buttonAfter(testId: string): Locator {
    return this.page.getByTestId(`${testId}-next`);
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Activates the button that hides its own indicator. */
  async markInboxAsRead() {
    await this.focusChild("badge-inbox");
    await this.page.keyboard.press("Enter");
  }

  async focusChild(testId: string) {
    await this.child(testId).focus();
  }

  /** Clicks in the middle of the area where the indicator covers the child. */
  async clickOverlap(testId: string) {
    await this.indicator(testId).scrollIntoViewIfNeeded();
    const { indicator, child } = await this.boxes(testId);
    const x = (Math.max(indicator.left, child.left) + Math.min(indicator.right, child.right)) / 2;
    const y = (Math.max(indicator.top, child.top) + Math.min(indicator.bottom, child.bottom)) / 2;
    await this.page.mouse.click(x, y);
  }

  /** Changes the theme, and marks the page to tell later whether it was reloaded. */
  async switchToDarkTheme() {
    await this.page.evaluate(() => {
      (window as MarkedWindow).__isBadgePageMarked = true;
    });
    await new DemoPage(this.page).useTheme("dark");
  }

  /**
   * Leaves the gallery ready to measure its contrast. axe skips the text that is
   * scrolled out of view, and the demo fades its colors when the theme changes.
   */
  async prepareGalleryAudit() {
    await this.page.locator(this.gallerySelector).scrollIntoViewIfNeeded();
    await this.page.evaluate(() =>
      Promise.all(
        document
          .getAnimations()
          .filter((animation) => animation instanceof CSSTransition)
          .map((animation) => animation.finished)
      ).then(() => undefined)
    );
  }

  // ── Readings ──────────────────────────────────────────────────────────────

  /** Whether the page is still the one where the theme was switched. */
  async isStillTheSamePage(): Promise<boolean> {
    return this.page.evaluate(() => (window as MarkedWindow).__isBadgePageMarked === true);
  }

  /** Edges of the indicator and of the child, read at the same time. */
  private async boxes(testId: string) {
    const [indicator, child] = await Promise.all(
      [this.indicator(testId), this.child(testId)].map((locator) =>
        locator.evaluate((node) => {
          const { left, right, top, bottom } = node.getBoundingClientRect();
          return { left, right, top, bottom };
        })
      )
    );
    return { indicator, child };
  }

  /** Corners of the child that the indicator covers. */
  async coveredCorners(testId: string): Promise<string[]> {
    const { indicator, child } = await this.boxes(testId);
    const corners = [
      { name: "top-left", x: child.left, y: child.top },
      { name: "top-right", x: child.right, y: child.top },
      { name: "bottom-left", x: child.left, y: child.bottom },
      { name: "bottom-right", x: child.right, y: child.bottom },
    ];
    return corners
      .filter(
        ({ x, y }) =>
          x > indicator.left && x < indicator.right && y > indicator.top && y < indicator.bottom
      )
      .map(({ name }) => name);
  }

  /** Whether the Badge overlaps the text that the demo renders next to it. */
  async coversNextText(testId: string): Promise<boolean> {
    const indicator = await this.indicator(testId).boundingBox();
    const text = await this.page.getByTestId(`${testId}-text`).boundingBox();
    if (!indicator || !text) throw new Error(`${testId}: the indicator and its text must be visible`);
    return (
      indicator.x < text.x + text.width &&
      text.x < indicator.x + indicator.width &&
      indicator.y < text.y + text.height &&
      text.y < indicator.y + indicator.height
    );
  }

  async outline(testId: string): Promise<BadgeOutline> {
    return this.indicator(testId).evaluate((node) => {
      const { width, height } = node.getBoundingClientRect();
      const radius = parseFloat(window.getComputedStyle(node).borderTopLeftRadius);
      return { width, height, radius: Math.min(radius, width / 2, height / 2) };
    });
  }

  async look(testId: string): Promise<BadgeLook> {
    return this.indicator(testId).evaluate((node) => {
      const style = window.getComputedStyle(node);
      return {
        background: style.backgroundColor,
        text: style.color,
        border: `${style.borderTopStyle} ${style.borderTopWidth} ${style.borderTopColor}`,
      };
    });
  }

  /** Color that a token of the Badge has in the active theme; transparent if undefined. */
  async definedColor(color: string, token: string): Promise<string> {
    return this.page.evaluate((name) => {
      const probe = document.createElement("span");
      probe.style.backgroundColor = `var(${name})`;
      document.body.append(probe);
      const value = window.getComputedStyle(probe).backgroundColor;
      probe.remove();
      return value;
    }, `--ui-badge-${color}-${token}`);
  }

  /** Looks of the 18 counters of the gallery. */
  async galleryLooks(): Promise<GalleryLook[]> {
    const combinations = COLORS.flatMap((color) => VARIANTS.map((variant) => ({ color, variant })));
    return Promise.all(
      combinations.map(async ({ color, variant }) => {
        const tokens = VARIANT_TOKENS[variant];
        return {
          color,
          variant,
          ...(await this.look(`badge-gallery-${color}-${variant}`)),
          defined: {
            background: await this.definedColor(color, tokens.background),
            text: await this.definedColor(color, tokens.text),
          },
        };
      })
    );
  }

  /** What assistive technology gets from the Badge: roles, names and texts. */
  async exposedContent(testId: string): Promise<string> {
    return this.badge(testId).ariaSnapshot();
  }

  async exposedChild(testId: string): Promise<string> {
    return this.child(testId).ariaSnapshot();
  }

  /** TestIds of the gallery counters whose indicator contains any of the given elements. */
  async countersWith(selectors: string[]): Promise<string[]> {
    const indicators = await this.page.evaluate(
      (all) =>
        all.map(
          (selector) =>
            document
              .querySelector(selector)
              ?.closest('[data-testid^="badge-gallery-"][data-testid$="-indicator"]')
              ?.getAttribute("data-testid") ?? ""
        ),
      selectors
    );
    return [...new Set(indicators.filter(Boolean))].map((id) => id.replace(/-indicator$/, ""));
  }
}
