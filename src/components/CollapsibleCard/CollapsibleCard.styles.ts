import styled from "styled-components";

export const CardWrapper = styled.div<{ $accentColor?: string }>`
  border: ${({ theme }) => theme.borders.thin} solid
    ${({ theme, $accentColor }) => $accentColor ?? theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surfaceRaised};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  overflow: hidden;
`;

export const CardHeader = styled.button<{
  $open: boolean;
  $accentColor?: string;
}>`
  width: 100%;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[3]};
  padding: ${({ theme }) => theme.spacing[4]};
  background: ${({ theme }) => theme.colors.surfaceRaised};
  border: none;
  cursor: pointer;
  text-align: left;
  transition: background-color ${({ theme }) => theme.transitions.base};

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceSunken};
  }

  &:focus-visible {
    outline: 2px solid
      ${({ theme, $accentColor }) => $accentColor ?? theme.colors.focusRing};
    outline-offset: -2px;
  }
`;

export const HeaderText = styled.div`
  flex: 1;
  min-width: 0;
`;

export const Title = styled.span`
  display: block;
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.text};
`;

export const Subtitle = styled.span`
  display: block;
  margin-top: 2px;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  flex-shrink: 0;
`;

export const ChevronWrapper = styled.span<{
  $open: boolean;
  $accentColor?: string;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform ${({ theme }) => theme.transitions.base};
  transform: ${({ $open }) => ($open ? "rotate(180deg)" : "rotate(0deg)")};
  color: ${({ theme, $accentColor }) => $accentColor ?? theme.colors.textMuted};
`;

export const ContentWrapper = styled.div<{ $open: boolean }>`
  display: grid;
  grid-template-rows: ${({ $open }) => ($open ? "1fr" : "0fr")};
  transition: grid-template-rows ${({ theme }) => theme.transitions.base};
`;

export const ContentInner = styled.div`
  overflow: hidden;
`;

export const ContentBody = styled.div`
  padding: ${({ theme }) => theme.spacing[4]};
  border-top: ${({ theme }) => theme.borders.thin} solid
    ${({ theme }) => theme.colors.border};
`;
