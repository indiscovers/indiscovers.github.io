import { ArrowUpRight } from "lucide-react";
import { profiles } from "@/config/site";

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={compact ? "flex" : "social-links mt-3.5 flex flex-wrap gap-6"}
    >
      {profiles.map(({ name, url, icon }) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className={
            compact
              ? "text-link w-11 justify-center rounded-full transition-colors hover:bg-foreground/10"
              : "text-link"
          }
        >
          <span
            aria-hidden="true"
            className={`bg-current mask-contain mask-no-repeat ${icon}`}
          />
          {!compact && (
            <>
              {name} <ArrowUpRight size={16} />
            </>
          )}
        </a>
      ))}
    </div>
  );
}
