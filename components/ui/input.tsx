import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(
        "block w-full min-w-0 rounded-[5px] border border-foreground/80 bg-white/20 px-4 py-3 text-base font-medium shadow-inner placeholder:text-foreground/55 dark:bg-white/5",
        className,
      )}
      {...props}
    />
  );
}
