import styled, { css } from "styled-components";
import type { LinkVariant } from "./Link.types";

export const StyledLink = styled.a<{ $variant: LinkVariant }>`
  text-decoration: underline;
  text-underline-offset: 2px;
  transition: color ${({ theme }) => theme.transitions.fast};

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focusRing};
    outline-offset: 2px;
    border-radius: 2px;
  }

  ${({ $variant, theme }) => {
    const styles: Record<LinkVariant, ReturnType<typeof css>> = {
      ["default"]: css`
        color: ${theme.colors.accent};
        &:hover {
          color: ${theme.colors.accentHover};
        }
      `,
      ["subtle"]: css`
        color: ${theme.colors.textMuted};
        &:hover {
          color: ${theme.colors.text};
        }
      `,
    };

    return styles[$variant];
  }}
`;
