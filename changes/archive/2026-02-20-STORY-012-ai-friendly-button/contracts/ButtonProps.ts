// ButtonProps contract for AI-friendly Button
export interface ButtonProps {
  /**
   * Visual variant of the button
   * @default 'primary'
   */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  /**
   * Size of the button
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Disables the button
   */
  disabled?: boolean;
  /**
   * Shows a loading indicator and disables the button
   */
  loading?: boolean;
  /**
   * Button content
   */
  children: React.ReactNode;
  /**
   * Click handler
   */
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  /**
   * Button type
   * @default 'button'
   */
  type?: 'button' | 'submit' | 'reset';
  /**
   * Test ID for testing
   */
  testId?: string;
  /**
   * Additional className for custom styles
   */
  className?: string;
  /**
   * Inline style
   */
  style?: React.CSSProperties;
}
