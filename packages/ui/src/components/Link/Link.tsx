import "./Link.css";
import type { LinkProps, LinkColor, LinkSize, UnderlineMode } from "./types";

const VALID_COLORS: LinkColor[] = [
  "foreground", "primary", "secondary", "success", "warning", "danger",
];
const VALID_SIZES: LinkSize[] = ["sm", "md", "lg"];
const VALID_UNDERLINES: UnderlineMode[] = ["none", "hover", "always", "active", "focus"];

/**
 * A polymorphic link component for navigation.
 *
 * Renders as a native `<a>` by default. Use the `as` prop to inject a
 * router component (e.g. React Router `Link`) without changing the visual API.
 *
 * @example
 * ```tsx
 * // Basic link
 * <Link href="/docs">Documentation</Link>
 *
 * // External link with icon
 * <Link href="https://github.com" isExternal showAnchorIcon>GitHub</Link>
 *
 * // Router injection (React Router)
 * <Link as={RouterLink} href="/about" color="secondary">About</Link>
 *
 * // Disabled
 * <Link href="/restricted" isDisabled>Restricted</Link>
 * ```
 */
export function Link({
  children,
  href,
  as,
  isExternal = false,
  isBlock = false,
  isDisabled = false,
  showAnchorIcon = false,
  color = "primary",
  size = "md",
  underline = "hover",
  className = "",
  testId = "ui-link",
  onClick,
  ...rest
}: LinkProps) {
  const safeColor = VALID_COLORS.includes(color) ? color : "primary";
  const safeSize = VALID_SIZES.includes(size) ? size : "md";
  const safeUnderline = VALID_UNDERLINES.includes(underline) ? underline : "hover";

  const classNames = [
    "ui-link",
    `ui-link--color-${safeColor}`,
    `ui-link--size-${safeSize}`,
    `ui-link--underline-${safeUnderline}`,
    isBlock && "ui-link--block",
    isDisabled && "ui-link--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // External safeguards apply only when not disabled and href is present.
  const externalProps =
    isExternal && !isDisabled && href
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };

  // Cast to React.ElementType to allow JSX rendering with dynamic host.
  // This is the standard pattern for polymorphic components; prop compatibility
  // is guaranteed at the call-site by extending AnchorHTMLAttributes.
  const Component = (as ?? "a") as React.ElementType;

  return (
    <Component
      className={classNames}
      href={isDisabled ? undefined : href}
      aria-disabled={isDisabled ? true : undefined}
      tabIndex={isDisabled ? -1 : undefined}
      data-testid={testId}
      data-disabled={isDisabled ? "true" : undefined}
      onClick={handleClick}
      {...externalProps}
      {...rest}
    >
      {children}
      {showAnchorIcon && (
        <span className="ui-link__anchor-icon" aria-hidden="true">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.5 2H10V8.5M10 2L2 10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </Component>
  );
}
