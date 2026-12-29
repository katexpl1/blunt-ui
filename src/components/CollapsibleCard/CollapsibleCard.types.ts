import type { CSSProperties, ReactNode, Ref } from "react";

export interface CollapsibleCardProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onToggle?: (open: boolean) => void;
  subtitle?: string;
  headerActions?: ReactNode;
  accentColor?: string;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLDivElement>;
}
