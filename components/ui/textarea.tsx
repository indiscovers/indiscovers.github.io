import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "block min-h-36 w-full resize-y rounded-[5px] border border-foreground/80 bg-white/20 px-4 py-3 text-base font-medium shadow-inner placeholder:text-foreground/55 dark:bg-white/5",
        className,
      )}
      {...props}
    />
  );
}
