import styled, { css } from "styled-components";
import type { DatePickerSize } from "./DatePicker.types";

export const DatePickerWrapper = styled.div`
  position: relative;
  display: inline-flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[1]};
`;

export const TriggerContainer = styled.div<{
  $size: DatePickerSize;
  $error?: boolean;
  $disabled?: boolean;
}>`
  display: flex;
  align-items: center;
  border: ${({ theme }) => theme.borders.thin} solid
    ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.md};
  cursor: pointer;
  user-select: none;
  min-width: 200px;
  transition:
    border-color ${({ theme }) => theme.transitions.fast},
    box-shadow ${({ theme }) => theme.transitions.fast};

  ${({ $size, theme }) => {
    const styles: Record<DatePickerSize, ReturnType<typeof css>> = {
      ["sm"]: css`
        padding: ${theme.spacing[1]} ${theme.spacing[2]};
        font-size: ${theme.fontSizes.sm};
      `,
      ["md"]: css`
        padding: ${theme.spacing[2]} ${theme.spacing[3]};
        font-size: ${theme.fontSizes.md};
      `,
      ["lg"]: css`
        padding: ${theme.spacing[3]} ${theme.spacing[4]};
        font-size: ${theme.fontSizes.lg};
      `,
    };

    return styles[$size];
  }}

  ${({ $error, theme }) =>
    $error &&
    css`
      border-color: ${theme.colors.danger.solid};
    `}

  ${({ $disabled }) =>
    $disabled &&
    css`
      cursor: not-allowed;
      opacity: 0.5;
    `}

  ${({ $error, $disabled, theme }) =>
    !$error &&
    !$disabled &&
    css`
      &:hover:not(:focus-visible) {
        border-color: ${theme.colors.borderHover};
      }
    `}

  &:focus-visible {
    outline: none;
    border-color: ${({ $error, theme }) =>
      $error ? theme.colors.danger.solid : theme.colors.accent};
    box-shadow: ${({ $error, theme }) =>
      $error
        ? `0 0 0 3px ${theme.colors.danger.subtle}`
        : theme.shadows.focusRing};
  }
`;

export const TriggerText = styled.span<{ $hasValue: boolean }>`
  flex: 1;
  color: ${({ $hasValue, theme }) =>
    $hasValue ? theme.colors.text : theme.colors.textSubtle};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const IconSlot = styled.span`
  display: inline-flex;
  align-items: center;
  margin-left: ${({ theme }) => theme.spacing[2]};
  color: ${({ theme }) => theme.colors.textMuted};
  flex-shrink: 0;
`;

export const ClearButton = styled.button`
  display: inline-flex;
  align-items: center;
  margin-left: ${({ theme }) => theme.spacing[2]};
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textMuted};
  flex-shrink: 0;
  transition: color ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focusRing};
    outline-offset: 2px;
    border-radius: 2px;
  }
`;

export { FieldHelperText as HelperText } from "../shared/field.styles";

export const CalendarPopover = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  z-index: ${({ theme }) => theme.zIndex.dropdown};
  background: ${({ theme }) => theme.colors.surfaceRaised};
  border: ${({ theme }) => theme.borders.thin} solid
    ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  padding: ${({ theme }) => theme.spacing[3]};
  min-width: 280px;
`;

export const CalendarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing[3]};
`;

export const NavButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  background: none;
  border-radius: ${({ theme }) => theme.radius.md};
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textMuted};
  padding: 0;
  transition:
    background-color ${({ theme }) => theme.transitions.fast},
    color ${({ theme }) => theme.transitions.fast};

  &:hover {
    background-color: ${({ theme }) => theme.colors.surfaceSunken};
    color: ${({ theme }) => theme.colors.text};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focusRing};
    outline-offset: 2px;
  }
`;

export const MonthYear = styled.span`
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-size: ${({ theme }) => theme.fontSizes.md};
  color: ${({ theme }) => theme.colors.text};
`;

export const DayGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: ${({ theme }) => theme.spacing[0.5]};
`;

export const DayHeader = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.textMuted};
  padding: ${({ theme }) => theme.spacing[1]};
  margin-bottom: ${({ theme }) => theme.spacing[0.5]};
`;

export const DayCell = styled.button<{
  $currentMonth: boolean;
  $selected: boolean;
  $today: boolean;
  $rangeStart?: boolean;
  $rangeEnd?: boolean;
  $inRange?: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1;
  border: none;
  background: none;
  border-radius: ${({ theme }) => theme.radius.md};
  cursor: pointer;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  padding: ${({ theme }) => theme.spacing[1]};
  font-weight: ${({ $today, $selected, $rangeStart, $rangeEnd, theme }) =>
    $today || $selected || $rangeStart || $rangeEnd
      ? theme.fontWeights.semibold
      : theme.fontWeights.normal};
  pointer-events: ${({ $currentMonth }) => ($currentMonth ? "auto" : "none")};

  color: ${({
    $currentMonth,
    $selected,
    $today,
    $rangeStart,
    $rangeEnd,
    theme,
  }) => {
    if (!$currentMonth) {
      return theme.colors.textSubtle;
    }
    if ($selected || $rangeStart || $rangeEnd) {
      return theme.colors.textOnAccent;
    }
    if ($today) {
      return theme.colors.accent;
    }

    return theme.colors.text;
  }};

  background-color: ${({
    $selected,
    $rangeStart,
    $rangeEnd,
    $inRange,
    $currentMonth,
    theme,
  }) => {
    if (!$currentMonth) {
      return "transparent";
    }
    if ($selected || $rangeStart || $rangeEnd) {
      return theme.colors.accent;
    }
    if ($inRange) {
      return theme.colors.accentSubtle;
    }

    return "transparent";
  }};

  &:hover:not(:disabled) {
    background-color: ${({ $selected, $rangeStart, $rangeEnd, theme }) =>
      $selected || $rangeStart || $rangeEnd
        ? theme.colors.accentActive
        : theme.colors.surfaceSunken};
  }

  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focusRing};
    outline-offset: 1px;
  }
`;
