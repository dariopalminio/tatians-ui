import { useEffect, useRef } from "react";

const DEFAULT_TIMEOUT_MS = 5000;

/** setTimeout runs at once with a delay above 2^31 - 1 ms (about 24 days). */
const MAX_TIMEOUT_MS = 2 ** 31 - 1;

export interface UseToastTimerOptions {
  isVisible: boolean;
  /** Stops the countdown, which later continues with the remaining time. */
  isPaused: boolean;
  /** Visible time in milliseconds. 0, negative or non-finite: never expires. */
  timeout?: number;
  onClose?: () => void;
}

/**
 * Calls `onClose` once when the Toast has been visible for `timeout`, pauses
 * excluded. The countdown starts over only when `isVisible` or `timeout` change.
 */
export function useToastTimer({
  isVisible,
  isPaused,
  timeout = DEFAULT_TIMEOUT_MS,
  onClose,
}: UseToastTimerOptions): void {
  // Read through a ref so that a new function on each render restarts nothing.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  /** Milliseconds left, or null when there is nothing to count. */
  const remainingRef = useRef<number | null>(null);

  // This effect must stay before the next one, which reads the value it sets.
  useEffect(() => {
    const canExpire = isVisible && Number.isFinite(timeout) && timeout > 0;
    remainingRef.current = canExpire ? Math.min(timeout, MAX_TIMEOUT_MS) : null;
  }, [isVisible, timeout]);

  useEffect(() => {
    if (isPaused || remainingRef.current === null) return;

    const startedAt = performance.now();
    const timer = setTimeout(() => {
      remainingRef.current = null;
      onCloseRef.current?.();
    }, remainingRef.current);

    return () => {
      clearTimeout(timer);
      if (remainingRef.current === null) return;
      const elapsed = performance.now() - startedAt;
      remainingRef.current = Math.max(0, remainingRef.current - elapsed);
    };
  }, [isVisible, timeout, isPaused]);
}
