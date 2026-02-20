export interface AlertProps {
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  variant?: "solid" | "bordered" | "flat" | "faded";
  radius?: "none" | "sm" | "md" | "lg" | "full";
  title?: string;
  description?: string;
  isVisible?: boolean;
  onVisibleChange?: (visible: boolean) => void;
  onClose?: () => void;
  customStyles?: Record<string, string>;
  closeable?: boolean;
  testId?: string;
}
