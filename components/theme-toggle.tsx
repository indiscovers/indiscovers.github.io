"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle({ label }: { label: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={mounted && dark}
      className="group flex h-11 items-center rounded-full"
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      <span className="relative grid grid-cols-2 place-items-center rounded-full bg-foreground/5 p-1 ring-1 ring-inset ring-border group-hover:ring-accent">
        <span className="absolute left-1 size-8 rounded-full bg-foreground shadow-sm motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out dark:translate-x-full" />
        <Sun
          size={18}
          className="relative m-[7px] text-background dark:text-accent"
        />
        <Moon
          size={18}
          className="relative m-[7px] text-accent dark:text-background"
        />
      </span>
    </button>
  );
}
