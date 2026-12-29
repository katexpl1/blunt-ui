/**
 * Semantic theme contract — the tokens components actually consume.
 *
 * This is tier two of the token model: every value is named by *intent*
 * (surface, text, border, accent) rather than by its raw appearance. Swapping
 * a theme therefore means swapping data, never touching component code. All
 * themes (see `default.ts`, `neo-brutal.ts`) must satisfy this interface, which
 * is also what augments styled-components' `DefaultTheme` (see `styled.d.ts`).
 */

/** A solid colour paired with its tinted "subtle" background, for status UI. */
export interface StatusColor {
  /** Solid colour — used for text, icons, borders. */
  solid: string;
  /** One tonal step darker than `solid`, for hover/press on solid fills. */
  hover: string;
  /** Low-emphasis tinted background behind `solid`. */
  subtle: string;
}

export interface Theme {
  colors: {
    /** Base page background. */
    surface: string;
    /** Slightly elevated background (cards, popovers, menus). */
    surfaceRaised: string;
    /** Recessed background (inputs, muted panels). */
    surfaceSunken: string;
    /** Hover background for interactive surfaces. */
    surfaceHover: string;
    /**
     * Neutral *filled control* background — the shared default for secondary
     * buttons, neutral badges and other low-emphasis solid fills. One global
     * knob: change it and every neutral-filled control moves together.
     */
    surfaceMuted: string;

    /** Primary body text. */
    text: string;
    /** Secondary / supporting text. */
    textMuted: string;
    /** Lowest-emphasis text (placeholders, disabled hints). */
    textSubtle: string;
    /** Text/icon colour that sits on top of `accent`. */
    textOnAccent: string;

    /** Default hairline border. */
    border: string;
    /** Soft mid border for hover on inputs/controls — a gentle darkening. */
    borderHover: string;
    /** Higher-contrast border (focus-within, emphasis, framed themes). */
    borderStrong: string;

    /** Brand/action colour. */
    accent: string;
    /** `accent` hover state. */
    accentHover: string;
    /** `accent` active/pressed state. */
    accentActive: string;
    /** Tinted `accent` background (ghost/outline hover, selected rows). */
    accentSubtle: string;

    /** Focus ring colour. */
    focusRing: string;

    danger: StatusColor;
    success: StatusColor;
    warning: StatusColor;
    info: StatusColor;
  };

  spacing: {
    0: string;
    0.5: string;
    1: string;
    2: string;
    3: string;
    4: string;
    5: string;
    6: string;
    8: string;
    10: string;
    12: string;
    16: string;
  };

  radius: {
    none: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    pill: string;
  };

  /** Border widths — themes vary these to go from hairline to bold/framed. */
  borders: {
    thin: string;
    thick: string;
  };

  shadows: {
    none: string;
    sm: string;
    md: string;
    lg: string;
    /** Ring applied on keyboard focus (`box-shadow`). */
    focusRing: string;
  };

  fonts: {
    sans: string;
  };

  fontSizes: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    "2xl": string;
  };

  fontWeights: {
    normal: string;
    medium: string;
    semibold: string;
    bold: string;
  };

  lineHeights: {
    tight: string;
    normal: string;
    relaxed: string;
  };

  zIndex: {
    dropdown: number;
    modal: number;
    toast: number;
  };

  transitions: {
    fast: string;
    base: string;
  };
}
