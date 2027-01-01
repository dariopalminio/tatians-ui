"use client";

import { Children } from "react";
import type { BadgeProps } from "./types";
import { VALID_COLORS, VALID_PLACEMENTS, VALID_SHAPES, VALID_VARIANTS } from "./types";
import "./Badge.css";

const DEFAULT_MAX_COUNT = 99;

/** Texts that count as a number for `maxCount`, such as "120". */
const ONLY_DIGITS = /^\d+$/;

/** Returns the value if it is valid. Otherwise warns in development and returns the fallback. */
function resolveOption<T extends string>(
  prop: string,
  value: T,
  validValues: T[],
  fallback: T
): T {
  if (validValues.includes(value)) return value;
  if (process.env.NODE_ENV !== "production") {
    console.warn(`Invalid Badge ${prop}: "${value}". Using "${fallback}".`);
  }
  return fallback;
}

function formatContent(content: number | string, maxCount: number): string {
  const isCount = typeof content === "number" || ONLY_DIGITS.test(content);
  return isCount && Number(content) > maxCount ? `${maxCount}+` : String(content);
}

/**
 * Overlays an indicator with a count, a short text or a status dot on a corner
 * of its child, such as an icon, an avatar or a button. Without a child, the
 * indicator is shown on its own.
 *
 * The indicator takes neither the focus nor the clicks. Describe it with
 * `ariaLabel`: the library cannot know what the number counts.
 *
 * @example
 * ```tsx
 * <Badge content={5} color="danger" ariaLabel="5 unread messages">
 *   <AlertIcon aria-label="Notifications" />
 * </Badge>
 *
 * <Badge isDot color="success" placement="bottom-right" ariaLabel="Online">
 *   <Avatar />
 * </Badge>
 * ```
 */
export function Badge({
  children,
  content,
  isDot = false,
  maxCount = DEFAULT_MAX_COUNT,
  color = "default",
  variant = "solid",
  placement = "top-right",
  shape = "circle",
  isInvisible = false,
  ariaLabel,
  className,
  testId = "ui-badge",
}: BadgeProps) {
  const safeColor = resolveOption("color", color, VALID_COLORS, "default");
  const safeVariant = resolveOption("variant", variant, VALID_VARIANTS, "solid");
  const safePlacement = resolveOption("placement", placement, VALID_PLACEMENTS, "top-right");
  const safeShape = resolveOption("shape", shape, VALID_SHAPES, "circle");

  const hasChild = Children.toArray(children).length > 0;
  const hasContent = content !== undefined && content !== null && content !== "";
  const hasIndicator = !isInvisible && (isDot || hasContent);

  const indicatorClass = [
    "ui-badge__indicator",
    `ui-badge__indicator--${safeColor}`,
    `ui-badge__indicator--${safeVariant}`,
    `ui-badge__indicator--${isDot ? "dot" : safeShape}`,
    hasChild && `ui-badge__indicator--${safePlacement}`,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    // Only spans, so that a Badge is valid inside a button or a link.
    <span className={["ui-badge", className].filter(Boolean).join(" ")} data-testid={testId}>
      {children}
      {hasIndicator && (
        <span
          className={indicatorClass}
          aria-hidden={isDot && !ariaLabel ? true : undefined}
          data-testid={`${testId}-indicator`}
        >
          {!isDot && hasContent && (
            <span aria-hidden={ariaLabel ? true : undefined}>{formatContent(content, maxCount)}</span>
          )}
          {/* Text and not `aria-label`, which ARIA does not allow on a span without a role. */}
          {ariaLabel && <span className="ui-badge__description">{ariaLabel}</span>}
        </span>
      )}
    </span>
  );
}

Badge.displayName = "Badge";
