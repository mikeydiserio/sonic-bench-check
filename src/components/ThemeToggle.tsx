"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const stored = (localStorage.getItem("sonic-theme") as Theme | null) ?? null;
    const systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial: Theme = stored ?? (systemDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", initial);
    setTheme(initial);
  }, []);

  function toggle() {
    const next: Theme = (theme === "dark" ? "light" : "dark") as Theme;
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("sonic-theme", next);
    setTheme(next);
  }

  if (!theme) return null;

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      style={{
        background: "var(--translucent)",
        color: "var(--foreground)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: "8px 10px",
        cursor: "pointer",
      }}
    >
      {theme === "dark" ? "🌙" : "☀️"}
    </button>
  );
}


