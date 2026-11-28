"use client";

import { useCallback, useEffect, useState } from "react";
import type { ArchiveTheme } from "@/types/archive";

const THEME_KEY = "franz_kafka_theme_v1";

function readInitialTheme(): ArchiveTheme {
  if (typeof document === "undefined") return "crimson";
  const attr = document.documentElement.getAttribute("data-theme");
  return attr === "parchment" ? "parchment" : "crimson";
}

export function useArchiveTheme() {
  const [theme, setTheme] = useState<ArchiveTheme>("crimson");

  useEffect(() => {
    setTheme(readInitialTheme());
  }, []);

  const applyTheme = useCallback((next: ArchiveTheme) => {
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "crimson" ? "#8B1A19" : "#F5EFE4");
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // penyimpanan tidak tersedia: tema tetap berlaku untuk sesi ini
    }
  }, []);

  const toggleTheme = useCallback(() => {
    applyTheme(theme === "crimson" ? "parchment" : "crimson");
  }, [applyTheme, theme]);

  return { theme, toggleTheme, applyTheme };
}
