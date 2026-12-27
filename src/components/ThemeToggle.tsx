"use client";

import { Moon, Sun } from "./Icons";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      window.localStorage.setItem("syllabus:theme", next);
    } catch {
      // Theme then lasts for this visit only.
    }
  }
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label="Switch between light and dark theme">
      <Sun />
      <Moon />
    </button>
  );
}
