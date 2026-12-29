import styled from "styled-components";
import { DISPLAY_FONT } from "./App.theme";

export const TopNav = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing[10]};
`;

export const SectionRule = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[3]};
  margin: ${({ theme }) => `${theme.spacing[12]} 0 ${theme.spacing[6]}`};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textSubtle};

  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: ${({ theme }) => theme.colors.border};
  }
`;

export const LandingHero = styled.section`
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[5]};
  margin-bottom: ${({ theme }) => theme.spacing[10]};
`;

export const LandingBig = styled.h1`
  margin: 0;
  font-family: ${DISPLAY_FONT};
  font-size: clamp(4rem, 16vw, 10rem);
  line-height: 0.82;
  color: ${({ theme }) => theme.colors.accent};
  transition: color 0.4s ease;
`;

export const LandingHint = styled.p`
  margin: 0;
  max-width: 34ch;
  font-size: clamp(1.1rem, 2.6vw, 1.5rem);
  line-height: 1.35;
  color: ${({ theme }) => theme.colors.text};
`;

export const BigSwatchRow = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing[3]};
`;

export const BigSwatch = styled.button<{ $color: string; $active: boolean }>`
  width: 52px;
  height: 52px;
  padding: 0;
  cursor: pointer;
  background: ${({ $color }) => $color};
  border: 3px solid ${({ theme }) => theme.colors.surface};
  border-radius: ${({ $active }) =>
    $active
      ? "42% 58% 70% 30% / 45% 45% 55% 55%"
      : "50% 50% 50% 50% / 50% 50% 50% 50%"};
  box-shadow: ${({ $active, $color }) =>
    $active ? `0 0 0 3px ${$color}` : "none"};
  transition:
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    border-radius 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.25s ease;

  &:hover {
    transform: scale(1.15) rotate(-6deg);
  }
`;

export const ParallaxLayer = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  will-change: transform;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
`;

export const Grain = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  pointer-events: none;
  opacity: 0.05;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E");
  background-size: 150px 150px;
`;
