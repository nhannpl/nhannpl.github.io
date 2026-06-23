"use client";

import { THEMES } from "@/core/constants";
import { useTheme } from "@/components/theme-provider";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-switcher" aria-label="Choose visual theme">
      <span className="theme-switcher__label">Interface</span>
      <div className="theme-switcher__options">
        {THEMES.map((item) => (
          <button
            className="theme-switcher__button"
            data-active={theme === item.id}
            key={item.id}
            onClick={() => setTheme(item.id)}
            title={`${item.label}: ${item.description}`}
            type="button"
          >
            <span className="theme-switcher__dot" style={{ "--theme-dot": item.accent } as React.CSSProperties} />
            <span>{item.shortLabel}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
