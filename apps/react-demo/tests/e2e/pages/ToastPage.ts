/**
 * ToastPage - E2E Page Object for the Toast demo page (/toast).
 *
 * Every Toast of the demo is addressed by its root testId. The gallery uses the
 * default one, `ui-toast-{variant}`. The self-closing examples also render
 * `{testId}-close-requests`, the number of times each Toast has called `onClose`.
 *
 * Time is simulated with the Playwright clock. `goto()` installs it before
 * navigating, so the page loads normally, and the first action that shows a
 * self-closing Toast stops it before: from then on time only advances with
 * `passTime()`. CSS animations are not affected and always run in real time.
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

/** Simulated time when the page loads, and later time at which it is stopped. */
const CLOCK_START = new Date("2026-01-01T10:00:00Z");
const CLOCK_STOP = new Date("2026-01-01T11:00:00Z");

const GALLERY_VARIANTS = ["success", "error", "warning", "info", "default"] as const;

/** Default icon of a variant, as rendered. */
export interface ToastIconShape {
  shape: string;
  isDecorative: boolean;
}

/** Colors of a Toast that depend on the theme. */
export interface ToastColors {
  background: string;
  border: string;
  icon: string;
  text: string;
}

type AnimationRecorderWindow = Window & { __toastAnimations?: string[] };

