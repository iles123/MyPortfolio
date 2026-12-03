"use client";

import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage may be unavailable */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark mode"
      className="group relative grid size-10 place-items-center rounded-full border border-line bg-surface/60 text-content backdrop-blur transition hover:border-line-strong hover:bg-elevated"
    >
      <Sun className="hidden size-4 transition-transform duration-500 group-hover:rotate-45 dark:block" />
      <Moon className="size-4 transition-transform duration-500 group-hover:-rotate-12 dark:hidden" />
    </button>
  );
}
