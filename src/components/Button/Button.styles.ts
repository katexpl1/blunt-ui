import styled, { css, keyframes } from "styled-components";
import type { ButtonVariant, ButtonSize } from "./Button.types";

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

/** Inline loading spinner that inherits the button's text colour and size. */
export const ButtonSpinner = styled.span`
  width: 1em;
  height: 1em;
  flex-shrink: 0;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: ${spin} 0.6s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 1.4s;
  }
`;

export const StyledButton = styled.button<{
  $variant: ButtonVariant;
  $size: ButtonSize;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing[2]};
  border: ${({ theme }) => theme.borders.thin} solid transparent;
  border-radius: ${({ theme }) => theme.radius.md};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  line-height: ${({ theme }) => theme.lineHeights.tight};
  cursor: pointer;
  text-decoration: none;
  touch-action: manipulation;
  transition:
    background-color ${({ theme }) => theme.transitions.fast},
    border-color ${({ theme }) => theme.transitions.fast},
    box-shadow ${({ theme }) => theme.transitions.fast};

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focusRing};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  ${({ $variant, theme }) => {
    const variants: Record<ButtonVariant, ReturnType<typeof css>> = {
      primary: css`
        background-color: ${theme.colors.accent};
        color: ${theme.colors.textOnAccent};
        box-shadow: ${theme.shadows.sm};
        &:hover:not(:disabled) {
          background-color: ${theme.colors.accentHover};
        }
        &:active:not(:disabled) {
          background-color: ${theme.colors.accentActive};
        }
      `,
      secondary: css`
        background-color: ${theme.colors.surfaceMuted};
        color: ${theme.colors.text};
        &:hover:not(:disabled) {
          background-color: color-mix(
            in srgb,
            ${theme.colors.text} 10%,
            ${theme.colors.surfaceMuted}
          );
        }
        &:active:not(:disabled) {
          background-color: color-mix(
            in srgb,
            ${theme.colors.text} 16%,
            ${theme.colors.surfaceMuted}
          );
        }
      `,
      outline: css`
        background-color: transparent;
        color: ${theme.colors.accent};
        border-width: ${theme.borders.thick};
        border-color: ${theme.colors.accent};
        &:hover:not(:disabled) {
          background-color: ${theme.colors.accentSubtle};
        }
      `,
      danger: css`
        background-color: ${theme.colors.danger.subtle};
        color: ${theme.colors.danger.solid};
        &:hover:not(:disabled) {
          background-color: color-mix(
            in srgb,
            ${theme.colors.danger.solid} 14%,
            ${theme.colors.danger.subtle}
          );
        }
        &:active:not(:disabled) {
          background-color: color-mix(
            in srgb,
            ${theme.colors.danger.solid} 22%,
            ${theme.colors.danger.subtle}
          );
        }
      `,
    };

    return variants[$variant];
  }}

  ${({ $size, theme }) => {
    const sizes: Record<ButtonSize, ReturnType<typeof css>> = {
      sm: css`
        padding: ${theme.spacing[1]} ${theme.spacing[3]};
        font-size: ${theme.fontSizes.sm};
      `,
      md: css`
        padding: ${theme.spacing[2]} ${theme.spacing[4]};
        font-size: ${theme.fontSizes.md};
      `,
      lg: css`
        padding: ${theme.spacing[3]} ${theme.spacing[6]};
        font-size: ${theme.fontSizes.lg};
      `,
    };

    return sizes[$size];
  }}
`;
