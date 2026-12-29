import styled, { css, keyframes } from "styled-components";
import type { DefaultTheme } from "styled-components";
import type { TableSize } from "./Table.types";

const cellPadding = ($size: TableSize, theme: DefaultTheme) => {
  if ($size === "sm") {
    return `${theme.spacing[1]} ${theme.spacing[2]}`;
  }
  if ($size === "lg") {
    return `${theme.spacing[3]} ${theme.spacing[4]}`;
  }

  return `${theme.spacing[2]} ${theme.spacing[3]}`;
};

export const TableWrapper = styled.div<{
  $borderColor?: string;
  $scrollable?: boolean;
}>`
  width: 100%;
  border: ${({ theme }) => theme.borders.thin} solid
    ${({ theme, $borderColor }) => $borderColor ?? theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;

  ${({ $scrollable }) =>
    $scrollable
      ? css`
          display: flex;
          flex-direction: column;
        `
      : css`
          overflow-x: auto;
        `}
`;

export const TableScrollArea = styled.div<{ $maxHeight?: number | string }>`
  overflow: auto;
  min-height: 0;

  ${({ $maxHeight }) =>
    $maxHeight !== undefined &&
    css`
      max-height: ${typeof $maxHeight === "number"
        ? `${$maxHeight}px`
        : $maxHeight};
    `}
`;

export const StyledTable = styled.table<{ $size: TableSize }>`
  width: max-content;
  min-width: 100%;
  border-collapse: collapse;
  font-size: ${({ $size, theme }) => {
    const map: Record<TableSize, string> = {
      sm: theme.fontSizes.sm,
      md: theme.fontSizes.md,
      lg: theme.fontSizes.lg,
    };

    return map[$size];
  }};

  caption {
    padding: ${({ theme }) => theme.spacing[2]} 0;
  }
`;

export const Thead = styled.thead<{
  $headerColor?: string;
  $borderColor?: string;
  $stickyHeader?: boolean;
}>`
  ${({ $stickyHeader }) =>
    $stickyHeader &&
    css`
      position: sticky;
      top: 0;
      z-index: 1;
    `}

  ${({ theme, $headerColor, $borderColor }) =>
    $headerColor
      ? css`
          --th-bg: ${$headerColor};
          --th-text: ${theme.colors.surface};
          --th-sep: rgba(255, 255, 255, 0.25);
        `
      : css`
          --th-bg: ${theme.colors.surfaceSunken};
          --th-text: ${theme.colors.textMuted};
          --th-sep: ${$borderColor ?? theme.colors.border};
        `}
`;

export const Tbody = styled.tbody<{
  $striped?: boolean;
  $rowColor?: string;
  $stripeColor?: string;
}>`
  ${({ $rowColor }) =>
    $rowColor &&
    css`
      tr {
        background-color: ${$rowColor};
      }
    `}

  ${({ $striped, theme, $stripeColor }) =>
    $striped &&
    css`
      tr:nth-child(even) {
        background-color: ${$stripeColor ?? theme.colors.surfaceSunken};
      }
    `}

  td {
    transition: background-color ${({ theme }) => theme.transitions.base};
  }

  tr:last-child td {
    border-bottom: none;
  }

  tr:hover td {
    background-color: ${({ theme }) => theme.colors.surfaceSunken};
  }
`;

export const Tr = styled.tr``;

export const ClickableTr = styled(Tr)<{ $accentColor?: string }>`
  cursor: pointer;

  td {
    transition:
      background-color ${({ theme }) => theme.transitions.fast},
      box-shadow ${({ theme }) => theme.transitions.fast};
  }

  &:hover td {
    background-color: ${({ theme }) => theme.colors.surfaceSunken};
  }

  &:hover td:first-child {
    box-shadow: inset 4px 0 0
      ${({ $accentColor, theme }) => $accentColor ?? theme.colors.accent};
  }
`;

