import { vi } from "vitest";

/**
 * Simulated layout for Textarea tests. happy-dom does not lay out text, so the
 * control's metrics are faked: 24px lines, 8px + 8px padding and 1px + 1px
 * border (box-sizing: border-box). `scrollHeight` follows the number of lines
 * of the current value. Test-only; not exported from the package.
 */
export const LINE_HEIGHT = 24;
export const PADDING_BLOCK = 16;
export const BORDER_BLOCK = 2;

/** Border-box height (inline style value) of a control showing `count` lines. */
export const heightFor = (count: number) =>
  `${count * LINE_HEIGHT + PADDING_BLOCK + BORDER_BLOCK}px`;

/** Text made of `count` lines. */
export const lines = (count: number) =>
  Array.from({ length: count }, (_, index) => `Línea ${index + 1}`).join("\n");

/**
 * Installs the `scrollHeight` getter and the `getComputedStyle` spy for
 * `<textarea>` elements. Other elements keep the real `getComputedStyle`.
 * Undo with `uninstallTextareaLayout()` (and `vi.restoreAllMocks()`).
 */
export function installTextareaLayout({ lineHeight = `${LINE_HEIGHT}px` } = {}) {
  Object.defineProperty(HTMLTextAreaElement.prototype, "scrollHeight", {
    configurable: true,
    get(this: HTMLTextAreaElement) {
      const lineCount = this.value === "" ? 1 : this.value.split("\n").length;
      return lineCount * LINE_HEIGHT + PADDING_BLOCK;
    },
  });

  const original = window.getComputedStyle.bind(window);
  return vi.spyOn(window, "getComputedStyle").mockImplementation((element, pseudo) => {
    if (!(element instanceof HTMLTextAreaElement)) return original(element, pseudo);
    return {
      fontSize: "16px",
      lineHeight,
      paddingTop: "8px",
      paddingBottom: "8px",
      borderTopWidth: "1px",
      borderBottomWidth: "1px",
    } as CSSStyleDeclaration;
  });
}

/** Removes the simulated `scrollHeight` getter. */
export function uninstallTextareaLayout() {
  delete (HTMLTextAreaElement.prototype as { scrollHeight?: number }).scrollHeight;
}
