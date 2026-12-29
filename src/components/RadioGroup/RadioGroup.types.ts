import type { CSSProperties, ReactNode } from "react";

export type RadioGroupOrientation = "vertical" | "horizontal";

export interface RadioGroupProps {
  children: ReactNode;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  label?: string;
  orientation?: RadioGroupOrientation;
  className?: string;
  style?: CSSProperties;
}

export interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  onChange: (value: string) => void;
  disabled?: boolean;
}
