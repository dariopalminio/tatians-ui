import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useToastTimer, type UseToastTimerOptions } from "./useToastTimer";

/** Longest delay that setTimeout accepts: 2^31 - 1 ms. */
const MAX_DELAY = 2_147_483_647;

const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

function setup(options: Partial<UseToastTimerOptions> = {}) {
  const onClose = vi.fn();
  let current: UseToastTimerOptions = { isVisible: true, isPaused: false, onClose, ...options };
  const { rerender, unmount } = renderHook((props: UseToastTimerOptions) => useToastTimer(props), {
    initialProps: current,
  });
  const update = (changes: Partial<UseToastTimerOptions>) => {
    current = { ...current, ...changes };
    rerender(current);
  };
  return { onClose, update, unmount };
}

describe("useToastTimer", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  // ─── Expiration ──────────────────────────────────────────────────────────

  describe("expiration", () => {
    it("takes 5000 ms by default", () => {
      const { onClose } = setup();
      advance(4999);
      expect(onClose).not.toHaveBeenCalled();
      advance(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("does not call onClose before its time", () => {
      const { onClose } = setup({ timeout: 3000 });
      advance(2900);
      expect(onClose).not.toHaveBeenCalled();
      advance(100);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("calls onClose only once when the consumer ignores it", () => {
      const { onClose, update } = setup({ timeout: 3000 });
      advance(3000);
      update({ isPaused: true });
      update({ isPaused: false });
      advance(60_000);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("does not fail without onClose", () => {
      setup({ timeout: 3000, onClose: undefined });
      expect(() => advance(3000)).not.toThrow();
    });
  });

  // ─── Disabled ────────────────────────────────────────────────────────────

  describe("disabled", () => {
    it.each([0, -1, -3000, NaN, Infinity, -Infinity])("never expires with timeout=%d", (timeout) => {
      const { onClose } = setup({ timeout });
      expect(vi.getTimerCount()).toBe(0);
      advance(60_000);
      expect(onClose).not.toHaveBeenCalled();
    });

    it("does not close at once with a timeout above the limit of setTimeout", () => {
      const { onClose } = setup({ timeout: MAX_DELAY + 1 });
      advance(60_000);
      expect(onClose).not.toHaveBeenCalled();
      advance(MAX_DELAY - 60_000);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  // ─── Pause ───────────────────────────────────────────────────────────────

  describe("pause", () => {
    it("stops the countdown and resumes with the remaining time", () => {
      const { onClose, update } = setup({ timeout: 3000 });
      advance(1000);
      update({ isPaused: true });
      advance(10_000);
      expect(onClose).not.toHaveBeenCalled();

      update({ isPaused: false });
      advance(1999);
      expect(onClose).not.toHaveBeenCalled();
      advance(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("adds up the visible time over several pauses", () => {
      const { onClose, update } = setup({ timeout: 3000 });
      for (let i = 0; i < 2; i++) {
        advance(1000);
        update({ isPaused: true });
        advance(5000);
        update({ isPaused: false });
      }
      advance(999);
      expect(onClose).not.toHaveBeenCalled();
      advance(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("keeps the full time when it starts paused", () => {
      const { onClose, update } = setup({ timeout: 3000, isPaused: true });
      advance(10_000);
      update({ isPaused: false });
      advance(2999);
      expect(onClose).not.toHaveBeenCalled();
      advance(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  // ─── Restart ─────────────────────────────────────────────────────────────

  describe("restart", () => {
    it("starts over each time the Toast is shown", () => {
      const { onClose, update } = setup({ timeout: 3000 });
      advance(2000);
      update({ isVisible: false });
      update({ isVisible: true });
      advance(2999);
      expect(onClose).not.toHaveBeenCalled();
      advance(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("can expire again on the next appearance", () => {
      const { onClose, update } = setup({ timeout: 3000 });
      advance(3000);
      update({ isVisible: false });
      update({ isVisible: true });
      advance(3000);
      expect(onClose).toHaveBeenCalledTimes(2);
    });

    // @unit scenario of toast.feature: keep the name in sync (`pnpm lint:spec`).
    it("Changing the time limit restarts the countdown", () => {
      const { onClose, update } = setup({ timeout: 3000 });
      advance(2000);
      update({ timeout: 5000 });
      advance(4999);
      expect(onClose).not.toHaveBeenCalled();
      advance(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("does not start over when onClose changes, and calls the latest one", () => {
      const { onClose, update } = setup({ timeout: 3000 });
      const latestOnClose = vi.fn();
      advance(2000);
      update({ onClose: latestOnClose });
      advance(1000);
      expect(onClose).not.toHaveBeenCalled();
      expect(latestOnClose).toHaveBeenCalledTimes(1);
    });
  });

  // ─── Cancellation ────────────────────────────────────────────────────────

  describe("cancellation", () => {
    it("does not count while the Toast is hidden", () => {
      const { onClose } = setup({ timeout: 3000, isVisible: false });
      advance(60_000);
      expect(onClose).not.toHaveBeenCalled();
    });

    it("cancels the countdown when the Toast is hidden", () => {
      const { onClose, update } = setup({ timeout: 3000 });
      advance(1000);
      update({ isVisible: false });
      expect(vi.getTimerCount()).toBe(0);
      advance(3000);
      expect(onClose).not.toHaveBeenCalled();
    });

    it("cancels the countdown on unmount", () => {
      const { onClose, unmount } = setup({ timeout: 3000 });
      advance(1000);
      unmount();
      expect(vi.getTimerCount()).toBe(0);
      advance(3000);
      expect(onClose).not.toHaveBeenCalled();
    });
  });
});
