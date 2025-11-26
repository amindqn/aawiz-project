"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "./Button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // We intentionally set mounted after hydration to avoid server/client text mismatches.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";
  const label = resolvedTheme ? (isDark ? "Switch to light" : "Switch to dark") : "Toggle theme";

  const handleToggle = () => setTheme(isDark ? "light" : "dark");

  if (!mounted) {
    return (
      <Button
        type="button"
        variant="outline"
        aria-label="Toggle theme"
        className="h-10 px-3"
        disabled
      >
        <span className="flex items-center gap-2 text-sm">
          Toggle theme
          <span
            aria-hidden
            className="relative inline-flex h-5 w-10 items-center rounded-full bg-slate-200 transition dark:bg-slate-700"
          >
            <span className="absolute left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform" />
          </span>
        </span>
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="outline"
      aria-label="Toggle theme"
      onClick={handleToggle}
      className="h-10 px-3"
    >
      <span className="flex items-center gap-2 text-sm">
        {label}
        <span
          aria-hidden
          className="relative inline-flex h-5 w-10 items-center rounded-full bg-slate-200 transition dark:bg-slate-700"
        >
          <span
            className={`absolute left-0.5 h-4 w-4 rounded-full bg-white shadow transition-all duration-300 ${
              isDark ? "translate-x-5" : ""
            }`}
          />
        </span>
      </span>
    </Button>
  );
}