export class ToastPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly saveButton: Locator;
  readonly exportButton: Locator;
  readonly noteField: Locator;

  /** Scope of the accessibility audit: the five variants. */
  readonly gallerySelector = '[data-testid="toast-gallery"]';
  readonly galleryVariants = GALLERY_VARIANTS;

  private isClockStopped = false;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Toast", level: 1 });
    this.saveButton = page.getByRole("button", { name: "Guardar cambios" });
    this.exportButton = page.getByRole("button", { name: "Exportar informes" });
    this.noteField = page.getByLabel("Nota", { exact: true });
  }

  async goto() {
    await this.page.clock.install({ time: CLOCK_START });
    await gotoWithRetry(this.page, "/toast");
    await this.heading.waitFor({ state: "visible", timeout: 5000 });
  }

  // ── Locators ──────────────────────────────────────────────────────────────

  toast(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  variant(variant: string): Locator {
    return this.toast(`ui-toast-${variant}`);
  }

  closeButton(testId: string): Locator {
    return this.toast(testId).getByRole("button", { name: "Close" });
  }

  /** Region of the Toast that screen readers announce. */
  message(testId: string, role: "status" | "alert"): Locator {
    return this.toast(testId).getByRole(role);
  }

  /** Message text that is still hidden from screen readers. */
  unannouncedText(testId: string): Locator {
    return this.toast(testId).locator('.ui-toast__message [aria-hidden="true"]');
  }

  customIcon(testId: string): Locator {
    return this.page.getByTestId(`${testId}-glyph`);
  }

  /** Default icons are decorative SVGs, so there is no role or name to query. */
  defaultIcon(testId: string): Locator {
    return this.toast(testId).locator(".ui-toast__icon svg");
  }

  /** Number of times the Toast has called `onClose`. */
  closeRequests(testId: string): Locator {
    return this.page.getByTestId(`${testId}-close-requests`);
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Shows a self-closing Toast. */
  async saveChanges() {
    await this.stopClock();
    await this.saveButton.click();
  }

  /** Shows two self-closing Toasts at the same time. */
  async exportReports() {
    await this.stopClock();
    await this.exportButton.click();
  }

  /** Stops the time the first time it is called and starts recording animations. */
  private async stopClock() {
    if (this.isClockStopped) return;
    this.isClockStopped = true;
    await this.recordAnimations();
    await this.page.clock.pauseAt(CLOCK_STOP);
  }

  /**
   * Advances the simulated time. React must have handled the previous action by then,
   * or the countdown would pause or resume late, and the result must be on the page
   * when the next step checks it.
   */
  async passTime(seconds: number) {
    await this.waitForReact();
    await this.page.clock.runFor(Math.round(seconds * 1000));
    await this.waitForReact();
  }

  /**
   * Waits until React finishes the renders and effects in progress. React leaves those of
   * a pointer event for a later task, which it queues with a MessageChannel. This queues
   * its own messages behind: one for the render, one for its effects and one more because
   * the browser may not keep the order between two channels.
   */
  private async waitForReact() {
    await this.page.evaluate(
      () =>
        new Promise<void>((resolve) => {
          let pendingMessages = 3;
          const { port1, port2 } = new MessageChannel();
          port1.onmessage = () => {
            pendingMessages -= 1;
            if (pendingMessages > 0) port2.postMessage(null);
            else resolve();
          };
          port2.postMessage(null);
        })
    );
  }

  async close(testId: string) {
    await this.closeButton(testId).click();
  }

  async pointAt(testId: string) {
    await this.toast(testId).hover();
  }

  async pointAway() {
    await this.heading.hover();
  }

  /** Reaches the close button with Tab from the button that shows the Toast. */
  async tabToCloseButton(testId: string) {
    await this.saveButton.focus();
    await this.page.keyboard.press("Tab");
    await this.toast(testId).locator(":focus").waitFor({ state: "visible", timeout: 2000 });
  }

  /** Leaves the Toast with Shift+Tab, back to the button that shows it. */
  async tabOutOfToast() {
    await this.page.keyboard.press("Shift+Tab");
  }

  async pressKey(key: string) {
    await this.page.keyboard.press(key);
  }

  async addNote(note: string) {
    await this.noteField.click();
    await this.page.keyboard.type(note);
    await this.page.keyboard.press("Enter");
  }

  /** Types wherever the focus is, without moving it. */
  async keepTyping(text: string) {
    await this.page.keyboard.type(text);
  }

  /** Notes every animation that starts from now on, by the testId of its element. */
  private async recordAnimations() {
    await this.page.evaluate(() => {
      const played: string[] = [];
      (window as AnimationRecorderWindow).__toastAnimations = played;
      document.addEventListener("animationstart", (event) => {
        played.push((event.target as Element).getAttribute("data-testid") ?? "");
      });
    });
  }

  /** Waits until the gallery is fully opaque and its messages are exposed. */
  async waitForSettledGallery() {
    const gallery = this.page.locator(this.gallerySelector);
    await gallery.evaluate((node) =>
      Promise.all(node.getAnimations({ subtree: true }).map((animation) => animation.finished))
        .then(() => undefined)
    );
    await gallery
      .locator('.ui-toast__message [aria-hidden="true"]')
      .first() // any of them: the wait ends when none is left
      .waitFor({ state: "detached", timeout: 2000 });
  }

  // ── Readings ──────────────────────────────────────────────────────────────

  /** Number of animations played by the Toast since the time was stopped. */
  async playedAnimations(testId: string): Promise<number> {
    return this.page.evaluate(
      (id) =>
        ((window as AnimationRecorderWindow).__toastAnimations ?? []).filter(
          (played) => played === id
        ).length,
      testId
    );
  }

  /** Default icons of the five variants, in the order of `galleryVariants`. */
  async galleryIcons(): Promise<ToastIconShape[]> {
    return Promise.all(
      this.galleryVariants.map((variant) =>
        this.defaultIcon(`ui-toast-${variant}`).evaluate((node) => ({
          shape: node.innerHTML,
          isDecorative: node.getAttribute("aria-hidden") === "true",
        }))
      )
    );
  }

  async colors(testId: string): Promise<ToastColors> {
    return this.toast(testId).evaluate((node) => {
      const root = window.getComputedStyle(node);
      const icon = node.querySelector(".ui-toast__icon");
      return {
        background: root.backgroundColor,
        border: root.borderTopColor,
        icon: icon ? window.getComputedStyle(icon).color : "",
        text: root.color,
      };
    });
  }

  /** Colors of the five variants, in the order of `galleryVariants`. */
  async galleryColors(): Promise<ToastColors[]> {
    return Promise.all(this.galleryVariants.map((variant) => this.colors(`ui-toast-${variant}`)));
  }

  /** Whether the element shows an outline, the focus indicator of the library. */
  async hasFocusIndicator(locator: Locator): Promise<boolean> {
    return locator.evaluate((node) => {
      const style = window.getComputedStyle(node);
      return style.outlineStyle !== "none" && parseFloat(style.outlineWidth) >= 2;
    });
  }
}
