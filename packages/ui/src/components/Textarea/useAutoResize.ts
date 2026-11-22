"use client";

import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { computeTextareaHeight } from "./textareaUtils";

/**
 * `useLayoutEffect` in the browser, `useEffect` on the server, where layout
 * effects do not run and React would warn about them.
 */
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Ratio applied to the font size when the computed line height is `normal`. */
const NORMAL_LINE_HEIGHT_RATIO = 1.5;

/** Font size assumed when the computed one cannot be read. */
const FALLBACK_FONT_SIZE_PX = 16;

export interface UseAutoResizeOptions {
  /** Minimum height, in lines (already normalised). */
  minRows: number;
  /** Maximum height, in lines (already normalised). `undefined` means no limit. */
  maxRows?: number;
  /** Whether the auto-resize is active. When `false`, the hook leaves the styles alone. */
  enabled: boolean;
  /** Current value of the control, so controlled updates trigger a new measurement. */
  value?: unknown;
}

function toPx(value: string): number {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Measures the control and writes its auto-resized `height` / `overflow-y`.
 * The height is reset to `auto` first, so `scrollHeight` reflects the content
 * and the control can also shrink.
 */
function resize(node: HTMLTextAreaElement, minRows: number, maxRows: number | undefined) {
  const view = node.ownerDocument.defaultView ?? window;
  const style = view.getComputedStyle(node);

  const fontSize = toPx(style.fontSize) || FALLBACK_FONT_SIZE_PX;
  const parsedLineHeight = parseFloat(style.lineHeight);
  // AI: `line-height: normal` computes to the keyword, not to px. The CSS sets
  // an explicit line height, so this fallback only applies to consumer overrides.
  const lineHeight =
    Number.isFinite(parsedLineHeight) && parsedLineHeight > 0
      ? parsedLineHeight
      : fontSize * NORMAL_LINE_HEIGHT_RATIO;

  node.style.height = "auto";

  const { height, overflowY } = computeTextareaHeight({
    scrollHeight: node.scrollHeight,
    lineHeight,
    paddingBlock: toPx(style.paddingTop) + toPx(style.paddingBottom),
    borderBlock: toPx(style.borderTopWidth) + toPx(style.borderBottomWidth),
    minRows,
    maxRows,
  });

  node.style.height = `${height}px`;
  node.style.overflowY = overflowY;
}

/**
 * Adjusts the height of a `<textarea>` to its content, between `minRows` and
 * `maxRows` lines. Past `maxRows` the height stops growing and the content
 * scrolls (`overflow-y: auto`).
 *
 * The height is recomputed:
 * - on mount and whenever `value`, `minRows`, `maxRows` or `enabled` change;
 * - on every `input` event of the control (uncontrolled mode);
 * - when the control's width changes (the text re-wraps), through
 *   `ResizeObserver` when available.
 *
 * The height changes immediately, without transition, so it honours
 * `prefers-reduced-motion` by construction.
 *
 * With `enabled = false` the hook does not listen to anything, and clears the
 * inline `height` / `overflow-y` only if it had written them before (so
 * consumer styles are never touched).
 *
 * @example
 * ```tsx
 * const ref = useRef<HTMLTextAreaElement>(null);
 * useAutoResize(ref, { minRows: 3, maxRows: 6, enabled: true, value });
 * return <textarea ref={ref} rows={3} value={value} onChange={…} />;
 * ```
 */
export function useAutoResize(
  ref: RefObject<HTMLTextAreaElement | null>,
  { minRows, maxRows, enabled, value }: UseAutoResizeOptions
): void {
  /** Whether the inline styles currently on the node were written by this hook. */
  const hasAppliedStyles = useRef(false);

  // ── Measurement on mount and on prop changes ──────────────────────────
  useIsomorphicLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!enabled) {
      if (hasAppliedStyles.current) {
        node.style.removeProperty("height");
        node.style.removeProperty("overflow-y");
        hasAppliedStyles.current = false;
      }
      return;
    }

    resize(node, minRows, maxRows);
    hasAppliedStyles.current = true;
  }, [ref, enabled, minRows, maxRows, value]);

  // ── Measurement on user input and on width changes ────────────────────
  useEffect(() => {
    const node = ref.current;
    if (!node || !enabled) return undefined;

    const handleInput = () => {
      resize(node, minRows, maxRows);
      hasAppliedStyles.current = true;
    };
    node.addEventListener("input", handleInput);

    let observer: ResizeObserver | undefined;
    const view = node.ownerDocument.defaultView;
    if (view && typeof view.ResizeObserver === "function") {
      let lastWidth: number | null = null;
      observer = new view.ResizeObserver((entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        const width = entry.contentRect.width;
        // AI: the first notification only reports the initial size; later
        // ones that keep the width (e.g. our own height changes) are ignored.
        if (lastWidth !== null && width !== lastWidth) handleInput();
        lastWidth = width;
      });
      observer.observe(node);
    }

    return () => {
      node.removeEventListener("input", handleInput);
      observer?.disconnect();
    };
  }, [ref, enabled, minRows, maxRows]);
}
