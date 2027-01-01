"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // brak dostępu do pamięci przeglądarki: wybór działa do odświeżenia
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Przełącz jasny lub ciemny wygląd"
      title="Jasny / ciemny"
      className="flex h-11 w-11 items-center justify-center rounded-full border border-surface-border text-foreground transition-colors hover:text-accent-text"
    >
      <Sun aria-hidden className="h-5 w-5 light:hidden" />
      <Moon aria-hidden className="hidden h-5 w-5 light:block" />
    </button>
  );
}
