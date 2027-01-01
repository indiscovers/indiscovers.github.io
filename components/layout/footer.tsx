import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/config/site";
import type { Messages } from "@/content/messages";

export function Footer({ text }: { text: Messages }) {
  return (
    <footer className="border-t border-border bg-foreground/[0.025]">
      <div className="wrap-page flex items-center justify-between gap-2 py-6 tablet:py-9">
        <div className="flex flex-col gap-1 tablet:flex-row tablet:items-center tablet:gap-4">
          <div className="flex items-center gap-1 text-lg font-extrabold tracking-[-0.055em] tablet:text-2xl">
            <Image
              src={site.logo}
              alt=""
              width={30}
              height={30}
              className="size-6 tablet:size-[30px]"
            />
            {site.wordmark}
          </div>
          <small className="text-xs text-accent max-tablet:pl-7 tablet:text-sm">
            © {new Date().getFullYear()}
          </small>
        </div>
        <div className="flex items-center gap-2 tablet:gap-5">
          <SocialLinks compact />
          <span aria-hidden="true" className="h-5 w-px bg-border" />
          <a
            href="#home"
            aria-label={text.top}
            className="text-link group gap-3 text-sm font-semibold"
          >
            <span className="hidden tablet:inline">{text.top}</span>
            <span className="grid size-11 place-items-center rounded-full border border-border transition-colors group-hover:bg-foreground group-hover:text-background">
              <ArrowUp
                size={18}
                className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5"
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
