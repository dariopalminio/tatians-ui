"use client";

import {
  createContext,
  useContext,
  useId,
  useState,
  useRef,
  useCallback,
  useEffect,
  isValidElement,
  cloneElement,
  type ReactNode,
  type ReactElement,
} from "react";
import "./Tooltip.css";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Placement of the tooltip relative to its trigger. */
export type TooltipPlacement = "top" | "bottom" | "left" | "right";

/** How the tooltip is activated. */
export type TooltipTriggerType = "hover" | "focus";

type AnimationState = "entering" | "open" | "exiting" | "closed";

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface TooltipContextValue {
  animState: AnimationState;
  contentId: string;
  testId: string;
  isDisabled: boolean;
  requestOpen: () => void;
  requestClose: () => void;
}

const TooltipContext = createContext<TooltipContextValue | null>(null);

function useTooltipContext(): TooltipContextValue {
  const ctx = useContext(TooltipContext);
  if (!ctx) throw new Error("Tooltip sub-components must be used within <Tooltip>");
  return ctx;
}

// ---------------------------------------------------------------------------
// Prop interfaces
// ---------------------------------------------------------------------------

/** Props for the root &lt;Tooltip&gt; compound component. */
export interface TooltipProps {
  /** Trigger element(s) and Tooltip.Content. */
  children: ReactNode;
  /** Delay in ms before showing the tooltip (default: 700). */
  delay?: number;
  /** Delay in ms before hiding the tooltip (default: 0). */
  closeDelay?: number;
  /** Activation mode (default: "hover"). */
  trigger?: TooltipTriggerType;
  /** When true, the tooltip never opens. */
  isDisabled?: boolean;
  /** Base testId; content element gets `{testId}-content` (default: "ui-tooltip"). */
  testId?: string;
}

/** Props for Tooltip.Content. */
export interface TooltipContentProps {
  /** Tooltip body content (text, Tooltip.Arrow, etc.). */
  children: ReactNode;
  /** Position relative to the trigger (default: "top"). */
  placement?: TooltipPlacement;
  /** Whether to show the directional arrow (requires Tooltip.Arrow child). */
  showArrow?: boolean;
  /** Gap in px between tooltip and trigger (default: 8). */
  offset?: number;
  /** Additional CSS classes. */
  className?: string;
}

/** Props for Tooltip.Trigger. */
export interface TooltipTriggerProps {
  /** The focusable element that opens the tooltip. */
  children: ReactNode;
  /** Additional CSS classes on the wrapper. */
  className?: string;
  /** Accessible label for the trigger element. */
  "aria-label"?: string;
}

