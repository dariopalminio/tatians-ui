import { useState } from "react";
import { CheckboxGroup, Checkbox } from "@tatians-react-ui-lib/ui";

export function CheckboxGroupDemo() {
  const [selectedCities, setSelectedCities] = useState<string[]>([
    "buenos-aires",
  ]);
  const [isDisabled, setIsDisabled] = useState(false);
  const [isHorizontal, setIsHorizontal] = useState(false);
  const [isRequired, setIsRequired] = useState(false);

  const [colorValue, setColorValue] = useState<string[]>([]);
  const isInvalid = colorValue.length === 0;

  return (
    <div className="space-y-8 p-6">
      {/* AI-friendly micro guide */}
      <section data-testid="ai-friendly-demo">
        <h2>🤖 AI-friendly CheckboxGroup</h2>
        <div style={{
          marginTop: '0.75rem',
          padding: '0.875rem 1rem',
          background: 'var(--ui-bg-muted)',
          border: '1px solid var(--ui-border-default)',
          borderRadius: '8px',
          fontSize: '0.875rem',
        }}>
          <p style={{ margin: 0, color: 'var(--ui-fg-muted)' }}>
            Copy a standalone <strong>CheckboxGroup</strong> into your project. Requires the Checkbox component.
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
            <code>npx tatians-ui@latest add checkbox-group</code>
          </pre>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--ui-fg-muted)' }}>
            Copies to <code style={{ fontSize: '0.8125rem' }}>./components/ui/checkbox-group/</code>
            {' '}· run <code style={{ fontSize: '0.8125rem' }}>npx tatians-ui add checkbox</code> first.
          </p>
        </div>
      </section>

      {/* Interactive Playground */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Interactive Playground</h2>
        <div className="p-4 border rounded-lg bg-white dark:bg-zinc-900">
          <CheckboxGroup
            label="Select cities"
            description={`Selected: ${selectedCities.join(", ") || "none"}`}
            value={selectedCities}
            onValueChange={setSelectedCities}
            isDisabled={isDisabled}
            orientation={isHorizontal ? "horizontal" : "vertical"}
            isRequired={isRequired}
            testId="checkbox-group-demo-cities"
          >
            <Checkbox value="buenos-aires" testId="checkbox-group-demo-city-buenos-aires">Buenos Aires</Checkbox>
            <Checkbox value="london" testId="checkbox-group-demo-city-london">London</Checkbox>
            <Checkbox value="sydney" testId="checkbox-group-demo-city-sydney">Sydney</Checkbox>
            <Checkbox value="tokyo" testId="checkbox-group-demo-city-tokyo">Tokyo</Checkbox>
            <Checkbox value="paris" testId="checkbox-group-demo-city-paris">Paris</Checkbox>
          </CheckboxGroup>
        </div>
        <div className="flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={isDisabled}
              onChange={(e) => setIsDisabled(e.target.checked)}
            />
            Disabled
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={isHorizontal}
              onChange={(e) => setIsHorizontal(e.target.checked)}
            />
            Horizontal
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={isRequired}
              onChange={(e) => setIsRequired(e.target.checked)}
            />
            Required
          </label>
        </div>
      </div>

      {/* Orientation */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Orientation</h2>
        <div className="flex flex-col gap-6">
          <CheckboxGroup
            label="Vertical (default)"
            defaultValue={["a"]}
            testId="checkbox-group-demo-vertical"
          >
            <Checkbox value="a" testId="checkbox-group-demo-vertical-option-a">Option A</Checkbox>
            <Checkbox value="b" testId="checkbox-group-demo-vertical-option-b">Option B</Checkbox>
            <Checkbox value="c" testId="checkbox-group-demo-vertical-option-c">Option C</Checkbox>
          </CheckboxGroup>

          <CheckboxGroup
            label="Horizontal"
            orientation="horizontal"
            defaultValue={["a"]}
            testId="checkbox-group-demo-horizontal"
          >
            <Checkbox value="a" testId="checkbox-group-demo-horizontal-option-a">Option A</Checkbox>
            <Checkbox value="b" testId="checkbox-group-demo-horizontal-option-b">Option B</Checkbox>
            <Checkbox value="c" testId="checkbox-group-demo-horizontal-option-c">Option C</Checkbox>
          </CheckboxGroup>
        </div>
      </div>

      {/* Colors */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Colors</h2>
        <div className="flex flex-col gap-6">
          {(
            ["default", "primary", "secondary", "success", "warning", "danger"] as const
          ).map((color) => (
            <CheckboxGroup
              key={color}
              label={color.charAt(0).toUpperCase() + color.slice(1)}
              color={color}
              orientation="horizontal"
              defaultValue={["a"]}
              testId={`checkbox-group-demo-color-${color}`}
            >
              <Checkbox value="a" testId={`checkbox-grouped-demo-color-${color}-option-a`}>Option A</Checkbox>
              <Checkbox value="b" testId={`checkbox-grouped-demo-color-${color}-option-b`}>Option B</Checkbox>
            </CheckboxGroup>
          ))}
        </div>
      </div>

      {/* Validation */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Validation (Required + Invalid)</h2>
        <div className="p-4 border rounded-lg bg-white dark:bg-zinc-900">
          <CheckboxGroup
            label="Pick at least one color"
            isRequired
            isInvalid={isInvalid}
            description={
              isInvalid
                ? "Please select at least one option"
                : "Great choice!"
            }
            value={colorValue}
            onValueChange={setColorValue}
            testId="checkbox-group-demo-validation"
          >
            <Checkbox value="red" testId="checkbox-grouped-demo-validation-option-red">Red</Checkbox>
            <Checkbox value="green" testId="checkbox-grouped-demo-validation-option-green">Green</Checkbox>
            <Checkbox value="blue" testId="checkbox-grouped-demo-validation-option-blue">Blue</Checkbox>
          </CheckboxGroup>
        </div>
      </div>

      {/* Disabled */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Disabled</h2>
        <div className="p-4 border rounded-lg bg-white dark:bg-zinc-900">
          <CheckboxGroup
            label="Disabled group"
            isDisabled
            defaultValue={["a", "b"]}
            testId="checkbox-group-demo-disabled"
          >
            <Checkbox value="a" testId="checkbox-grouped-demo-disabled-option-a">Option A (selected)</Checkbox>
            <Checkbox value="b" testId="checkbox-grouped-demo-disabled-option-b">Option B (selected)</Checkbox>
            <Checkbox value="c" testId="checkbox-grouped-demo-disabled-option-c">Option C</Checkbox>
          </CheckboxGroup>
        </div>
      </div>
    </div>
  );
}