export const Th = styled.th<{ $size: TableSize; $bordered?: boolean }>`
  background-color: var(--th-bg);
  color: var(--th-text);
  text-align: left;
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  white-space: nowrap;

  padding: ${({ $size, theme }) => cellPadding($size, theme)};

  border-bottom: ${({ theme }) => theme.borders.thin} solid var(--th-sep);
  ${({ $bordered }) =>
    $bordered &&
    css`
      border-right: 1px solid var(--th-sep);
      &:last-child {
        border-right: none;
      }
    `}
`;

export const SortButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1]};
  background: none;
  border: none;
  cursor: pointer;
  font: inherit;
  color: inherit;
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  padding: 0;
  width: 100%;
  text-align: left;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
    border-radius: 2px;
  }
`;

export const SortIcon = styled.span`
  opacity: 0.5;
  display: inline-flex;
  align-items: center;
`;

export const Td = styled.td<{
  $size: TableSize;
  $bordered?: boolean;
  $borderColor?: string;
}>`
  padding: ${({ $size, theme }) => cellPadding($size, theme)};

  ${({ $bordered, $borderColor, theme }) =>
    $bordered
      ? css`
          border: ${theme.borders.thin} solid
            ${$borderColor ?? theme.colors.border};
        `
      : css`
          border-bottom: ${theme.borders.thin} solid
            ${$borderColor ?? theme.colors.border};
        `}
`;

export const EmptyCell = styled.td`
  text-align: center;
  color: ${({ theme }) => theme.colors.textSubtle};
  padding: ${({ theme }) => `${theme.spacing[4]} ${theme.spacing[3]}`};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  border-bottom: none;
`;

const shimmer = keyframes`
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
`;

export const SkeletonCell = styled(Td)``;

export const SkeletonLine = styled.div`
  height: 14px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.surfaceHover} 25%,
    ${({ theme }) => theme.colors.surfaceSunken} 50%,
    ${({ theme }) => theme.colors.surfaceHover} 75%
  );
  background-size: 800px 100%;
  animation: ${shimmer} 1.6s ease-in-out infinite;
`;

export const PaginationBar = styled.div<{ $hasPageSizeOptions?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ $hasPageSizeOptions }) =>
    $hasPageSizeOptions ? "space-between" : "center"};
  gap: ${({ theme }) => theme.spacing[1]};
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[3]}`};
  flex-shrink: 0;
  flex-wrap: wrap;
  border-top: ${({ theme }) => theme.borders.thin} solid
    ${({ theme }) => theme.colors.border};
`;

export const PageSizeControl = styled.label`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
  white-space: nowrap;

  select {
    padding: ${({ theme }) => `${theme.spacing[1]} ${theme.spacing[2]}`};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    font-family: inherit;
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.surface};
    cursor: pointer;
    border: ${({ theme }) => theme.borders.thin} solid
      ${({ theme }) => theme.colors.borderStrong};
    border-radius: ${({ theme }) => theme.radius.md};
    transition: border-color ${({ theme }) => theme.transitions.fast};

    &:hover {
      border-color: ${({ theme }) => theme.colors.accent};
    }

    &:focus {
      outline: 2px solid ${({ theme }) => theme.colors.focusRing};
      outline-offset: 1px;
    }
  }
`;

export const PageButtons = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1]};
  flex-wrap: wrap;
  justify-content: center;
`;

export const PageButton = styled.button<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 32px;
  height: 32px;
  padding: 0 ${({ theme }) => theme.spacing[2]};
  font: inherit;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  cursor: pointer;
  border: ${({ theme }) => theme.borders.thin} solid
    ${({ $active, theme }) => ($active ? theme.colors.accent : "transparent")};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.accent : "transparent"};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.textOnAccent : theme.colors.textMuted};
  transition:
    background-color ${({ theme }) => theme.transitions.fast},
    border-color ${({ theme }) => theme.transitions.fast};

  &:hover:not(:disabled) {
    background: ${({ $active, theme }) =>
      $active ? theme.colors.accentActive : theme.colors.surfaceSunken};
    border-color: ${({ $active, theme }) =>
      $active ? theme.colors.accentActive : "transparent"};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focusRing};
    outline-offset: 2px;
  }
`;
