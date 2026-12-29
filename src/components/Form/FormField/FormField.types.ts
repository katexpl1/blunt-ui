import type { CSSProperties, ReactNode, Ref } from "react";

export interface FormFieldProps {
  label?: string;
  error?: string | boolean;
  helperText?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLDivElement>;
}
