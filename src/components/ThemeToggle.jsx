"use client";

import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle({ variant = "navbar", className = "", showLabel = false }) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  const variantClasses = {
    navbar:
      "h-10 w-10 rounded-full border border-white/15 bg-black/25 hover:bg-black/45 text-amber-200 dark:text-amber-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]",
    "navbar-compact":
      "h-9 w-9 rounded-full border border-white/15 bg-black/25 hover:bg-black/45 text-amber-200 dark:text-amber-300",
    sidebar: showLabel
      ? "w-full justify-start gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-white hover:bg-white/10"
      : "h-9 w-9 rounded-xl border border-white/15 bg-white/10 hover:bg-white/20 text-amber-200",
    surface:
      "h-10 w-10 rounded-full border border-slate-200 bg-white/90 hover:bg-slate-100 text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900/90 dark:hover:bg-slate-800 dark:text-amber-300",
  };

  const selectedStyle = variantClasses[variant] || variantClasses.navbar;

  if (variant === "sidebar" && showLabel) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={label}
        title={label}
        className={`flex items-center transition-all duration-200 cursor-pointer active:scale-[0.98] ${selectedStyle} ${className}`}
      >
        <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-amber-200">
          {isDark ? <FiSun size={15} /> : <FiMoon size={15} />}
        </span>
        <span className="text-xs font-medium text-white">
          {isDark ? "Light Mode" : "Dark Mode"}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`relative inline-flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer active:scale-95 ${selectedStyle} ${className}`}
    >
      <span
        className={`transition-transform duration-300 flex items-center justify-center ${
          isDark ? "rotate-0 scale-100" : "-rotate-12 scale-100"
        }`}
      >
        {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
      </span>
    </button>
  );
}
