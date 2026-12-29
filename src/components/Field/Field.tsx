import { Link } from "../Link";
import { Wrapper, FieldLabel, Value } from "./Field.styles";
import type { FieldProps } from "./Field.types";

export function Field({
  label,
  value,
  href,
  className,
  style,
  ref,
}: FieldProps) {
  return (
    <Wrapper ref={ref} className={className} style={style}>
      <FieldLabel>{label}</FieldLabel>
      {href ? (
        <Link href={href} external>
          {value}
        </Link>
      ) : (
        <Value>{value ?? "—"}</Value>
      )}
    </Wrapper>
  );
}

Field.displayName = "Field";
