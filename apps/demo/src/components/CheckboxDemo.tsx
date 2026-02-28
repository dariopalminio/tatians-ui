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
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Interactive Playground</h2>
        <div className="flex gap-4 p-4 border rounded-lg items-center bg-white dark:bg-zinc-900">
          <Checkbox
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
              checked={isDisabled}
              onChange={(e) => setIsDisabled(e.target.checked)}
            />
            Disable
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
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
          <Checkbox size="sm" isSelected={isSmallChecked} onValueChange={setIsSmallChecked}>Small (16px)</Checkbox>
          <Checkbox size="md" isSelected={isMediumChecked} onValueChange={setIsMediumChecked}>Medium (20px)</Checkbox>
          <Checkbox size="lg" isSelected={isLargeChecked} onValueChange={setIsLargeChecked}>Large (24px)</Checkbox>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Colors</h2>
        <div className="flex flex-wrap gap-4">
          <Checkbox color="default" isSelected>Default</Checkbox>
          <Checkbox color="primary" isSelected>Primary</Checkbox>
          <Checkbox color="secondary" isSelected>Secondary</Checkbox>
          <Checkbox color="success" isSelected>Success</Checkbox>
          <Checkbox color="warning" isSelected>Warning</Checkbox>
          <Checkbox color="danger" isSelected>Danger</Checkbox>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Radius</h2>
        <div className="flex flex-wrap gap-4">
          <Checkbox radius="none" isSelected>None</Checkbox>
          <Checkbox radius="sm" isSelected>Small</Checkbox>
          <Checkbox radius="md" isSelected>Medium</Checkbox>
          <Checkbox radius="lg" isSelected>Large</Checkbox>
          <Checkbox radius="full" isSelected>Full</Checkbox>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">States</h2>
        <div className="flex gap-4">
          <Checkbox isDisabled>Disabled Unchecked</Checkbox>
          <Checkbox isDisabled isSelected>Disabled Checked</Checkbox>
        </div>
      </div>
    </div>
  );
}
