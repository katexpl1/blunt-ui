import styled, { css } from "styled-components";
import type { InputSize, InputVariant } from "./Input.types";

export const Wrapper = styled.div<{ $fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[1]};
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};
`;

export {
  FieldLabel as Label,
  FieldHelperText as HelperText,
} from "../shared/field.styles";

export const InputContainer = styled.div<{
  $size?: InputSize;
  $variant?: InputVariant;
  $error?: boolean;
}>`
  display: flex;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.md};
  transition:
    border-color ${({ theme }) => theme.transitions.fast},
    box-shadow ${({ theme }) => theme.transitions.fast};

  ${({ $size = "md", theme }) => {
    const styles: Record<InputSize, ReturnType<typeof css>> = {
      sm: css`
        padding: ${theme.spacing[1]} ${theme.spacing[2]};
        font-size: ${theme.fontSizes.sm};
      `,
      md: css`
        padding: ${theme.spacing[2]} ${theme.spacing[3]};
        font-size: ${theme.fontSizes.md};
      `,
      lg: css`
        padding: ${theme.spacing[3]} ${theme.spacing[4]};
        font-size: ${theme.fontSizes.lg};
      `,
    };

    return styles[$size];
  }}

  ${({ $variant = "default", theme }) => {
    const styles: Record<InputVariant, ReturnType<typeof css>> = {
      default: css`
        border: ${theme.borders.thin} solid ${theme.colors.border};
      `,
      outlined: css`
        border: ${theme.borders.thick} solid ${theme.colors.accent};
      `,
    };

    return styles[$variant];
  }}

  ${({ $error, theme }) =>
    $error &&
    css`
      border-color: ${theme.colors.danger.solid};
    `}

  ${({ $error, theme }) =>
    !$error &&
    css`
      &:hover:not(:focus-within) {
        border-color: ${theme.colors.borderHover};
      }
    `}

  &:focus-within {
    border-color: ${({ $error, theme }) =>
      $error ? theme.colors.danger.solid : theme.colors.accent};
    box-shadow: ${({ $error, theme }) =>
      $error
        ? `0 0 0 3px ${theme.colors.danger.subtle}`
        : theme.shadows.focusRing};
  }
`;

export const StyledInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font: inherit;
  color: ${({ theme }) => theme.colors.text};

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSubtle};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

export const Slot = styled.div<{ $side?: "left" | "right" }>`
  display: inline-flex;
  align-items: center;
  color: ${({ theme }) => theme.colors.textMuted};
  ${({ $side, theme }) =>
    $side === "right"
      ? css`
          margin-left: ${theme.spacing[2]};
        `
      : css`
          margin-right: ${theme.spacing[2]};
        `}
`;

export const SlotButton = styled.button`
  display: inline-flex;
  align-items: center;
  margin: 0 ${({ theme }) => theme.spacing[1]};
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  font: inherit;
  color: ${({ theme }) => theme.colors.textMuted};
  transition: color ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;
