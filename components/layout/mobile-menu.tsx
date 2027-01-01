"use client";

import { Menu, X } from "lucide-react";
import { Popover } from "radix-ui";
import { useRef } from "react";
import { Button } from "@/components/ui/button";

export function MobileMenu({
  links,
  label,
  navigationLabel,
}: {
  links: Record<string, string>;
  label: string;
  navigationLabel: string;
}) {
  const navigating = useRef(false);

  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={label}
          className="group tablet:hidden"
        >
          <Menu size={23} className="group-data-[state=open]:hidden" />
          <X size={23} className="hidden group-data-[state=open]:block" />
        </Button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={6}
          collisionPadding={12}
          onCloseAutoFocus={(event) => {
            // Let hash navigation keep focus at the destination.
            if (navigating.current) event.preventDefault();
            navigating.current = false;
          }}
          aria-label={label}
          className="z-10 w-48 rounded-xl border border-border bg-background p-1.5 shadow-lg tablet:hidden"
        >
          <nav aria-label={navigationLabel}>
            {Object.entries(links).map(([id, name]) => (
              <Popover.Close key={id} asChild>
                <a
                  href={`#${id}`}
                  onClick={() => {
                    navigating.current = true;
                  }}
                  className="text-link w-full rounded-lg px-3 text-sm font-semibold hover:bg-foreground/5"
                >
                  {name}
                </a>
              </Popover.Close>
            ))}
          </nav>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
