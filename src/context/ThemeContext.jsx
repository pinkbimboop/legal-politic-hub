import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext(null);

const DEFAULTS = {
  theme: "light",
  fontSize: 16,
  fontFamily: "sans",
};

export function ThemeProvider({ children }) {
  const [prefs, setPrefs] = useState(() => {
    try {
      const s = localStorage.getItem("lph_prefs");
      return s ? { ...DEFAULTS, ...JSON.parse(s) } : DEFAULTS;
    } catch { return DEFAULTS; }
  });

  useEffect(() => {
    localStorage.setItem("lph_prefs", JSON.stringify(prefs));

    const root = document.documentElement;
    root.classList.remove("theme-light", "theme-dark", "theme-sepia", "theme-navy", "dark");
    root.classList.add(`theme-${prefs.theme}`);
    if (prefs.theme === "dark" || prefs.theme === "navy") root.classList.add("dark");
    root.style.setProperty("--reading-font-size", `${prefs.fontSize}px`);
    root.style.setProperty(
      "--reading-font-family",
      prefs.fontFamily === "serif" ? "'Georgia', 'Times New Roman', serif" : "'Inter', 'Segoe UI', sans-serif"
    );
  }, [prefs]);

  const updateTheme = (theme) => setPrefs((p) => ({ ...p, theme }));
  const updateFontSize = (fontSize) => setPrefs((p) => ({ ...p, fontSize: Math.min(24, Math.max(12, fontSize)) }));
  const updateFontFamily = (fontFamily) => setPrefs((p) => ({ ...p, fontFamily }));

  return (
    <ThemeContext.Provider value={{ prefs, updateTheme, updateFontSize, updateFontFamily }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};
