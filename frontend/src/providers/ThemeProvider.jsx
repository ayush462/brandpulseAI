import { useEffect } from "react";
import { useThemeStore } from "@/store/theme.store.js";

export default function ThemeProvider({ children }) {
  const mode = useThemeStore((state) => state.mode);
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", mode === "dark");

    root.setAttribute("data-theme", theme);

    root.style.colorScheme = mode;
  }, [mode, theme]);

  return children;
}