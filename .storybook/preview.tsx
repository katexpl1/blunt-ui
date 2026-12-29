import type { Preview, Decorator } from "@storybook/react-vite";
import React from "react";
import {
  GlobalStyles,
  ThemeProvider,
  defaultTheme,
  neoBrutalTheme,
} from "../src/themes";
import type { Theme } from "../src/themes";

const themes: Record<string, Theme> = {
  default: defaultTheme,
  "neo-brutal": neoBrutalTheme,
};

const withTheme: Decorator = (Story, context) => {
  const theme = themes[context.globals.theme as string] ?? defaultTheme;

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Story />
    </ThemeProvider>
  );
};

const preview: Preview = {
  decorators: [withTheme],
  globalTypes: {
    theme: {
      description: "Active blunt-ui theme",
      defaultValue: "default",
      toolbar: {
        title: "Theme",
        icon: "paintbrush",
        items: [
          { value: "default", title: "Default" },
          { value: "neo-brutal", title: "Neo-brutal" },
        ],
        dynamicTitle: true,
      },
    },
  },
  options: {
    storySort: {
      order: ["*"],
      method: "alphabetical",
    },
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      // Keep the controls panel to props a user can realistically tweak.
      // Everything else is noise or dangerous as an auto-generated control:
      //  - React nodes / element types / refs (editing injects `{}` and crashes,
      //    e.g. `as` on a styled button)
      //  - a11y plumbing (aria-*), identity (id/name/rowKey) and callbacks (on*)
      exclude:
        /^(as|ref|id|name|rowKey|leftElement|rightElement|footer|headerActions|formatDate|validate|render|children|aria-|on[A-Z])/,
    },
    a11y: {
      test: "error",
    },
  },
};

export default preview;
