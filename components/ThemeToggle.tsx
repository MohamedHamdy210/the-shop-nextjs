"use client";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // FIX: prevent flashing wrong icon
    return <div className="w-8 h-8" />;
  }

  const isLight = (resolvedTheme || theme) === "light";

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(isLight ? "dark" : "light")}
      className="p-2 rounded-md text-slate-900 dark:text-slate-100
  hover:bg-slate-200 dark:hover:bg-slate-700 transition"
    >
      {isLight ? <Moon /> : <Sun />}
    </button>
  );
}
