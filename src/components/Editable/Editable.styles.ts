import styled, { css } from "styled-components";

export const Wrapper = styled.span`
  display: inline-block;
`;

export const Preview = styled.span<{ $disabled?: boolean; $empty?: boolean }>`
  display: inline-block;
  min-width: 60px;
  padding: ${({ theme }) => `${theme.spacing[1]} ${theme.spacing[2]}`};
  border: ${({ theme }) => theme.borders.thin} solid transparent;
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ $empty, theme }) =>
    $empty ? theme.colors.textSubtle : "inherit"};

  ${({ $disabled, theme }) =>
    $disabled
      ? css`
          opacity: 0.5;
        `
      : css`
          cursor: text;
          transition:
            border-color 0.15s ease,
            box-shadow 0.15s ease;

          &:hover {
            border-color: ${theme.colors.accent};
            box-shadow: ${theme.shadows.focusRing};
          }

          &:focus {
            outline: none;
            border-color: ${theme.colors.accent};
            box-shadow: ${theme.shadows.focusRing};
          }
        `}
`;

export const EditInput = styled.input`
  display: inline-block;
  min-width: 60px;
  padding: ${({ theme }) => `${theme.spacing[1]} ${theme.spacing[2]}`};
  border: ${({ theme }) => theme.borders.thin} solid
    ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.radius.md};
  font: inherit;
  color: ${({ theme }) => theme.colors.text};
  background: ${({ theme }) => theme.colors.surface};
  outline: none;
  box-shadow: ${({ theme }) => theme.shadows.focusRing};
`;
