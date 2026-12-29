import { useId, useState } from "react";
import { RadioGroupContext } from "./RadioGroup.context";
import { GroupItems, GroupLabel, GroupRoot } from "./RadioGroup.styles";
import type { RadioGroupProps } from "./RadioGroup.types";

export function RadioGroup({
  children,
  name,
  value,
  defaultValue,
  onChange,
  disabled,
  label,
  orientation = "vertical",
  className,
  style,
}: RadioGroupProps) {
  const fallbackName = useId();
  const labelId = useId();

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selected = isControlled ? value : internalValue;

  const select = (next: string) => {
    if (!isControlled) {
      setInternalValue(next);
    }

    onChange?.(next);
  };

  return (
    <RadioGroupContext.Provider
      value={{
        name: name ?? fallbackName,
        value: selected,
        onChange: select,
        disabled,
      }}
    >
      <GroupRoot
        role="radiogroup"
        aria-labelledby={label ? labelId : undefined}
        className={className}
        style={style}
      >
        {label && <GroupLabel id={labelId}>{label}</GroupLabel>}
        <GroupItems $orientation={orientation}>{children}</GroupItems>
      </GroupRoot>
    </RadioGroupContext.Provider>
  );
}

RadioGroup.displayName = "RadioGroup";
