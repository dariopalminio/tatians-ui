import { Divider } from "@tatians-react-ui-lib/ui";

export function DividerDemo() {
  return (
    <div className="space-y-8 p-6">
      {/* AI-friendly micro guide */}
      <section data-testid="ai-friendly-demo">
        <h2>🤖 AI-friendly Divider</h2>
        <div style={{
          marginTop: '0.75rem',
          padding: '0.875rem 1rem',
          background: 'var(--ui-bg-muted)',
          border: '1px solid var(--ui-border-default)',
          borderRadius: '8px',
          fontSize: '0.875rem',
        }}>
          <p style={{ margin: 0, color: 'var(--ui-fg-muted)' }}>
            Copy a standalone <strong>Divider</strong> into your project — no library
            dependency needed. Edit freely with plain CSS and TypeScript.
          </p>
          <pre style={{
            margin: '0.625rem 0 0',
            padding: '0.5rem 0.75rem',
            background: 'var(--ui-bg-surface-raised)',
            border: '1px solid var(--ui-border-subtle)',
            borderRadius: '6px',
            fontSize: '0.875rem',
            overflowX: 'auto',
          }}>
            <code>npx tatians-ui@latest add divider</code>
          </pre>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--ui-fg-muted)' }}>
            Copies to <code style={{ fontSize: '0.8125rem' }}>./components/ui/divider/</code>
            {' '}· existing files are preserved on re-run.
          </p>
        </div>
      </section>

      {/* Horizontal */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Horizontal (default)</h2>
        <div className="p-4 border rounded-lg bg-white dark:bg-zinc-900 space-y-4">
          <p>Section A — paragraph content above the divider.</p>
          <Divider orientation="horizontal" testId="divider-demo-horizontal" />
          <p>Section B — paragraph content below the divider.</p>
        </div>
      </div>

      {/* Vertical */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Vertical</h2>
        <div className="p-4 border rounded-lg bg-white dark:bg-zinc-900">
          <div style={{ display: "flex", alignItems: "center", height: "2.5rem", gap: "1rem" }}>
            <span>Left content</span>
            <Divider orientation="vertical" testId="divider-demo-vertical" />
            <span>Right content</span>
          </div>
        </div>
      </div>

      {/* Custom element */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Custom element (as prop)</h2>
        <div className="p-4 border rounded-lg bg-white dark:bg-zinc-900 space-y-4">
          <p>Rendered as <code>&lt;div&gt;</code> with full accessibility attributes.</p>
          <Divider as="div" orientation="horizontal" testId="divider-demo-as-div" />
          <p>Rendered as <code>&lt;hr&gt;</code> (default).</p>
          <Divider as="hr" orientation="horizontal" testId="divider-demo-as-hr" />
        </div>
      </div>

      {/* Custom style */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Custom style via className / style</h2>
        <div className="p-4 border rounded-lg bg-white dark:bg-zinc-900 space-y-4">
          <p>Primary color, 2px height:</p>
          <Divider
            orientation="horizontal"
            style={{ backgroundColor: "var(--ui-action-primary)", height: "2px" }}
            testId="divider-demo-custom-style"
          />
          <p>Secondary color, 3px height:</p>
          <Divider
            orientation="horizontal"
            style={{ backgroundColor: "var(--ui-action-secondary)", height: "3px" }}
          />
        </div>
      </div>
    </div>
  );
}

