import type { CSSProperties, ReactNode, Ref } from "react";

export interface FieldProps {
  label: string;
  value?: ReactNode;
  href?: string;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLDivElement>;
}
