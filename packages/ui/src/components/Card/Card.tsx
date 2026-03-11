import "./Card.css";
import { useState } from "react";

/** Props for the Card container component */
export interface CardProps {
  /** Whether to apply backdrop blur to the card base */
  isBlurred?: boolean;
  /** Whether to apply backdrop blur to the card footer */
  isFooterBlurred?: boolean;
  /** Whether the card can be pressed/clicked as an interactive element */
  isPressable?: boolean;
  /** Whether the card is disabled. Prevents onPress and reflects data-disabled. */
  isDisabled?: boolean;
  /** Callback fired when the card is pressed (requires isPressable) */
  onPress?: () => void;
  /** Custom data-testid for E2E testing. Defaults to "ui-card". */
  testId?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Props for CardHeader, CardBody, CardFooter subcomponents */
export interface CardSlotProps {
  className?: string;
  children?: React.ReactNode;
}

/** @see CardSlotProps */
export type CardHeaderProps = CardSlotProps;

/** @see CardSlotProps */
export type CardBodyProps = CardSlotProps;

/** @see CardSlotProps */
export type CardFooterProps = CardSlotProps;

/**
 * A flexible Card container with optional blur, pressable mode and interaction state attributes.
 *
 * Supports subcomponents `CardHeader`, `CardBody` and `CardFooter` as composable slots.
 * When `isPressable` is true, exposes data attributes (`data-hover`, `data-focus`,
 * `data-focus-visible`, `data-pressed`) and fires `onPress` on click or Enter/Space.
 *
 * @example
 * ```tsx
 * <Card isPressable onPress={() => console.log('pressed')}>
 *   <CardHeader>Title</CardHeader>
 *   <CardBody>Content</CardBody>
 *   <CardFooter>Footer</CardFooter>
 * </Card>
 * ```
 */
export function Card({
  isBlurred = false,
  isFooterBlurred = false,
  isPressable = false,
  isDisabled = false,
  onPress,
  testId = "ui-card",
  className = "",
  style,
  children,
}: CardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isFocusVisible, setIsFocusVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const classNames = [
    "ui-card",
    isBlurred && "ui-card--blurred",
    isFooterBlurred && "ui-card--footer-blurred",
    isPressable && "ui-card--pressable",
    isDisabled && "ui-card--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const interactiveProps = isPressable
    ? {
        role: "button" as const,
        tabIndex: isDisabled ? -1 : 0,
        "aria-disabled": isDisabled || undefined,
        onMouseEnter: () => {
          if (!isDisabled) setIsHovered(true);
        },
        onMouseLeave: () => {
          setIsHovered(false);
          setIsPressed(false);
        },
        onMouseDown: () => {
          if (!isDisabled) setIsPressed(true);
        },
        onMouseUp: () => {
          setIsPressed(false);
        },
        onFocus: (e: React.FocusEvent<HTMLDivElement>) => {
          setIsFocused(true);
          if (e.currentTarget.matches(":focus-visible")) {
            setIsFocusVisible(true);
          }
        },
        onBlur: () => {
          setIsFocused(false);
          setIsFocusVisible(false);
          setIsPressed(false);
        },
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (isDisabled) return;
          if (e.key === "Enter" || e.key === " ") {
            // Prevent scroll on Space and prevent synthetic click on Enter
            e.preventDefault();
            setIsPressed(true);
          }
        },
        onKeyUp: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (isDisabled) return;
          if (e.key === "Enter" || e.key === " ") {
            setIsPressed(false);
            onPress?.();
          }
        },
        onClick: (e: React.MouseEvent<HTMLDivElement>) => {
          // Only handle real mouse clicks (detail > 0).
          // Keyboard Enter may fire a synthetic click (detail=0) in some browsers;
          // we handle that explicitly in onKeyUp to avoid double-firing.
          if (!isDisabled && e.detail > 0) onPress?.();
        },
      }
    : {};

  return (
    <div
      {...interactiveProps}
      className={classNames}
      style={style}
      data-testid={testId}
      data-hover={isPressable && isHovered ? "true" : undefined}
      data-focus={isPressable && isFocused ? "true" : undefined}
      data-focus-visible={isPressable && isFocusVisible ? "true" : undefined}
      data-disabled={isDisabled ? "true" : undefined}
      data-pressed={isPressable && isPressed ? "true" : undefined}
    >
      {children}
    </div>
  );
}

/**
 * Header slot for the Card component. Renders at the top of the card.
 *
 * @example
 * ```tsx
 * <CardHeader>
 *   <h3>Card Title</h3>
 * </CardHeader>
 * ```
 */
export function CardHeader({ className = "", children }: CardHeaderProps) {
  return (
    <div className={["ui-card__header", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}

/**
 * Body slot for the Card component. Renders the main content area.
 *
 * @example
 * ```tsx
 * <CardBody>
 *   <p>Main content here.</p>
 * </CardBody>
 * ```
 */
export function CardBody({ className = "", children }: CardBodyProps) {
  return (
    <div className={["ui-card__body", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}

/**
 * Footer slot for the Card component. Renders at the bottom of the card.
 * Receives blur effect via parent's `isFooterBlurred` prop (CSS class on container).
 *
 * @example
 * ```tsx
 * <CardFooter>
 *   <Button>Action</Button>
 * </CardFooter>
 * ```
 */
export function CardFooter({ className = "", children }: CardFooterProps) {
  return (
    <div className={["ui-card__footer", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}
