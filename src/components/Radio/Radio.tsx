import { useContext, useId } from "react";
import type { ChangeEvent } from "react";
import { RadioGroupContext } from "../RadioGroup";
import {
  Wrapper,
  RadioLabel,
  HiddenInput,
  RadioCircle,
  LabelText,
  HelperText,
} from "./Radio.styles";
import type { RadioProps } from "./Radio.types";

export function Radio({
  ref,
  label,
  size = "md",
  error,
  helperText,
  disabled,
  checked,
  value,
  name,
  onChange,
  id,
  color,
  borderColor,
  ...props
}: RadioProps) {
  const group = useContext(RadioGroupContext);
  const generatedId = useId();
  const radioId = id ?? generatedId;
  const hintId = `${radioId}-hint`;

  const errorMessage = typeof error === "string" ? error : undefined;
  const hasHint = !!(helperText || error);

  const isChecked = group ? group.value === value : checked;
  const isDisabled = disabled ?? group?.disabled;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (group && value !== undefined) {
      group.onChange(String(value));
    }

    onChange?.(event);
  };

  return (
    <Wrapper>
      <RadioLabel htmlFor={radioId} $disabled={isDisabled}>
        <HiddenInput
          id={radioId}
          ref={ref}
          type="radio"
          name={group ? group.name : name}
          value={value}
          checked={isChecked}
          disabled={isDisabled}
          onChange={handleChange}
          aria-invalid={!!error}
          aria-describedby={hasHint ? hintId : undefined}
          {...props}
        />
        <RadioCircle
          $checked={isChecked}
          $error={!!error}
          $disabled={isDisabled}
          $size={size}
          $color={color}
          $borderColor={borderColor}
        />
        {label && <LabelText $size={size}>{label}</LabelText>}
      </RadioLabel>

      {hasHint && (
        <HelperText id={hintId} $error={!!error}>
          {errorMessage ?? helperText}
        </HelperText>
      )}
    </Wrapper>
  );
}

Radio.displayName = "Radio";
