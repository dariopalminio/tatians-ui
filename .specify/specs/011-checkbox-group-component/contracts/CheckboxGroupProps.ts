export interface CheckboxGroupProps {
  defaultValue?: string[];
  value?: string[];
  onValueChange?: (value: string[]) => void;
  label?: string;
  isDisabled?: boolean;
  orientation?: "vertical" | "horizontal";
  isRequired?: boolean;
  isInvalid?: boolean;
  description?: string;
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  children?: React.ReactNode;
  className?: string;
  testId?: string;
}
