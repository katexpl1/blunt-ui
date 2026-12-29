import type { Theme } from "./types";
import {
  palette,
  space,
  radii,
  fontSizes,
  fontWeights,
  lineHeights,
  fonts,
  zIndex,
  transitions,
} from "./tokens";

/**
 * The default theme — a clean, neutral, modern light appearance.
 *
 * This is blunt-ui's shipped look: unopinionated surfaces, a *monochrome*
 * near-black accent, hairline borders and soft elevation. It intentionally has
 * no brand colour of its own so it drops into any product neutrally. To ship a
 * branded look, call `createTheme(accent)` with your brand colour, or supply a
 * fully custom `Theme` object.
 */
export const defaultTheme: Theme = {
  colors: {
    surface: palette.neutral[0],
    surfaceRaised: palette.neutral[0],
    surfaceSunken: palette.neutral[100],
    surfaceHover: palette.neutral[200],
    surfaceMuted: palette.neutral[150],

    text: palette.neutral[900],
    textMuted: palette.neutral[600],
    textSubtle: palette.neutral[400],
    textOnAccent: palette.neutral[0],

    // `border` is decorative (dividers, cards); `borderStrong` is for
    // interactive controls and meets WCAG 1.4.11 (>=3:1) non-text contrast.
    border: palette.neutral[200],
    borderHover: palette.neutral[400],
    borderStrong: palette.neutral[500],

    accent: palette.neutral[900],
    accentHover: palette.neutral[800],
    accentActive: palette.black,
    // Monochrome accent → its "subtle" tint IS the neutral muted fill (#eaeaea),
    // so accent-tinted chips (primary Badge) match the neutral grays. In a
    // branded theme (createTheme) this becomes a tint of the brand colour.
    accentSubtle: palette.neutral[150],

    focusRing: palette.neutral[900],

    danger: {
      solid: palette.red[500],
      hover: palette.red[600],
      subtle: palette.red[50],
    },
    success: {
      solid: palette.green[500],
      hover: palette.green[600],
      subtle: palette.green[50],
    },
    warning: {
      solid: palette.amber[500],
      hover: palette.amber[600],
      subtle: palette.amber[50],
    },
    info: {
      solid: palette.blue[500],
      hover: palette.blue[600],
      subtle: palette.blue[50],
    },
  },

  spacing: space,
  radius: radii,

  borders: {
    thin: "1px",
    thick: "2px",
  },

  shadows: {
    none: "none",
    sm: "0 1px 2px rgba(24, 24, 27, 0.06)",
    md: "0 4px 12px rgba(24, 24, 27, 0.08)",
    lg: "0 12px 32px rgba(24, 24, 27, 0.12)",
    focusRing: `0 0 0 3px ${palette.neutral[200]}`,
  },

  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  zIndex,
  transitions,
};

/* --- accent customisation ------------------------------------------------- */

function parseHex(hex: string): [number, number, number] {
  const normalized = hex.replace("#", "");
  const full =
    normalized.length === 3
      ? normalized
          .split("")
          .map((character) => character + character)
          .join("")
      : normalized;

  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function toHex(channels: [number, number, number]): string {
  return (
    "#" +
    channels
      .map((channel) => {
        const clamped = Math.max(0, Math.min(255, Math.round(channel)));

        return clamped.toString(16).padStart(2, "0");
      })
      .join("")
  );
}

/** Darken a colour toward black by `amount` (0–1). */
function shade(hex: string, amount: number): string {
  const [red, green, blue] = parseHex(hex);

  return toHex([red * (1 - amount), green * (1 - amount), blue * (1 - amount)]);
}

/** Lighten a colour toward white by `amount` (0–1). */
function tint(hex: string, amount: number): string {
  const [red, green, blue] = parseHex(hex);

  return toHex([
    red + (255 - red) * amount,
    green + (255 - green) * amount,
    blue + (255 - blue) * amount,
  ]);
}

/** Pick black or white text for best contrast on a given background. */
function contrastText(hex: string): string {
  const [red, green, blue] = parseHex(hex);
  const luminance = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;

  return luminance > 0.6 ? palette.neutral[900] : palette.neutral[0];
}

/**
 * Build a theme from the neutral default by swapping in a single brand accent.
 *
 * Everything else (surfaces, text, borders, radii, type) stays on the neutral
 * base — only the accent, its hover/active shades, the subtle tint used for
 * selected backgrounds, the on-accent text colour and the focus ring are
 * derived from `accent`. This is the one-line path to a branded look:
 *
 * ```ts
 * const theme = createTheme("#4f46e5"); // indigo-branded blunt-ui
 * ```
 */
export function createTheme(accent: string): Theme {
  return {
    ...defaultTheme,
    colors: {
      ...defaultTheme.colors,
      accent,
      accentHover: shade(accent, 0.12),
      accentActive: shade(accent, 0.24),
      accentSubtle: tint(accent, 0.88),
      textOnAccent: contrastText(accent),
      focusRing: accent,
    },
    shadows: {
      ...defaultTheme.shadows,
      focusRing: `0 0 0 3px ${tint(accent, 0.7)}`,
    },
  };
}
