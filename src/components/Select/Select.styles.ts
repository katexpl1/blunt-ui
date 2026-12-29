import styled, { css } from "styled-components";
import type { SelectSize, SelectVariant } from "./Select.types";

export const Wrapper = styled.div<{ $fullWidth?: boolean }>`
  display: inline-flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[1]};
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};
  position: relative;
  min-width: 0;
`;

export { FieldLabel as Label } from "../shared/field.styles";

/* Renders all option labels as invisible zero-height text so the wrapper
   stays as wide as the widest option regardless of which is selected. */
export const WidthSetter = styled.div`
  height: 0;
  overflow: hidden;
  visibility: hidden;
  pointer-events: none;
  display: flex;
  flex-direction: column;
`;

export const Trigger = styled.button<{
  $size: SelectSize;
  $variant: SelectVariant;
  $error?: boolean;
  $disabled?: boolean;
  $open?: boolean;
}>`
  appearance: none;
  width: 100%;
  border-radius: ${({ theme }) => theme.radius.md};
  cursor: ${({ $disabled }) => ($disabled ? "not-allowed" : "pointer")};
  font: inherit;
  color: ${({ theme }) => theme.colors.text};
  background-color: ${({ theme }) => theme.colors.surface};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  text-align: left;
  transition:
    border-color ${({ theme }) => theme.transitions.fast},
    box-shadow ${({ theme }) => theme.transitions.fast};

  ${({ $size, theme }) => {
    const sizes: Record<SelectSize, ReturnType<typeof css>> = {
      sm: css`
        padding: ${theme.spacing[1]} ${theme.spacing[2]};
        font-size: ${theme.fontSizes.sm};
      `,
      md: css`
        padding: ${theme.spacing[2]} ${theme.spacing[3]};
        font-size: ${theme.fontSizes.md};
      `,
      lg: css`
        padding: ${theme.spacing[3]} ${theme.spacing[4]};
        font-size: ${theme.fontSizes.lg};
      `,
    };

    return sizes[$size];
  }}

  ${({ $variant, theme }) => {
    const variants: Record<SelectVariant, ReturnType<typeof css>> = {
      default: css`
        border: ${theme.borders.thin} solid ${theme.colors.border};
      `,
      outlined: css`
        border: ${theme.borders.thick} solid ${theme.colors.accent};
      `,
    };

    return variants[$variant];
  }}

  ${({ $error, theme }) =>
    $error &&
    css`
      border-color: ${theme.colors.danger.solid};
    `}

  ${({ $disabled }) =>
    $disabled &&
    css`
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

export const TriggerText = styled.span<{ $placeholder?: boolean }>`
  flex: 1;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: ${({ $placeholder, theme }) =>
    $placeholder ? theme.colors.textSubtle : theme.colors.text};
`;

export const TriggerIcons = styled.span`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1]};
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const ChevronIcon = styled.span<{ $open: boolean }>`
  display: inline-flex;
  align-items: center;
  transition: transform ${({ theme }) => theme.transitions.fast};
  transform: ${({ $open }) => ($open ? "rotate(180deg)" : "rotate(0deg)")};
`;

/* Position is set via inline style from portal (position: fixed + coords).
   This component only handles visual appearance. */
export const DropdownPanel = styled.ul`
  z-index: ${({ theme }) => theme.zIndex.dropdown};
  margin: 0;
  padding: ${({ theme }) => theme.spacing[1]} 0;
  list-style: none;
  background-color: ${({ theme }) => theme.colors.surfaceRaised};
  border: ${({ theme }) => theme.borders.thin} solid
    ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadows.md};
  max-height: 240px;
  overflow-y: auto;
`;

export const SearchWrapper = styled.div`
  padding: ${({ theme }) => theme.spacing[2]};
  border-bottom: ${({ theme }) => theme.borders.thin} solid
    ${({ theme }) => theme.colors.border};
`;

export const SearchInput = styled.input`
  width: 100%;
  border: ${({ theme }) => theme.borders.thin} solid
    ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => `${theme.spacing[1]} ${theme.spacing[2]}`};
  font: inherit;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.text};
  background: ${({ theme }) => theme.colors.surfaceSunken};
  outline: none;

  &:focus {
    background: ${({ theme }) => theme.colors.surface};
    border-color: ${({ theme }) => theme.colors.accent};
    box-shadow: ${({ theme }) => theme.shadows.focusRing};
  }
`;

export const NoOptions = styled.li`
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[3]}`};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSubtle};
  list-style: none;
`;

export const OptionItem = styled.li<{
  $selected?: boolean;
  $focused?: boolean;
  $disabled?: boolean;
}>`
  display: flex;
  align-items: center;
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[3]}`};
  font-size: ${({ theme }) => theme.fontSizes.md};
  cursor: ${({ $disabled }) => ($disabled ? "not-allowed" : "pointer")};
  color: ${({ $disabled, theme }) =>
    $disabled ? theme.colors.textSubtle : theme.colors.text};

  background-color: ${({ $selected, $focused, theme }) => {
    if ($selected) {
      return theme.colors.accentSubtle;
    }
    if ($focused) {
      return theme.colors.surfaceSunken;
    }

    return "transparent";
  }};

  font-weight: ${({ $selected, theme }) =>
    $selected ? theme.fontWeights.semibold : theme.fontWeights.normal};

  ${({ $selected, theme }) =>
    $selected &&
    css`
      border-left: ${theme.spacing[1]} solid ${theme.colors.accent};
      padding-left: ${theme.spacing[2]};
    `}

  &:hover {
    background-color: ${({ $disabled, $selected, theme }) => {
      if ($disabled) {
        return "transparent";
      }
      if ($selected) {
        return theme.colors.accentSubtle;
      }

      return theme.colors.surfaceSunken;
    }};
  }
`;

export { FieldHelperText as HelperText } from "../shared/field.styles";

export const ClearButton = styled.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textMuted};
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
