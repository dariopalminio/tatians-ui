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
          >
            <Checkbox value="buenos-aires">Buenos Aires</Checkbox>
            <Checkbox value="london">London</Checkbox>
            <Checkbox value="sydney">Sydney</Checkbox>
            <Checkbox value="tokyo">Tokyo</Checkbox>
            <Checkbox value="paris">Paris</Checkbox>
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
          >
            <Checkbox value="a">Option A</Checkbox>
            <Checkbox value="b">Option B</Checkbox>
            <Checkbox value="c">Option C</Checkbox>
          </CheckboxGroup>

          <CheckboxGroup
            label="Horizontal"
            orientation="horizontal"
            defaultValue={["a"]}
          >
            <Checkbox value="a">Option A</Checkbox>
            <Checkbox value="b">Option B</Checkbox>
            <Checkbox value="c">Option C</Checkbox>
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
            >
              <Checkbox value="a">Option A</Checkbox>
              <Checkbox value="b">Option B</Checkbox>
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
          >
            <Checkbox value="red">Red</Checkbox>
            <Checkbox value="green">Green</Checkbox>
            <Checkbox value="blue">Blue</Checkbox>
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
          >
            <Checkbox value="a">Option A (selected)</Checkbox>
            <Checkbox value="b">Option B (selected)</Checkbox>
            <Checkbox value="c">Option C</Checkbox>
          </CheckboxGroup>
        </div>
      </div>
    </div>
  );
}
