import styled from "styled-components";
import type { RadioGroupOrientation } from "./RadioGroup.types";

export const GroupRoot = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[2]};
`;

export const GroupLabel = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
`;

export const GroupItems = styled.div<{ $orientation: RadioGroupOrientation }>`
  display: flex;
  flex-direction: ${({ $orientation }) =>
    $orientation === "horizontal" ? "row" : "column"};
  flex-wrap: wrap;
  gap: ${({ $orientation, theme }) =>
    $orientation === "horizontal" ? theme.spacing[4] : theme.spacing[2]};
`;
