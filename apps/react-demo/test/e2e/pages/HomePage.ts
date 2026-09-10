/**
 * HomePage - E2E Page Object for the demo landing page (/home, also served at /).
 *
 * Backs the card, home-hero, home-showcase, home-features-principles, home-ai,
 * home-footer, home-hero-a11y and home-cta-routing features.
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

/** [url, target, features] tuples captured from window.open */
export type WindowOpenCall = [string, string, string];

type WindowWithOpenCalls = Window & { __openCalls?: WindowOpenCall[] };

/** Landing sections are addressed by their anchor id — they are <section> without a name */
export type HomeSection = "hero" | "features" | "components" | "principles" | "ai";

export class HomePage {
  readonly page: Page;
  readonly topbar: Locator;
  readonly footer: Locator;
  readonly mainLandmark: Locator;
  readonly skipLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.topbar = page.getByTestId("main-topbar");
    this.footer = page.getByTestId("main-footer");
    this.mainLandmark = page.getByRole("main");
    this.skipLink = page.getByRole("link", { name: "Skip to main content" });
  }

  async goto(path = "/home") {
    await gotoWithRetry(this.page, path);
    await this.section("hero").waitFor({ state: "visible", timeout: 10000 });
  }

  section(name: HomeSection): Locator {
    return this.page.locator(`#${name}`);
  }

  sectionHeading(name: HomeSection, heading: string): Locator {
    return this.section(name).getByRole("heading", { name: heading });
  }

  sectionText(name: HomeSection, text: string | RegExp): Locator {
    return this.section(name).getByText(text);
  }

  sectionImage(name: HomeSection, altText: string): Locator {
    return this.section(name).getByAltText(altText);
  }

  /** Cards of a section, matched by the BEM class the story asserts */
  cardsIn(name: HomeSection, cssClass: string): Locator {
    return this.section(name).locator(`.${cssClass}`);
  }

  footerHeading(heading: string): Locator {
    return this.footer.getByRole("heading", { name: heading });
  }

  footerLink(name: string): Locator {
    return this.footer.getByRole("link", { name });
  }

  footerImage(altText: string): Locator {
    return this.footer.getByRole("img", { name: altText });
  }

  ctaButton(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  async clickCta(testId: string) {
    await this.ctaButton(testId).click();
  }

  /**
   * Navigate with window.open stubbed, so CTA scenarios can assert the arguments
   * without a real popup. Must run before the navigation to install the init script.
   */
  async gotoTrackingWindowOpen(path = "/") {
    await this.page.addInitScript(() => {
      const calls: WindowOpenCall[] = [];
      (window as WindowWithOpenCalls).__openCalls = calls;
      window.open = ((url?: string | URL, target?: string, features?: string) => {
        calls.push([String(url ?? ""), String(target ?? ""), String(features ?? "")]);
        return null;
      }) as typeof window.open;
    });
    await this.goto(path);
  }

  async getWindowOpenCalls(): Promise<WindowOpenCall[]> {
    return this.page.evaluate(() => (window as WindowWithOpenCalls).__openCalls ?? []);
  }

  /**
   * Navigate while recording every request that looks like an AI provider call.
   * The landing page must render its AI showcase without contacting any model.
   */
  async gotoTrackingAiRequests(sink: string[], path = "/") {
    this.page.on("request", (request) => {
      if (/openai|anthropic|\/ai\/|\/generate/i.test(request.url())) {
        sink.push(request.url());
      }
    });
    await this.goto(path);
  }
}
