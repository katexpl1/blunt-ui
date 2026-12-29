import type { CSSProperties, Ref } from "react";

export type DatePickerSize = "sm" | "md" | "lg";

export interface DatePickerProps {
  // Single mode (unchanged)
  name?: string;
  value?: string;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLDivElement>;
  // Shared. Date pickers report a (fieldName, dateString) pair rather than a
  // DOM ChangeEvent — like Ant Design and MUI — because a date isn't a plain
  // input value, and range mode needs the field name to route from/to.
  onChange?: (name: string, value: string) => void;
  label?: string;
  size?: DatePickerSize;
  disabled?: boolean;
  clearable?: boolean;
  minDate?: Date;
  maxDate?: Date;
  formatDate?: (date: Date) => string;
  placeholder?: string;
  error?: boolean | string;
  required?: boolean;
  helperText?: string;
  // Range mode (all optional — only used when mode="range")
  mode?: "single" | "range";
  nameFrom?: string;
  nameTo?: string;
  valueFrom?: string;
  valueTo?: string;
}
