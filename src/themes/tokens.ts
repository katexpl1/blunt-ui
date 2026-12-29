/**
 * Primitive design tokens — the raw, context-free values of the system.
 *
 * These are the lowest tier of the two-tier token model. They carry NO meaning
 * about where they are used (a hex value, a pixel step). Components never read
 * these directly; a theme maps them onto *semantic* tokens (see `types.ts` and
 * `default.ts`). Centralising them here keeps the palette editable in one place
 * and makes a future migration to CSS custom properties a one-file change.
 */

/** Raw colour ramps. Semantic tokens are composed from these. */
export const palette = {
  black: "#0a0a0a",

  neutral: {
    0: "#ffffff",
    50: "#fafafa",
    100: "#f4f4f5",
    150: "#eaeaea",
    200: "#e4e4e7",
    300: "#d4d4d8",
    400: "#a1a1aa",
    500: "#71717a",
    600: "#52525b",
    700: "#3f3f46",
    800: "#27272a",
    900: "#18181b",
  },

  blue: {
    50: "#eff6ff",
    100: "#dbeafe",
    500: "#2563eb",
    600: "#1d4ed8",
    700: "#1e40af",
  },
  red: {
    50: "#fef2f2",
    500: "#dc2626",
    600: "#b91c1c",
  },
  green: {
    50: "#f0fdf4",
    500: "#16a34a",
    600: "#15803d",
  },
  amber: {
    50: "#fffbeb",
    500: "#d97706",
    600: "#b45309",
  },
} as const;

/** Spacing scale (4px base). Numeric keys mirror a t-shirt-free, additive ramp. */
export const space = {
  0: "0",
  0.5: "2px",
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  8: "32px",
  10: "40px",
  12: "48px",
  16: "64px",
} as const;

/** Corner radius scale. `pill` fully rounds; `none` opts out. */
export const radii = {
  none: "0",
  sm: "4px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  pill: "9999px",
} as const;

export const fontSizes = {
  xs: "12px",
  sm: "14px",
  md: "16px",
  lg: "18px",
  xl: "24px",
  "2xl": "32px",
} as const;

export const fontWeights = {
  normal: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const;

export const lineHeights = {
  tight: "1.2",
  normal: "1.5",
  relaxed: "1.7",
} as const;

export const fonts = {
  sans: '"Space Grotesk", system-ui, -apple-system, sans-serif',
} as const;

export const zIndex = {
  dropdown: 1000,
  modal: 1100,
  toast: 1200,
} as const;

/** Motion tokens. Keep durations short; respect reduced-motion at usage sites. */
/**
 * Interaction timing. A single weighted curve (decelerates into place) is
 * shared by every hover/press/colour transition so the whole library feels
 * like one surface. `fast` is for colour/background/border feedback on hover
 * and press; `base` is for larger moves (expanding panels, position shifts).
 */
export const transitions = {
  fast: "150ms cubic-bezier(0.22, 1, 0.36, 1)",
  base: "250ms cubic-bezier(0.22, 1, 0.36, 1)",
} as const;
