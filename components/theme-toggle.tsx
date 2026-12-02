"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "dark" | "light";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current = (document.documentElement.dataset.theme as Theme) || "dark";
    setTheme(current);
    setMounted(true);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="group relative grid size-10 place-items-center rounded-full border border-line bg-surface/60 text-content backdrop-blur transition hover:border-line-strong hover:bg-elevated"
    >
      <span className="relative size-4">
        {mounted ? (
          theme === "dark" ? (
            <Sun className="size-4 transition-transform duration-500 group-hover:rotate-45" />
          ) : (
            <Moon className="size-4 transition-transform duration-500 group-hover:-rotate-12" />
          )
        ) : (
          <span className="block size-4" />
        )}
      </span>
    </button>
  );
}
