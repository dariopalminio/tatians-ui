import { useEffect, useState, type RefObject } from "react";

/** Name of the exit `@keyframes` in Toast.css. */
const EXIT_ANIMATION = "ui-toast-out";

function findExitAnimation(element: HTMLElement | null): Animation | undefined {
  return element
    ?.getAnimations?.()
    .find((animation) => (animation as CSSAnimation).animationName === EXIT_ANIMATION);
}

/**
 * Keeps the Toast in the DOM while its exit animation runs.
 *
 * The browser tells when it ends, so CSS is the only place that knows its
 * duration. Without an exit animation (reduced motion, `display: none`) the
 * Toast is removed at once.
 *
 * @returns whether the Toast must be in the DOM.
 */
export function useToastPresence(isVisible: boolean, ref: RefObject<HTMLElement>): boolean {
  const [isPresent, setIsPresent] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      setIsPresent(true);
      return;
    }

    const exitAnimation = findExitAnimation(ref.current);
    if (!exitAnimation) {
      setIsPresent(false);
      return;
    }

    let isStale = false;
    const remove = () => {
      if (!isStale) setIsPresent(false);
    };
    // `finished` rejects when the animation is canceled: the Toast goes away too.
    exitAnimation.finished.then(remove, remove);

    return () => {
      isStale = true;
    };
  }, [isVisible, ref]);

  return isVisible || isPresent;
}
