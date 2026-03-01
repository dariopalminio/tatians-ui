import { Divider } from "@tatians-react-ui-lib/ui";

export function DividerDemo() {
  return (
    <div className="space-y-8 p-6">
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
