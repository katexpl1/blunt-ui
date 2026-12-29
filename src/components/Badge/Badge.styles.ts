import styled, { css } from "styled-components";
import type { BadgeVariant, BadgeSize } from "./Badge.types";

export const StyledBadge = styled.span<{
  $variant: BadgeVariant;
  $size: BadgeSize;
}>`
  display: inline-flex;
  align-items: center;
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  letter-spacing: 0.02em;
  cursor: default;
  border-radius: ${({ theme }) => theme.radius.sm};
  white-space: nowrap;

  ${({ $size, theme }) => {
    const sizes: Record<BadgeSize, ReturnType<typeof css>> = {
      sm: css`
        padding: ${theme.spacing[0.5]} ${theme.spacing[2]};
        font-size: ${theme.fontSizes.xs};
      `,
      md: css`
        padding: ${theme.spacing[1]} ${theme.spacing[3]};
        font-size: ${theme.fontSizes.sm};
      `,
    };

    return sizes[$size];
  }}

  ${({ $variant, theme }) => {
    const variants: Record<BadgeVariant, ReturnType<typeof css>> = {
      primary: css`
        background: ${theme.colors.accentSubtle};
        color: ${theme.colors.accent};
      `,
      success: css`
        background: ${theme.colors.success.subtle};
        color: ${theme.colors.success.solid};
      `,
      error: css`
        background: ${theme.colors.danger.subtle};
        color: ${theme.colors.danger.solid};
      `,
      warning: css`
        background: ${theme.colors.warning.subtle};
        color: ${theme.colors.warning.solid};
      `,
      info: css`
        background: ${theme.colors.info.subtle};
        color: ${theme.colors.info.solid};
      `,
    };

    return variants[$variant];
  }}
`;
