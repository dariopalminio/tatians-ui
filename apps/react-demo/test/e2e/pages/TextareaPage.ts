/**
 * TextareaPage - E2E Page Object for the Textarea demo page (/textarea).
 *
 * Every Textarea of the demo is addressed by its root testId. The library
 * derives the testIds of its parts from it: `{testId}-input` (the native
 * `<textarea>`) and `{testId}-label`. The controlled comment example also
 * renders `{testId}-last-change`, the last value emitted by `onChange` with
 * line breaks shown as `\n`.
 *
 * `field()` uses the derived testId because the page renders several
 * structurally identical textboxes; the accessible name and description are
 * asserted separately on that locator.
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

/** Vertical metrics of the control, in px. */
interface ControlMetrics {
  clientHeight: number;
  scrollHeight: number;
  paddingBlock: number;
  lineHeight: number;
}

export class TextareaPage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Textarea", level: 1 });
  }

  async goto() {
    await gotoWithRetry(this.page, "/textarea");
    await this.heading.waitFor({ state: "visible", timeout: 5000 });
  }

  // ── Locators ──────────────────────────────────────────────────────────────

  root(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  /** The native `<textarea>` of the Textarea. */
  field(testId: string): Locator {
    return this.page.getByTestId(`${testId}-input`);
  }

  label(testId: string): Locator {
    return this.page.getByTestId(`${testId}-label`);
  }

  /** Last value emitted by `onChange`, rendered by the controlled demo example. */
  lastChange(testId: string): Locator {
    return this.page.getByTestId(`${testId}-last-change`);
  }

  /**
   * Helper text currently linked to the field (description or error message).
   * HelperText accepts no testId of its own, so it is resolved through the
   * field's `aria-describedby`, which is also how assistive technology reads it.
   */
  async helperText(testId: string): Promise<Locator> {
    const describedBy = await this.field(testId).getAttribute("aria-describedby");
    return this.page.locator(`[id="${describedBy ?? "__no-helper-text__"}"]`);
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Writes the given lines at the end of the field, pressing Enter between them. */
  async typeLines(testId: string, lines: string[]) {
    const field = this.field(testId);
    await field.click();
    await field.press("End");
    for (const [index, line] of lines.entries()) {
      if (index > 0) await field.press("Enter");
      await field.pressSequentially(line);
    }
  }

  /** Writes `count` numbered lines ("Línea 1", "Línea 2", …). */
  async typeNumberedLines(testId: string, count: number) {
    await this.typeLines(
      testId,
      Array.from({ length: count }, (_, index) => `Línea ${index + 1}`)
    );
  }

  /**
   * Tries to write into a field that may not accept input (disabled or
   * read-only): focuses it without actionability checks and types with the
   * keyboard, so the attempt itself never fails.
   */
  async tryToType(testId: string, text: string) {
    await this.field(testId).focus();
    await this.page.keyboard.type(text);
  }

  // ── Readings ──────────────────────────────────────────────────────────────

  async value(testId: string): Promise<string> {
    return this.field(testId).inputValue();
  }

  private async metrics(testId: string): Promise<ControlMetrics> {
    const field = this.field(testId);
    await field.waitFor({ state: "visible", timeout: 5000 });
    return field.evaluate((node) => {
      const style = window.getComputedStyle(node);
      return {
        clientHeight: node.clientHeight,
        scrollHeight: node.scrollHeight,
        paddingBlock: parseFloat(style.paddingTop) + parseFloat(style.paddingBottom),
        lineHeight: parseFloat(style.lineHeight),
      };
    });
  }

  /** Visible height of the field's text area, in lines (rounded). */
  async heightInLines(testId: string): Promise<number> {
    const { clientHeight, paddingBlock, lineHeight } = await this.metrics(testId);
    return Math.round((clientHeight - paddingBlock) / lineHeight);
  }

  /** Whether part of the content is hidden and reachable by scrolling. */
  async isScrollable(testId: string): Promise<boolean> {
    const { clientHeight, scrollHeight } = await this.metrics(testId);
    const overflowY = await this.field(testId).evaluate(
      (node) => window.getComputedStyle(node).overflowY
    );
    return scrollHeight - clientHeight > 1 && overflowY !== "hidden";
  }
}
