import styled, { css } from "styled-components";
import type { SwitchSize } from "./Switch.types";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[1]};
`;

export const SwitchLabel = styled.label<{ $disabled?: boolean }>`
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

export const SwitchTrack = styled.div<{
  $checked?: boolean;
  $disabled?: boolean;
  $size?: SwitchSize;
  $color?: string;
  $borderColor?: string;
}>`
  position: relative;
  flex-shrink: 0;
  border-radius: ${({ theme }) => theme.radius.pill};
  border: none;
  background-color: ${({ $checked, $color, $borderColor, theme }) =>
    $checked
      ? ($color ?? theme.colors.accent)
      : ($borderColor ?? theme.colors.surfaceMuted)};
  transition:
    background-color ${({ theme }) => theme.transitions.fast},
    box-shadow ${({ theme }) => theme.transitions.fast};

  ${({ $size = "md" }) => {
    const sizes: Record<SwitchSize, ReturnType<typeof css>> = {
      sm: css`
        width: 36px;
        height: 20px;
      `,
      md: css`
        width: 44px;
        height: 24px;
      `,
    };

    return sizes[$size];
  }}

  &::after {
    content: "";
    position: absolute;
    top: 50%;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.colors.surface};
    box-shadow: ${({ theme }) => theme.shadows.sm};
    transition: transform ${({ theme }) => theme.transitions.fast};

    ${({ $size = "md", $checked }) => {
      /* track sm 36 / md 44, thumb sm 12 / md 16, symmetric 4px inset:
         off = 4px, on = track - thumb - 4px */
      const smThumb = css`
        width: 12px;
        height: 12px;
        margin-top: -6px;
        transform: translateX(${$checked ? "20px" : "4px"});
      `;
      const mdThumb = css`
        width: 16px;
        height: 16px;
        margin-top: -8px;
        transform: translateX(${$checked ? "24px" : "4px"});
      `;

      return $size === "sm" ? smThumb : mdThumb;
    }}
  }
`;

export const LabelText = styled.span<{ $size?: SwitchSize }>`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
`;
