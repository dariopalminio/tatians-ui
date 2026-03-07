import { useState } from "react";
import { Checkbox } from "@tatians-react-ui-lib/ui";

export function CheckboxDemo() {
  const [isSelected, setIsSelected] = useState(false);
  const [isLineThrough, setIsLineThrough] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [isSmallChecked, setIsSmallChecked] = useState(false);
  const [isMediumChecked, setIsMediumChecked] = useState(false);
  const [isLargeChecked, setIsLargeChecked] = useState(false);

  return (
    <div className="space-y-8 p-6">
      {/* AI-friendly micro guide */}
      <section data-testid="ai-friendly-demo">
        <h2>🤖 AI-friendly Checkbox</h2>
        <div style={{
          marginTop: '0.75rem',
          padding: '0.875rem 1rem',
          background: 'var(--ui-bg-muted)',
          border: '1px solid var(--ui-border-default)',
          borderRadius: '8px',
          fontSize: '0.875rem',
        }}>
          <p style={{ margin: 0, color: 'var(--ui-fg-muted)' }}>
            Copy a standalone <strong>Checkbox</strong> into your project — no library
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
            <code>npx tatians-ui@latest add checkbox</code>
          </pre>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--ui-fg-muted)' }}>
            Copies to <code style={{ fontSize: '0.8125rem' }}>./components/ui/checkbox/</code>
            {' '}· existing files are preserved on re-run.
          </p>
        </div>
      </section>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Interactive Playground</h2>
        <div className="flex gap-4 p-4 border rounded-lg items-center bg-white dark:bg-zinc-900">
          <Checkbox testId="checkbox-demo-interactive"
            isSelected={isSelected}
            onValueChange={setIsSelected}
            isDisabled={isDisabled}
            lineThrough={isLineThrough}
          >
            Interactive Checkbox
          </Checkbox>
        </div>
        <div className="flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              data-testid="checkbox-demo-control-disable"
              checked={isDisabled}
              onChange={(e) => setIsDisabled(e.target.checked)}
            />
            Disable
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              data-testid="checkbox-demo-control-line-through"
              checked={isLineThrough}
              onChange={(e) => setIsLineThrough(e.target.checked)}
            />
            Line Through
          </label>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Sizes</h2>
        <div className="flex flex-col gap-4">
          <Checkbox size="sm" isSelected={isSmallChecked} onValueChange={setIsSmallChecked} testId="checkbox-demo-size-sm">Small (16px)</Checkbox>
          <Checkbox size="md" isSelected={isMediumChecked} onValueChange={setIsMediumChecked} testId="checkbox-demo-size-md">Medium (20px)</Checkbox>
          <Checkbox size="lg" isSelected={isLargeChecked} onValueChange={setIsLargeChecked} testId="checkbox-demo-size-lg">Large (24px)</Checkbox>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Colors</h2>
        <div className="flex flex-wrap gap-4">
          <Checkbox color="default" isSelected testId="checkbox-demo-color-default">Default</Checkbox>
          <Checkbox color="primary" isSelected testId="checkbox-demo-color-primary">Primary</Checkbox>
          <Checkbox color="secondary" isSelected testId="checkbox-demo-color-secondary">Secondary</Checkbox>
          <Checkbox color="success" isSelected testId="checkbox-demo-color-success">Success</Checkbox>
          <Checkbox color="warning" isSelected testId="checkbox-demo-color-warning">Warning</Checkbox>
          <Checkbox color="danger" isSelected testId="checkbox-demo-color-danger">Danger</Checkbox>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Radius</h2>
        <div className="flex flex-wrap gap-4">
          <Checkbox radius="none" isSelected testId="checkbox-demo-radius-none">None</Checkbox>
          <Checkbox radius="sm" isSelected testId="checkbox-demo-radius-sm">Small</Checkbox>
          <Checkbox radius="md" isSelected testId="checkbox-demo-radius-md">Medium</Checkbox>
          <Checkbox radius="lg" isSelected testId="checkbox-demo-radius-lg">Large</Checkbox>
          <Checkbox radius="full" isSelected testId="checkbox-demo-radius-full">Full</Checkbox>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">States</h2>
        <div className="flex gap-4">
          <Checkbox isDisabled testId="checkbox-demo-state-disabled-unchecked">Disabled Unchecked</Checkbox>
          <Checkbox isDisabled isSelected testId="checkbox-demo-state-disabled-checked">Disabled Checked</Checkbox>
        </div>
      </div>
    </div>
  );
}

