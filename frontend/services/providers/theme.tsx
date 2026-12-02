import * as React from "react";
import { ThemeProvider, StyledEngineProvider, createTheme } from "@mui/material/styles";
import type { Theme as MuiTheme } from "@mui/material/styles";
import { defaultTheme, darkTheme, buildTheme } from "../theme";
import type { ThemeDefinition } from "../theme";

declare module "@mui/styles/defaultTheme" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface DefaultTheme extends MuiTheme {}
}

type Theme = {
  name: string;
  display: string;
  theme: ThemeDefinition;
};

type ThemeValue = {
  theme: Theme;
  setTheme: (name: string) => void;
};

export const CustomThemeContext = React.createContext<ThemeValue | null>(null);

export const THEMES: Theme[] = [
  {
    name: "default",
    display: "Default theme",
    theme: defaultTheme,
  },
  {
    name: "dark",
    display: "Dark theme",
    theme: darkTheme,
  },
];

const THEME_MAP = THEMES.reduce<Record<string, Theme>>((acc, theme) => {
  acc[theme.name] = theme;
  return acc;
}, {});

export const getStoredThemeName = () => window.localStorage.getItem("theme");

export const setStoredThemeName = (themeName: string) =>
  window.localStorage.setItem("theme", themeName);

export const CustomThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const themeName = getStoredThemeName();
  const [theme, setTheme] = React.useState<Theme>((themeName && THEME_MAP[themeName]) || THEMES[0]);
  const muiTheme = buildTheme(theme.theme);

  const updateTheme = (name: string) => {
    const th = THEMES.find((t) => t.name === name);
    if (!th) {
      throw new Error(`Unknown theme: ${name}`);
    }
    setStoredThemeName(th.name);
    setTheme(th);
  };

  const value = React.useMemo(() => ({ theme, setTheme: updateTheme }), [theme, updateTheme]);
  return (
    <CustomThemeContext.Provider value={value}>
      <StyledEngineProvider injectFirst>
        <ThemeProvider theme={createTheme(muiTheme)}>{children}</ThemeProvider>
      </StyledEngineProvider>
    </CustomThemeContext.Provider>
  );
};

export const useCustomTheme = () => {
  const value = React.useContext(CustomThemeContext);
  if (!value) {
    throw new Error("useCustomTheme must be used within CustomThemeProvider");
  }
  return value;
};
