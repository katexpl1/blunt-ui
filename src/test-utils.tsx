import type { ReactNode } from "react";
import { render } from "@testing-library/react";
import type { RenderOptions, RenderResult } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import { defaultTheme } from "./themes";

export function ThemeWrapper({ children }: { children: ReactNode }) {
  return <ThemeProvider theme={defaultTheme}>{children}</ThemeProvider>;
}

function customRender(ui: ReactNode, options?: RenderOptions): RenderResult {
  return render(ui, { wrapper: ThemeWrapper, ...options });
}

export * from "@testing-library/react";
export { customRender as render };