/** Props for Tooltip.Arrow. */
export interface TooltipArrowProps {
  /** Optional custom content for the arrow. */
  children?: ReactNode;
  /** Additional CSS classes. */
  className?: string;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** Duration (ms) matching the CSS transition for enter/exit animations. */
const ANIMATION_DURATION = 150;
const ENTER_FRAME_DELAY = 1; // 1ms to let the "entering" paint before transitioning to "open"

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

/**
 * Optional explicit trigger. Adds aria-describedby to its child element.
 * If omitted, event handlers on the root <Tooltip> wrapper cover the trigger.
 */
function TooltipTriggerComponent({ children, "aria-label": ariaLabel }: TooltipTriggerProps) {
  const { contentId } = useTooltipContext();

  if (!isValidElement(children)) {
    return <>{children}</>;
  }

  const extraProps: Record<string, string> = { "aria-describedby": contentId };
  if (ariaLabel) extraProps["aria-label"] = ariaLabel;

  return cloneElement(children as ReactElement<Record<string, unknown>>, extraProps);
}

TooltipTriggerComponent.displayName = "Tooltip.Trigger";

/**
 * The floating content panel. Renders only when the tooltip is visible.
 * Must be placed inside a <Tooltip> component.
 */
function TooltipContentComponent({
  children,
  placement = "top",
  showArrow: _showArrow = false,
  offset = 8,
  className,
}: TooltipContentProps) {
  const { animState, contentId, testId } = useTooltipContext();

  if (animState === "closed") return null;

  const classes = [
    "ui-tooltip__content",
    `ui-tooltip__content--${placement}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      id={contentId}
      role="tooltip"
      className={classes}
      data-testid={`${testId}-content`}
      data-placement={placement}
      style={{ "--ui-tooltip-offset": `${offset}px` } as React.CSSProperties}
      {...(animState === "entering" ? { "data-entering": "" } : {})}
      {...(animState === "exiting" ? { "data-exiting": "" } : {})}
    >
      {children}
    </div>
  );
}

TooltipContentComponent.displayName = "Tooltip.Content";

/**
 * Directional arrow indicator. Place inside Tooltip.Content when showArrow is set.
 */
function TooltipArrowComponent({ children, className }: TooltipArrowProps) {
  const classes = ["ui-tooltip__arrow", className].filter(Boolean).join(" ");
  return (
    <span className={classes} aria-hidden="true">
      {children}
    </span>
  );
}

TooltipArrowComponent.displayName = "Tooltip.Arrow";

// ---------------------------------------------------------------------------
// Root component
// ---------------------------------------------------------------------------

/**
 * Tooltip — shows informative text when the user hovers over or focuses an element.
 *
 * @example
 * ```tsx
 * <Tooltip delay={0}>
 *   <button>Hover me</button>
 *   <Tooltip.Content placement="top">
 *     <Tooltip.Arrow />
 *     <p>Top tooltip</p>
 *   </Tooltip.Content>
 * </Tooltip>
 * ```
 */
export function Tooltip({
  children,
  delay = 700,
  closeDelay = 0,
  trigger = "hover",
  isDisabled = false,
  testId = "ui-tooltip",
}: TooltipProps) {
  const contentId = useId();
  const [animState, setAnimState] = useState<AnimationState>("closed");
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const enterTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const doOpen = useCallback(() => {
    clearTimeout(exitTimerRef.current);
    clearTimeout(enterTimerRef.current);
    setAnimState("entering");
    // Short delay so the browser can paint the "entering" state before transitioning.
    enterTimerRef.current = setTimeout(() => {
      setAnimState((s) => (s === "entering" ? "open" : s));
    }, ENTER_FRAME_DELAY);
  }, []);

  const doClose = useCallback(() => {
    setAnimState("exiting");
    exitTimerRef.current = setTimeout(() => {
      setAnimState("closed");
    }, ANIMATION_DURATION);
  }, []);

  const requestOpen = useCallback(() => {
    if (isDisabled) return;
    clearTimeout(closeTimerRef.current);
    const openDelay = trigger === "focus" ? 0 : delay;
    openTimerRef.current = setTimeout(doOpen, openDelay);
  }, [isDisabled, trigger, delay, doOpen]);

  const requestClose = useCallback(() => {
    clearTimeout(openTimerRef.current);
    closeTimerRef.current = setTimeout(doClose, closeDelay);
  }, [closeDelay, doClose]);

  // Close on Escape key while visible.
  useEffect(() => {
    if (animState === "closed") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearTimeout(openTimerRef.current);
        clearTimeout(closeTimerRef.current);
        doClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [animState, doClose]);

  // Clean up timers on unmount.
  useEffect(() => {
    return () => {
      clearTimeout(openTimerRef.current);
      clearTimeout(closeTimerRef.current);
      clearTimeout(exitTimerRef.current);
      clearTimeout(enterTimerRef.current);
    };
  }, []);

  const eventHandlers =
    trigger === "hover"
      ? {
          onMouseEnter: requestOpen,
          onMouseLeave: requestClose,
          onFocus: requestOpen,
          onBlur: requestClose,
        }
      : {
          onFocus: requestOpen,
          onBlur: requestClose,
        };

  return (
    <TooltipContext.Provider
      value={{ animState, contentId, testId, isDisabled, requestOpen, requestClose }}
    >
      <div className="ui-tooltip" {...(isDisabled ? {} : eventHandlers)}>
        {children}
      </div>
    </TooltipContext.Provider>
  );
}

Tooltip.displayName = "Tooltip";
Tooltip.Trigger = TooltipTriggerComponent;
Tooltip.Content = TooltipContentComponent;
Tooltip.Arrow = TooltipArrowComponent;
