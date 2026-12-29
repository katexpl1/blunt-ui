import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import {
  Wrapper,
  CheckboxLabel,
  HiddenInput,
  CheckboxBox,
  CheckMark,
  LabelText,
  HelperText,
} from "./Checkbox.styles";
import type { CheckboxProps } from "./Checkbox.types";

export function Checkbox({
  ref,
  label,
  size = "md",
  error,
  helperText,
  indeterminate = false,
  disabled,
  checked,
  defaultChecked,
  onChange,
  id,
  color,
  borderColor,
  checkColor,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;

  const errorMessage = typeof error === "string" ? error : undefined;
  const hasHint = !!(helperText || error);

  const isControlled = checked !== undefined;
  const [internalChecked, setInternalChecked] = useState(
    defaultChecked ?? false,
  );
  const isChecked = isControlled ? checked : internalChecked;

  const inputRef = useRef<HTMLInputElement>(null);
  const setInputRef = useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref],
  );

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate, isChecked]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setInternalChecked(event.target.checked);
    }

    onChange?.(event);
  };

  const filled = isChecked || indeterminate;

  return (
    <Wrapper>
      <CheckboxLabel htmlFor={checkboxId} $disabled={disabled}>
        <HiddenInput
          id={checkboxId}
          ref={setInputRef}
          type="checkbox"
          checked={isChecked}
          disabled={disabled}
          onChange={handleChange}
          aria-invalid={!!error}
          {...props}
        />
        <CheckboxBox
          $checked={filled}
          $error={!!error}
          $disabled={disabled}
          $size={size}
          $color={color}
          $borderColor={borderColor}
          $checkColor={checkColor}
        >
          <CheckMark viewBox="0 0 24 24" aria-hidden $checked={filled}>
            {indeterminate ? (
              <line x1="5" y1="12" x2="19" y2="12" />
            ) : (
              <polyline points="20 6 9 17 4 12" />
            )}
          </CheckMark>
        </CheckboxBox>
        {label && <LabelText $size={size}>{label}</LabelText>}
      </CheckboxLabel>

      {hasHint && (
        <HelperText $error={!!error}>{errorMessage ?? helperText}</HelperText>
      )}
    </Wrapper>
  );
}

Checkbox.displayName = "Checkbox";
