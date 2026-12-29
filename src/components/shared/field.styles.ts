import styled from "styled-components";

// Shared label + helper text for every form control, re-exported from each
// component's styles as Label / HelperText.
export const FieldLabel = styled.label`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
`;

export const FieldHelperText = styled.span<{ $error?: boolean }>`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ $error, theme }) =>
    $error ? theme.colors.danger.solid : theme.colors.textMuted};
`;
