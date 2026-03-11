import "./Code.css";

/** Border radius variants for the Code component */
export type CodeRadius = "none" | "sm" | "md" | "lg" | "full";

const VALID_RADII: CodeRadius[] = ["none", "sm", "md", "lg", "full"];

/**
 * Props for the Code component.
 *
 * Supports two rendering modes determined automatically by props:
 * - **Inline mode** (default): renders a `<code>` element for use inside text.
 * - **Block mode**: renders a code-window panel with a filename header and a
 *   syntax-highlighted `<pre><code>` block when `filename` or `code` is provided.
 */
export interface CodeProps {
  /**
   * Content to render.
   * - Inline mode: the code text shown inside the `<code>` element.
   * - Block mode: optional content rendered below the code block (e.g. a live preview).
   */
  children?: React.ReactNode;
  /**
   * Border radius variant (inline mode only). Defaults to `"md"`.
   */
  radius?: CodeRadius;
  /**
   * Additional CSS classes applied to the root element.
   */
  className?: string;
  /**
   * Custom data-testid for E2E testing.
   * Defaults to `"ui-code-inline"` (inline) or `"ui-code-block"` (block).
   */
  testId?: string;
  /**
   * Filename shown in the header bar of the code window.
   * Providing this prop activates **block mode**.
   */
  filename?: string;
  /**
   * Source code string displayed inside the `<pre><code>` block.
   * Providing this prop activates **block mode**.
   */
  code?: string;
}

/**
 * A dual-mode code component.
 *
 * **Inline mode** — renders a styled `<code>` element inside text:
 * ```tsx
 * <p>Run <Code>npm install</Code> to get started.</p>
 * ```
 *
 * **Block mode** — renders a macOS-style code window when `filename` or `code`
 * is provided. Optional `children` are rendered below the code block:
 * ```tsx
 * <Code filename="App.tsx" code={sourceCode}>
 *   <LivePreview />
 * </Code>
 * ```
 */
export function Code({
  children,
  radius = "md",
  className = "",
  testId,
  filename,
  code,
}: CodeProps) {
  const isBlock = filename !== undefined || code !== undefined;

  // ── Block mode ────────────────────────────────────────────────────────────
  if (isBlock) {
    const resolvedTestId = testId ?? "ui-code-block";
    return (
      <div
        className={["ui-code-block", className].filter(Boolean).join(" ")}
        data-testid={resolvedTestId}
      >
        <div className="ui-code-block__header">
          <div className="ui-code-block__dots" aria-hidden="true">
            <span className="ui-code-block__dot ui-code-block__dot--red" />
            <span className="ui-code-block__dot ui-code-block__dot--yellow" />
            <span className="ui-code-block__dot ui-code-block__dot--green" />
          </div>
          {filename && (
            <span className="ui-code-block__filename">{filename}</span>
          )}
        </div>

        {code !== undefined && (
          <pre className="ui-code-block__pre">
            <code className="ui-code-block__code">{code}</code>
          </pre>
        )}

        {children !== undefined && (
          <div className="ui-code-block__children">{children}</div>
        )}
      </div>
    );
  }

  // ── Inline mode ───────────────────────────────────────────────────────────
  const resolvedTestId = testId ?? "ui-code-inline";
  const safeRadius = VALID_RADII.includes(radius) ? radius : "md";

  const classNames = [
    "ui-code",
    `ui-code--radius-${safeRadius}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <code
      className={classNames}
      data-testid={resolvedTestId}
      data-radius={safeRadius}
    >
      {children}
    </code>
  );
}
