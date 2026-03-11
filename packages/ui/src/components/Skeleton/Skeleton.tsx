import "./Skeleton.css";

/**
 * Props for the Skeleton component.
 */
export interface SkeletonProps {
  /**
   * Whether the content has finished loading.
   * When `false` (default), displays the animated placeholder.
   * When `true`, reveals the wrapped children and stops the animation.
   */
  isLoaded?: boolean;
  /**
   * Custom data-testid for E2E testing. Defaults to `"ui-skeleton"`.
   */
  testId?: string;
  /**
   * Additional CSS classes applied to the root element.
   */
  className?: string;
  /**
   * Inline styles applied to the root element.
   * Use this to set the shape (width, height, border-radius) of the placeholder
   * when the consuming app does not provide matching utility classes.
   */
  style?: React.CSSProperties;
  /**
   * Content to reveal when `isLoaded` becomes `true`.
   * While loading, this content is hidden but preserves the layout geometry.
   */
  children?: React.ReactNode;
}

/**
 * A stateless placeholder component that represents loading state.
 *
 * Renders an animated shimmer placeholder while `isLoaded` is `false`,
 * and reveals its `children` when `isLoaded` becomes `true`.
 * The root element always exposes `data-loaded` for reliable testing.
 *
 * @example
 * ```tsx
 * // Line placeholder
 * <Skeleton className="h-4 w-48 rounded" isLoaded={isLoaded}>
 *   <p>Loaded text content</p>
 * </Skeleton>
 *
 * // Block placeholder
 * <Skeleton className="h-32 w-full rounded-lg" isLoaded={isLoaded}>
 *   <img src={imgSrc} alt="Loaded image" />
 * </Skeleton>
 * ```
 */
export function Skeleton({
  isLoaded = false,
  testId = "ui-skeleton",
  className = "",
  style,
  children,
}: SkeletonProps) {
  const classNames = [
    "ui-skeleton",
    !isLoaded && "ui-skeleton--loading",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classNames}
      style={style}
      data-loaded={isLoaded ? "true" : "false"}
      data-testid={testId}
    >
      {children !== undefined && (
        <div
          className={
            isLoaded
              ? "ui-skeleton__content"
              : "ui-skeleton__content ui-skeleton__content--hidden"
          }
        >
          {children}
        </div>
      )}
    </div>
  );
}
