import { createContext, useState, useContext, useEffect } from "react";
import type { ReactNode } from "react";
import type { JSX } from "react/jsx-runtime";

interface IThemeProvider {
  children: ReactNode;
}

export type Theme = "light" | "dark";

interface IThemeContext {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const ThemeContext = createContext<IThemeContext>({
  theme: "light",
  setTheme: () => {},
});

export const useTheme = (): IThemeContext => useContext(ThemeContext);

export const ThemeProvider = ({
  children,
}: IThemeProvider): JSX.Element => {
  const [theme, setTheme] = useState<Theme>(() => {
    return localStorage.getItem("theme") as Theme || "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
