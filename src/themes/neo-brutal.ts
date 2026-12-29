import type { Theme } from "./types";
import {
  space,
  fontSizes,
  fontWeights,
  lineHeights,
  fonts,
  zIndex,
} from "./tokens";

/** Pick black or white for maximum contrast against a given hex background. */
function contrastColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  const luminance =
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  return luminance > 0.179 ? "#111111" : "#ffffff";
}

const ink = "#111111";

/**
 * Neo-brutalist theme — bold, high-contrast, sharp corners and hard offset
 * shadows. It satisfies the exact same `Theme` contract as `defaultTheme`; its
 * personality lives entirely in token *values* (thick dark borders, crisp
 * drop-shadows, near-zero radius), with no special-casing in component code.
 * Kept as a showcase of how far the system re-skins from data alone.
 */
export const neoBrutalTheme: Theme = {
  colors: {
    surface: "#ffffff",
    surfaceRaised: "#ffffff",
    surfaceSunken: "#f5f0e8",
    surfaceHover: "#e8e3db",
    surfaceMuted: "#e8e3db",

    text: ink,
    textMuted: "#3c3830",
    textSubtle: "#706c64",
    textOnAccent: ink,

    border: ink,
    borderHover: ink,
    borderStrong: ink,

    accent: "#ffd000",
    accentHover: "#ffd000",
    accentActive: "#e6bb00",
    accentSubtle: "#fffde6",

    focusRing: ink,

    danger: { solid: "#ff3333", hover: "#e60000", subtle: "#fff0f0" },
    success: { solid: "#00cc44", hover: "#00a838", subtle: "#f0fff4" },
    warning: { solid: "#ff9900", hover: "#e68a00", subtle: "#fffbe6" },
    info: { solid: "#3333ff", hover: "#1a1ae6", subtle: "#f0f0ff" },
  },

  spacing: space,

  radius: {
    none: "0",
    sm: "2px",
    md: "2px",
    lg: "4px",
    xl: "6px",
    pill: "9999px",
  },

  borders: {
    thin: "2px",
    thick: "3px",
  },

  shadows: {
    none: "none",
    sm: `2px 2px 0 ${ink}`,
    md: `4px 4px 0 ${ink}`,
    lg: `6px 6px 0 ${ink}`,
    focusRing: `3px 3px 0 ${ink}`,
  },

  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  zIndex,
  transitions: { fast: "100ms ease", base: "120ms ease" },
};

/** Build a neo-brutal theme with a custom accent (auto-picks readable text). */
export function createNeoBrutalTheme(accent: string): Theme {
  return {
    ...neoBrutalTheme,
    colors: {
      ...neoBrutalTheme.colors,
      accent,
      accentHover: accent,
      accentActive: accent,
      accentSubtle: "#fffff0",
      textOnAccent: contrastColor(accent),
    },
  };
}
