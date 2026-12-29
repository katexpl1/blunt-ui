import styled, { css } from "styled-components";
import type { RadioSize } from "./Radio.types";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[1]};
`;

export const RadioLabel = styled.label<{ $disabled?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  cursor: ${({ $disabled }) => ($disabled ? "not-allowed" : "pointer")};
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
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

export const RadioCircle = styled.div<{
  $checked?: boolean;
  $error?: boolean;
  $disabled?: boolean;
  $size?: RadioSize;
  $color?: string;
  $borderColor?: string;
}>`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 50%;
  border: ${({ theme }) => theme.borders.thin} solid
    ${({ $error, $checked, $borderColor, theme }) =>
      $error
        ? theme.colors.danger.solid
        : ($borderColor ??
          ($checked ? theme.colors.accent : theme.colors.border))};
  background-color: ${({ theme }) => theme.colors.surface};
  transition:
    background-color ${({ theme }) => theme.transitions.fast},
    border-color ${({ theme }) => theme.transitions.fast};

  ${({ $size = "md", theme }) => {
    const sizes: Record<RadioSize, ReturnType<typeof css>> = {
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

  &::after {
    content: "";
    border-radius: 50%;
    width: 45%;
    height: 45%;
    background-color: ${({ $error, $color, theme }) =>
      $error ? theme.colors.danger.solid : ($color ?? theme.colors.accent)};
    opacity: ${({ $checked }) => ($checked ? 1 : 0)};
    transform: scale(${({ $checked }) => ($checked ? 1 : 0.4)});
    transition:
      opacity 0.12s ease,
      transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }
`;

export const LabelText = styled.span<{ $size?: RadioSize }>`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
`;

export { FieldHelperText as HelperText } from "../shared/field.styles";
