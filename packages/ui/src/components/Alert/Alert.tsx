"use client";

import type { AlertProps } from "./types";
import { VALID_COLORS, VALID_VARIANTS, VALID_RADII } from "./types";
import { CloseIcon } from "../icons";
import "./Alert.css";

/** Returns an SVG icon appropriate for the given alert color. */
function AlertIcon({ color }: { color: string }) {
  if (color === "success") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="20"
        height="20"
        aria-hidden="true"
        className="ui-alert__icon"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    );
  }

  if (color === "warning") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="20"
        height="20"
        aria-hidden="true"
        className="ui-alert__icon"
      >
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    );
  }

  if (color === "danger") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="20"
        height="20"
        aria-hidden="true"
        className="ui-alert__icon"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="15" y1="9" x2="9" y2="15" />
        <line x1="9" y1="9" x2="15" y2="15" />
      </svg>
    );
  }

  // default, primary, secondary → info circle
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="20"
      height="20"
      aria-hidden="true"
      className="ui-alert__icon"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

/**
 * Alert component for displaying temporary notifications with color and
 * variant support, visibility control, and slot customization.
 *
 * @see spec.md
 */
export function Alert({
  color = "default",
  variant = "flat",
  radius = "md",
  title,
  description,
  isVisible = true,
  onVisibleChange,
  onClose,
  customStyles,
  slots,
  closeable = true,
  testId = "ui-alert",
  className,
}: AlertProps) {
  const safeColor = VALID_COLORS.includes(color) ? color : "default";
  const safeVariant = VALID_VARIANTS.includes(variant) ? variant : "flat";
  const safeRadius = VALID_RADII.includes(radius) ? radius : "md";

  if (process.env.NODE_ENV !== "production") {
    if (color !== safeColor)
      console.warn(`Invalid Alert color: "${color}". Using "default".`);
    if (variant !== safeVariant)
      console.warn(`Invalid Alert variant: "${variant}". Using "flat".`);
    if (radius !== safeRadius)
      console.warn(`Invalid Alert radius: "${radius}". Using "md".`);
  }

  if (!isVisible) return null;

  const handleClose = () => {
    onVisibleChange?.(false);
    onClose?.();
  };

  const slotClass = (slot: string) => customStyles?.[slot as keyof typeof customStyles] ?? "";

  const baseClass = [
    "ui-alert",
    `ui-alert--color-${safeColor}`,
    `ui-alert--variant-${safeVariant}`,
    `ui-alert--radius-${safeRadius}`,
    slotClass("base"),
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const iconWrapperClass = [
    "ui-alert__icon-wrapper",
    slotClass("iconWrapper"),
  ]
    .filter(Boolean)
    .join(" ");

  const mainWrapperClass = [
    "ui-alert__main-wrapper",
    slotClass("mainWrapper"),
  ]
    .filter(Boolean)
    .join(" ");

  const titleClass = ["ui-alert__title", slotClass("title")]
    .filter(Boolean)
    .join(" ");

  const descriptionClass = [
    "ui-alert__description",
    slotClass("description"),
  ]
    .filter(Boolean)
    .join(" ");

  const closeButtonClass = [
    "ui-alert__close-button",
    slotClass("closeButton"),
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      role="alert"
      className={baseClass}
      data-testid={testId}
      data-visible="true"
      data-closeable={closeable ? "true" : undefined}
      data-has-title={title !== undefined ? "true" : undefined}
      data-has-description={description !== undefined ? "true" : undefined}
    >
      {/* iconWrapper slot */}
      {slots?.iconWrapper ?? (
        <div className={iconWrapperClass}>
          {slots?.alertIcon ?? <AlertIcon color={safeColor} />}
        </div>
      )}

      {/* mainWrapper slot */}
      {slots?.mainWrapper ?? (
        <div className={mainWrapperClass}>
          {title !== undefined && (
            <div className={titleClass}>
              {slots?.title ?? title}
            </div>
          )}
          {description !== undefined && (
            <div className={descriptionClass}>
              {slots?.description ?? description}
            </div>
          )}
        </div>
      )}

      {/* closeButton slot */}
      {closeable &&
        (slots?.closeButton ?? (
          <button
            type="button"
            className={closeButtonClass}
            aria-label="Close"
            onClick={handleClose}
          >
            <CloseIcon size={16} aria-hidden="true" />
          </button>
        ))}
    </div>
  );
}

Alert.displayName = "Alert";
