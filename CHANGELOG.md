# Changelog

All notable changes to blunt-ui are documented here. This project follows
[Semantic Versioning](https://semver.org/).

## 2.0.0 — 2026-12-28

A ground-up move from an opinionated neo-brutalist look to a neutral,
token-driven, accessible base. The component API (props) is unchanged; the
**theme/token API is not** — hence the major bump.

### Breaking

- **Semantic, two-tier design tokens.** The `Theme` is now intent-based. These
  are gone: `colors.primary.*`, `colors.neutral[0–900]`, `colors.error/success/
warning/info[50|500]`, and the `brutalism` structural flag.

  | Old                       | New                                     |
  | ------------------------- | --------------------------------------- |
  | `colors.primary[500]`     | `colors.accent`                         |
  | `colors.primary[700]`     | `colors.accentHover` / `accentActive`   |
  | `colors.primary[50]`      | `colors.accentSubtle`                   |
  | `colors.primary.contrast` | `colors.textOnAccent`                   |
  | `colors.neutral[900]`     | `colors.text`                           |
  | `colors.neutral[600/500]` | `colors.textMuted`                      |
  | `colors.neutral[400]`     | `colors.textSubtle`                     |
  | `colors.neutral[0]`       | `colors.surface` / `textOnAccent`       |
  | `colors.neutral[100/200]` | `colors.surfaceSunken` / `surfaceHover` |
  | `colors.neutral[200/300]` | `colors.border` / `borderStrong`        |
  | `colors.error[500/50]`    | `colors.danger.solid` / `.subtle`       |

- **Default theme changed.** `<ThemeProvider>` now defaults to a clean neutral
  theme (previously neo-brutal). `neoBrutalTheme` is still exported as an
  opt-in theme; it is now expressed purely through token values (no
  per-component branching).
- **New exports:** `defaultTheme`, `tokens`, type `StatusColor`.

### Added

- `danger` variant for `Button`.
- Full keyboard navigation in the `DatePicker` calendar grid (arrow keys,
  Home/End, PageUp/PageDown, Enter/Space), per the WAI-ARIA APG.
- Two-tier tokens: primitives in `themes/tokens.ts`, semantic `Theme` in
  `themes/types.ts`.
- Storybook theme-switcher toolbar (default / neo-brutal).
- Automated accessibility tests with `jest-axe`.

### Changed

- Text inputs (`Input`, `Textarea`, `Select`, `DatePicker`) restyled to a filled
  soft-grey surface with an accent focus ring instead of a dark border.
- `Switch` restyled: filled track, white thumb with a soft shadow (no border).
- `borderStrong` meets WCAG 1.4.11 non-text contrast (≥3:1) for form controls.
- Unified `disabled` opacity to `0.5` across interactive components.

### Fixed

- react-hooks correctness: `DatePicker` and `Select` now derive view/reset state
  during render instead of in effects (no cascading renders); `Form` and `Modal`
  update refs in effects rather than during render.
- `DatePicker` combobox trigger was missing an accessible name.
