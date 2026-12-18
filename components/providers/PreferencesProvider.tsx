"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { dict, type Dir, type Theme, type Labels } from "@/lib/i18n";

interface PreferencesValue {
  dir: Dir;
  theme: Theme;
  isRTL: boolean;
  t: Labels;
  setDir: (d: Dir) => void;
  setTheme: (t: Theme) => void;
  toggleDir: () => void;
  toggleTheme: () => void;
}

const PreferencesContext = createContext<PreferencesValue | null>(null);

const THEME_KEY = "pref-theme";

export function PreferencesProvider({
  children,
  defaultDir = "rtl",
  defaultTheme = "light",
}: {
  children: ReactNode;
  defaultDir?: Dir;
  defaultTheme?: Theme;
}) {
  const pathname = usePathname();
  const dir = defaultDir;
  const [theme, setThemeState] = useState<Theme>(defaultTheme);

  // Hydrate from localStorage after mount (the inline script in <head> already
  // applied the attributes pre-paint to avoid a flash — see layout.tsx).
  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY) as Theme | null;
    const frame = requestAnimationFrame(() => {
      if (savedTheme === "light" || savedTheme === "dark") setThemeState(savedTheme);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  // Reflect theme onto <html> (Tailwind `class` strategy) + persist.
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("dark", theme === "dark");
    html.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const setDir = useCallback((next: Dir) => {
    if (next === dir) return;
    const path = pathname.replace(/^\/en(?=\/|$)/, "");
    const target = next === "rtl" ? path || "/" : "/en" + (path === "/" ? "" : path);
    window.location.assign(target + window.location.search + window.location.hash);
  }, [dir, pathname]);
  const setTheme = useCallback((t: Theme) => setThemeState(t), []);
  const toggleDir = useCallback(
    () => setDir(dir === "rtl" ? "ltr" : "rtl"),
    [dir, setDir]
  );
  const toggleTheme = useCallback(
    () => setThemeState((p) => (p === "light" ? "dark" : "light")),
    []
  );

  const value: PreferencesValue = {
    dir,
    theme,
    isRTL: dir === "rtl",
    t: dict[dir],
    setDir,
    setTheme,
    toggleDir,
    toggleTheme,
  };

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx)
    throw new Error("usePreferences must be used within <PreferencesProvider>");
  return ctx;
}
