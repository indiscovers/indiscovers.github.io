"use client";

import { Menu, X } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function MobileMenu({
  links,
  label,
}: {
  links: Record<string, string>;
  label: string;
}) {
  const navigating = useRef(false);

  return (
    // Non-modal, so the scroll lock cannot interfere with hash navigation.
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={label}
          className="group tablet:hidden"
        >
          <span className="grid *:col-start-1 *:row-start-1 motion-safe:*:transition motion-safe:*:duration-200">
            <Menu
              size={23}
              className="group-data-[state=open]:rotate-90 group-data-[state=open]:opacity-0"
            />
            <X
              size={23}
              className="-rotate-90 opacity-0 group-data-[state=open]:rotate-0 group-data-[state=open]:opacity-100"
            />
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        collisionPadding={12}
        onCloseAutoFocus={(event) => {
          // Let hash navigation keep focus at the destination.
          if (navigating.current) event.preventDefault();
          navigating.current = false;
        }}
        className="w-48 tablet:hidden"
      >
        {Object.entries(links).map(([id, name]) => (
          <DropdownMenuItem
            key={id}
            asChild
            onSelect={() => {
              navigating.current = true;
            }}
          >
            <a href={`#${id}`}>{name}</a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
