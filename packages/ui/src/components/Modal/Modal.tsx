"use client";

import { useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import FocusTrap from "focus-trap-react";
import type { ModalProps } from "./types";
import {
  VALID_SIZES,
  VALID_PLACEMENTS,
  VALID_SCROLL_BEHAVIORS,
  VALID_BACKDROPS,
} from "./types";
import { ModalContext } from "./ModalContext";
import "./Modal.css";

/**
 * Modal dialog component.
 * Renders a portal with a focus-trapped dialog, accessible backdrop,
 * and support for keyboard/pointer dismissal.
 *
 * @see spec.md
 */
export function Modal({
  isOpen,
  onOpenChange,
  isDismissable = true,
  isKeyboardDismissDisabled = false,
  size = "md",
  placement = "auto",
  scrollBehavior = "outside",
  backdrop = "opaque",
  testId = "ui-modal",
  children,
}: ModalProps) {
  // Validate props with fallbacks
  const safeSize = VALID_SIZES.includes(size) ? size : "md";
  const safePlacement = VALID_PLACEMENTS.includes(placement) ? placement : "auto";
  const safeScrollBehavior = VALID_SCROLL_BEHAVIORS.includes(scrollBehavior)
    ? scrollBehavior
    : "outside";
  const safeBackdrop = VALID_BACKDROPS.includes(backdrop) ? backdrop : "opaque";

  if (process.env.NODE_ENV !== "production") {
    if (size !== safeSize) console.warn(`Invalid Modal size: "${size}". Using "md".`);
    if (placement !== safePlacement) console.warn(`Invalid Modal placement: "${placement}". Using "auto".`);
    if (scrollBehavior !== safeScrollBehavior) console.warn(`Invalid Modal scrollBehavior: "${scrollBehavior}". Using "outside".`);
    if (backdrop !== safeBackdrop) console.warn(`Invalid Modal backdrop: "${backdrop}". Using "opaque".`);
  }

  const onClose = useCallback(() => onOpenChange(false), [onOpenChange]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Handle Escape key
  useEffect(() => {
    if (!isOpen || isKeyboardDismissDisabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isKeyboardDismissDisabled, onClose]);

  // Lock body scroll
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  if (!isOpen || typeof document === "undefined") return null;

  const backdropClass = [
    "ui-modal-backdrop",
    `ui-modal-backdrop--${safeBackdrop}`,
  ].join(" ");

  const wrapperClass = [
    "ui-modal-wrapper",
    `ui-modal-wrapper--${safePlacement}`,
    safeScrollBehavior === "outside" && "ui-modal-wrapper--scroll-outside",
  ]
    .filter(Boolean)
    .join(" ");

  const handleWrapperClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && isDismissable) {
      onClose();
    }
  };

  return createPortal(
    <ModalContext.Provider
      value={{ onClose, size: safeSize, scrollBehavior: safeScrollBehavior }}
    >
      {/* Accessible backdrop — blocks pointer interaction with background */}
      <div
        className={backdropClass}
        aria-hidden="true"
        onClick={isDismissable ? onClose : undefined}
        data-testid={`${testId}-backdrop`}
      />

      {/* Focus trap container */}
      <FocusTrap
        focusTrapOptions={{
          escapeDeactivates: false,
          clickOutsideDeactivates: false,
          returnFocusOnDeactivate: true,
          fallbackFocus: () => wrapperRef.current ?? document.body,
        }}
      >
        {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- clicking outside is a pointer shortcut; Escape closes the modal from the keyboard */}
        <div
          ref={wrapperRef}
          className={wrapperClass}
          data-testid={testId}
          onClick={handleWrapperClick}
        >
          {children}
        </div>
      </FocusTrap>
    </ModalContext.Provider>,
    document.body
  );
}

Modal.displayName = "Modal";
