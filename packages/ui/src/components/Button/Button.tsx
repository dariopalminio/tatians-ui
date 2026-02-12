"use client";

export type ButtonVariant = "primary" | "secondary";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  /** Test ID para E2E testing con Playwright */
  dataTestId?: string;
}

export function Button({
  variant = "primary",
  className = "",
  dataTestId,
  ...props
}: ButtonProps) {
  // Test ID por defecto basado en el componente y variante
  const defaultTestId = `ui-button-${variant}`;
  
  return (
    <button
      {...props}
      className={`ui-button ui-button--${variant} ${className}`}
      data-testid={dataTestId || defaultTestId}
    />
  );
}