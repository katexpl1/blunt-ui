import styled, { css } from "styled-components";
import type { CheckboxSize } from "./Checkbox.types";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[1]};
`;

export const CheckboxLabel = styled.label<{ $disabled?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  cursor: ${({ $disabled }) => ($disabled ? "not-allowed" : "pointer")};
`;

export const HiddenInput = styled.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  margin: 0;
  padding: 0;

  &:focus-visible + div {
    box-shadow: ${({ theme }) => theme.shadows.focusRing};
  }
`;

export const CheckboxBox = styled.div<{
  $checked?: boolean;
  $error?: boolean;
  $disabled?: boolean;
  $size?: CheckboxSize;
  $color?: string;
  $borderColor?: string;
  $checkColor?: string;
}>`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ $checkColor, $disabled, theme }) =>
    $disabled
      ? theme.colors.textSubtle
      : ($checkColor ?? theme.colors.textOnAccent)};
  border: ${({ theme }) => theme.borders.thick} solid
    ${({ $error, $checked, $disabled, $borderColor, theme }) =>
      $disabled
        ? theme.colors.surfaceMuted
        : $error
          ? theme.colors.danger.solid
          : ($borderColor ??
            ($checked ? theme.colors.accent : theme.colors.border))};
  background-color: ${({ $checked, $disabled, $error, $color, theme }) =>
    $disabled
      ? theme.colors.surfaceMuted
      : $checked
        ? ($color ?? ($error ? theme.colors.danger.solid : theme.colors.accent))
        : theme.colors.surface};
  transition:
    background-color ${({ theme }) => theme.transitions.fast},
    border-color ${({ theme }) => theme.transitions.fast};

  ${({ $size = "md", theme }) => {
    const sizes: Record<CheckboxSize, ReturnType<typeof css>> = {
      sm: css`
        width: ${theme.spacing[4]};
        height: ${theme.spacing[4]};
      `,
      md: css`
        width: ${theme.spacing[5]};
        height: ${theme.spacing[5]};
      `,
    };

    return sizes[$size];
  }}
`;

/* Centered SVG check that springs in when checked. */
export const CheckMark = styled.svg<{ $checked?: boolean }>`
  width: 68%;
  height: 68%;
  fill: none;
  stroke: currentColor;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: ${({ $checked }) => ($checked ? 1 : 0)};
  transform: scale(${({ $checked }) => ($checked ? 1 : 0.4)});
  transition:
    opacity 0.12s ease,
    transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const LabelText = styled.span<{
  $size?: CheckboxSize;
  $disabled?: boolean;
}>`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ $disabled, theme }) =>
    $disabled ? theme.colors.textSubtle : "inherit"};
`;

export { FieldHelperText as HelperText } from "../shared/field.styles";
