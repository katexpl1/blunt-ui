import { useEffect, useMemo, useState } from "react";
import { ThemeProvider, GlobalStyles } from "../themes";
import { makeTheme } from "./App.theme";
import { ACCENTS } from "./App.consts";
import { Landing } from "./Landing";

const ACCENT_KEY = "blunt-ui-accent";

function App() {
  const [accentIndex, setAccentIndex] = useState(() => {
    const saved =
      typeof window === "undefined"
        ? null
        : window.localStorage.getItem(ACCENT_KEY);
    const index = saved === null ? 0 : Number(saved);

    return Number.isInteger(index) && index >= 0 && index < ACCENTS.length
      ? index
      : 0;
  });

  const theme = useMemo(() => makeTheme(ACCENTS[accentIndex]), [accentIndex]);

  useEffect(() => {
    window.localStorage.setItem(ACCENT_KEY, String(accentIndex));
  }, [accentIndex]);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Landing accentIndex={accentIndex} setAccentIndex={setAccentIndex} />
    </ThemeProvider>
  );
}

export default App;
