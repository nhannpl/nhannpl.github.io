"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { THEMES, type ThemeId } from "@/core/constants";

type ThemeContextValue = {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  cycleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("cyberpunk");

  useEffect(() => {
    const savedTheme = document.documentElement.dataset.theme as ThemeId | undefined;
    if (savedTheme && THEMES.some((item) => item.id === savedTheme)) {
      const frame = window.requestAnimationFrame(() => setThemeState(savedTheme));
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  const setTheme = useCallback((nextTheme: ThemeId) => {
    document.documentElement.classList.add("theme-changing");
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
    window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: nextTheme }));
    setThemeState(nextTheme);
    window.setTimeout(() => document.documentElement.classList.remove("theme-changing"), 700);
  }, []);

  const cycleTheme = useCallback(() => {
    const currentIndex = THEMES.findIndex((item) => item.id === theme);
    setTheme(THEMES[(currentIndex + 1) % THEMES.length].id);
  }, [setTheme, theme]);

  const value = useMemo(() => ({ theme, setTheme, cycleTheme }), [cycleTheme, setTheme, theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return value;
}
