import React from "react";

export interface BaseIconProps extends React.SVGAttributes<SVGSVGElement> {
  filled?: boolean;
  size?: number | string;
  color?: string;
  className?: string;
  testId?: string;
  "aria-label"?: string;
}

export function iconProps(
  size: number | string,
  color: string | undefined,
  className: string,
  testId: string,
  ariaLabel: string | undefined,
  props: React.SVGAttributes<SVGSVGElement>,
) {
  return {
    width: typeof size === "number" ? `${size}px` : size,
    height: typeof size === "number" ? `${size}px` : size,
    fill: "none",
    stroke: color || "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "data-testid": testId,
    role: ariaLabel ? "img" : undefined,
    "aria-label": ariaLabel,
    ...props,
  };
}
