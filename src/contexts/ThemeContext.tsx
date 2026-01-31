import { createContext } from "react";
import type { Color } from "../utils/color";

interface Theme {
  isDark: boolean;
  primary: Color;
}

export const defaultTheme = {
  isDark: false,
  primary: "green",
} as Theme;

export const ThemeContext = createContext<Theme>(defaultTheme);
