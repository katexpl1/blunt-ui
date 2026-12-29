import styled, { keyframes } from "styled-components";
import { DISPLAY_FONT } from "./App.theme";

export const Canvas = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
`;

const drift = keyframes`
  0%   { transform: translate(0, 0) scale(1) rotate(0deg); }
  25%  { transform: translate(22%, 14%) scale(1.22) rotate(12deg); }
  50%  { transform: translate(8%, -24%) scale(0.86) rotate(-14deg); }
  75%  { transform: translate(-20%, 10%) scale(1.14) rotate(10deg); }
  100% { transform: translate(0, 0) scale(1) rotate(0deg); }
`;

export const Blob = styled.div<{
  $top?: string;
  $left?: string;
  $right?: string;
  $bottom?: string;
  $size: string;
  $shape: string;
  $opacity: number;
  $dur: string;
}>`
  position: absolute;
  top: ${({ $top }) => $top ?? "auto"};
  left: ${({ $left }) => $left ?? "auto"};
  right: ${({ $right }) => $right ?? "auto"};
  bottom: ${({ $bottom }) => $bottom ?? "auto"};
  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};
  border-radius: ${({ $shape }) => $shape};
  background: ${({ theme }) => theme.colors.accent};
  opacity: ${({ $opacity }) => $opacity};
  filter: blur(8px);
  pointer-events: none;
  animation: ${drift} ${({ $dur }) => $dur} ease-in-out infinite;
  will-change: transform;
  transition: background 0.4s ease;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Shell = styled.div`
  position: relative;
  z-index: 1;
  max-width: 940px;
  margin: 0 auto;
  padding: ${({ theme }) => `${theme.spacing[5]} ${theme.spacing[5]}`};

  @media (min-width: 720px) {
    padding: ${({ theme }) => `${theme.spacing[8]} ${theme.spacing[8]}`};
  }
`;

export const Brandmark = styled.span`
  font-family: ${DISPLAY_FONT};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.accent};
`;

export const Panel = styled.section`
  margin-top: ${({ theme }) => theme.spacing[10]};
  background: ${({ theme }) => theme.colors.surfaceRaised};
  border: ${({ theme }) => theme.borders.thin} solid
    ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.xl};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  padding: ${({ theme }) => theme.spacing[8]};

  @media (max-width: 520px) {
    padding: ${({ theme }) => theme.spacing[5]};
  }
`;

export const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[3]};

  & + & {
    margin-top: ${({ theme }) => theme.spacing[6]};
    padding-top: ${({ theme }) => theme.spacing[6]};
    border-top: ${({ theme }) => theme.borders.thin} solid
      ${({ theme }) => theme.colors.border};
  }
`;

export const GroupLabel = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textSubtle};
`;

export const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[3]};
`;

export const Fields = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing[4]};
  align-items: end;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const Footer = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing[3]};
  margin-top: ${({ theme }) => theme.spacing[12]};
  padding-top: ${({ theme }) => theme.spacing[6]};
  border-top: ${({ theme }) => theme.borders.thin} solid
    ${({ theme }) => theme.colors.border};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const FooterLinks = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[5]};
`;

const DARK = "#011627";

export const MacWindow = styled.div`
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
  border: ${({ theme }) => theme.borders.thin} solid
    ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  background: ${DARK};
`;

export const MacBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: #0a2540;
`;

export const MacDot = styled.span<{ $color: string }>`
  width: 12px;
  height: 12px;
  border-radius: 9999px;
  background: ${({ $color }) => $color};
`;

export const MacTitle = styled.span`
  margin-left: 8px;
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: #9fb3c8;
`;

export const EditorSplit = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  min-height: 320px;

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`;

export const CodePane = styled.div`
  background: ${DARK};
  padding: ${({ theme }) => theme.spacing[4]};
  overflow: auto;

  textarea {
    outline: none !important;
  }
`;

export const PreviewPane = styled.div`
  position: relative;
  background: ${({ theme }) => theme.colors.surfaceRaised};
  padding: ${({ theme }) => theme.spacing[6]};
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing[3]};
  border-left: 1px solid ${DARK};

  @media (max-width: 680px) {
    border-left: none;
    border-top: 1px solid ${DARK};
  }
`;

export const PreviewTag = styled.span`
  position: absolute;
  top: 12px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};

  &::before {
    content: "";
    width: 7px;
    height: 7px;
    border-radius: 9999px;
    background: ${({ theme }) => theme.colors.accent};
  }
`;

export const LiveErrorBar = styled.div`
  & pre {
    margin: ${({ theme }) => theme.spacing[2]} 0 0;
    color: ${({ theme }) => theme.colors.danger.solid};
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: ${({ theme }) => theme.fontSizes.xs};
    white-space: pre-wrap;
  }
`;
