"use client";

import type { ModalContentProps } from "./types";
import { useModalContext } from "./ModalContext";

/**
 * ModalContent is the visual dialog box.
 * Uses a render prop to provide `onClose` to child components.
 *
 * @example
 * <ModalContent>
 *   {(onClose) => (
 *     <>
 *       <ModalHeader>Title</ModalHeader>
 *       <ModalBody>Content</ModalBody>
 *       <ModalFooter>
 *         <Button onClick={onClose}>Close</Button>
 *       </ModalFooter>
 *     </>
 *   )}
 * </ModalContent>
 */
export function ModalContent({ children, className }: ModalContentProps) {
  const { onClose, size, scrollBehavior } = useModalContext();

  const dialogClass = [
    "ui-modal",
    `ui-modal--${size}`,
    scrollBehavior === "inside" && "ui-modal--scroll-inside",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- only stops the click from reaching the wrapper, it is not an action
    <div
      role="dialog"
      aria-modal="true"
      className={dialogClass}
      onClick={(e) => e.stopPropagation()}
    >
      {children(onClose)}
    </div>
  );
}

ModalContent.displayName = "ModalContent";
