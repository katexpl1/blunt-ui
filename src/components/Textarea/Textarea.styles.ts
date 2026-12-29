import styled, { css } from "styled-components";
import type { TextareaSize, TextareaVariant } from "./Textarea.types";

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

export const TextareaContainer = styled.div<{
  $size?: TextareaSize;
  $variant?: TextareaVariant;
  $error?: boolean;
}>`
  display: flex;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.md};
  transition:
    border-color ${({ theme }) => theme.transitions.fast},
    box-shadow ${({ theme }) => theme.transitions.fast};

  ${({ $size = "md", theme }) => {
    const styles: Record<TextareaSize, ReturnType<typeof css>> = {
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
    const styles: Record<TextareaVariant, ReturnType<typeof css>> = {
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

export const StyledTextarea = styled.textarea`
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font: inherit;
  color: ${({ theme }) => theme.colors.text};
  resize: vertical;
  min-height: 80px;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSubtle};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;
