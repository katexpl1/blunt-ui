import { useId, useState } from "react";
import type { ChangeEvent } from "react";
import {
  Wrapper,
  SwitchLabel,
  HiddenInput,
  SwitchTrack,
  LabelText,
} from "./Switch.styles";
import type { SwitchProps } from "./Switch.types";

export function Switch({
  ref,
  label,
  size = "md",
  disabled,
  checked,
  defaultChecked,
  onChange,
  id,
  color,
  borderColor,
  ...props
}: SwitchProps) {
  const generatedId = useId();
  const switchId = id ?? generatedId;

  const isControlled = checked !== undefined;
  const [internalChecked, setInternalChecked] = useState(
    defaultChecked ?? false,
  );
  const isOn = isControlled ? checked : internalChecked;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setInternalChecked(event.target.checked);
    }

    onChange?.(event);
  };

  return (
    <Wrapper>
      <SwitchLabel htmlFor={switchId} $disabled={disabled}>
        <HiddenInput
          id={switchId}
          ref={ref}
          type="checkbox"
          role="switch"
          checked={isOn}
          disabled={disabled}
          onChange={handleChange}
          {...props}
        />
        <SwitchTrack
          $checked={isOn}
          $disabled={disabled}
          $size={size}
          $color={color}
          $borderColor={borderColor}
        />
        {label && <LabelText $size={size}>{label}</LabelText>}
      </SwitchLabel>
    </Wrapper>
  );
}

Switch.displayName = "Switch";
