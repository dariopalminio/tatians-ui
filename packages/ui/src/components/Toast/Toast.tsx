"use client";

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { CloseIcon } from "../icons";
import { ToastIcon } from "./ToastIcon";
import type { ToastProps, ToastVariant } from "./types";
import { VALID_VARIANTS } from "./types";
import { useToastPresence } from "./useToastPresence";
import { useToastTimer } from "./useToastTimer";
import "./Toast.css";

const CLOSE_ICON_SIZE = 16;

/** Time for the screen reader to register the live region before it gets its text. */
const ANNOUNCEMENT_DELAY_MS = 100;

/**
 * Tells whether the message is exposed to assistive technology.
 *
 * A `status` region inserted along with its text may not be announced: screen
 * readers react to changes in a region they already know. So the text starts
 * hidden from them, although visible, and is exposed a moment later. An `alert`
 * is announced on insertion and does not wait.
 */
function useMessageExposure(isVisible: boolean, isError: boolean): boolean {
  const [isRegionReady, setIsRegionReady] = useState(false);

  useEffect(() => {
    if (!isVisible) {
      setIsRegionReady(false);
      return;
    }
    const timer = setTimeout(() => setIsRegionReady(true), ANNOUNCEMENT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [isVisible]);

  return isVisible && (isError || isRegionReady);
}

interface ToastSurfaceProps {
  rootRef: RefObject<HTMLDivElement>;
  variant: ToastVariant;
  title?: string;
  description?: string;
  icon?: ReactNode;
  /** `false` while the Toast plays its exit animation. */
  isVisible: boolean;
  onClose?: () => void;
  timeout?: number;
  className?: string;
  testId: string;
}

/**
 * Visible part of a Toast. It only exists while the Toast is in the DOM.
 *
 * The pause state must live here: when an element is removed with the pointer
 * over it, the browser fires no `pointerleave`. Kept in `Toast`, that state
 * would leave the next appearance paused forever.
 */
function ToastSurface({
  rootRef,
  variant,
  title,
  description,
  icon,
  isVisible,
  onClose,
  timeout,
  className,
  testId,
}: ToastSurfaceProps) {
  const [isPointerOver, setIsPointerOver] = useState(false);
  const [hasFocusWithin, setHasFocusWithin] = useState(false);
  useToastTimer({ isVisible, isPaused: isPointerOver || hasFocusWithin, timeout, onClose });

  const isError = variant === "error";
  const isMessageExposed = useMessageExposure(isVisible, isError);
  const rootClass = [
    "ui-toast",
    `ui-toast--${variant}`,
    !isVisible && "ui-toast--exiting",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // A Toast that is leaving ignores activation, so a double click closes it once.
  const handleCloseClick = () => {
    if (isVisible) onClose?.();
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const staysInside = event.currentTarget.contains(event.relatedTarget);
    if (!staysInside) setHasFocusWithin(false);
  };

  return (
    <div
      ref={rootRef}
      className={rootClass}
      data-testid={testId}
      onPointerEnter={() => setIsPointerOver(true)}
      onPointerLeave={() => setIsPointerOver(false)}
      onFocus={() => setHasFocusWithin(true)}
      onBlur={handleBlur}
    >
      <span className="ui-toast__icon">{icon ?? <ToastIcon variant={variant} />}</span>

      {/* The role goes here and not on the root: live regions are read whole, and the
          announcement must not include the close button or a custom icon. */}
      <div
        className="ui-toast__message"
        role={isError ? "alert" : "status"}
        aria-live={isError ? "assertive" : "polite"}
      >
        {/* The key replaces the node, so the region gets new content to announce. */}
        <div
          key={isMessageExposed ? "exposed" : "hidden"}
          className="ui-toast__text"
          aria-hidden={isMessageExposed ? undefined : true}
        >
          {title && <div className="ui-toast__title">{title}</div>}
          {description && <div className="ui-toast__description">{description}</div>}
        </div>
      </div>

      <button
        type="button"
        className="ui-toast__close"
        aria-label="Close"
        onClick={handleCloseClick}
        data-testid={`${testId}-close`}
      >
        <CloseIcon size={CLOSE_ICON_SIZE} aria-hidden="true" testId={`${testId}-close-icon`} />
      </button>
    </div>
  );
}

/**
 * Temporary message that reports the result of an action without interrupting
 * the user.
 *
 * Visibility is controlled: the Toast calls `onClose` when its time is up or the
 * close button is activated, and the consumer hides it with `isVisible`. The
 * Toast is rendered in place; positioning it on the screen is up to the consumer.
 *
 * @example
 * ```tsx
 * const [isSaved, setIsSaved] = useState(false);
 *
 * <Toast
 *   variant="success"
 *   title="Changes saved"
 *   description="Your profile is up to date."
 *   isVisible={isSaved}
 *   onClose={() => setIsSaved(false)}
 *   testId="profile-toast-saved"
 * />
 * ```
 */
export function Toast({
  variant = "default",
  title,
  description,
  icon,
  isVisible = true,
  onClose,
  timeout,
  className,
  testId,
}: ToastProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const isPresent = useToastPresence(isVisible, rootRef);
  const safeVariant = VALID_VARIANTS.includes(variant) ? variant : "default";

  if (process.env.NODE_ENV !== "production" && variant !== safeVariant) {
    console.warn(`Invalid Toast variant: "${variant}". Using "default".`);
  }

  if (!isPresent) return null;

  return (
    <ToastSurface
      rootRef={rootRef}
      variant={safeVariant}
      title={title}
      description={description}
      icon={icon}
      isVisible={isVisible}
      onClose={onClose}
      timeout={timeout}
      className={className}
      testId={testId ?? `ui-toast-${safeVariant}`}
    />
  );
}

Toast.displayName = "Toast";
