import Image from "next/image";
import { LanguageToggle } from "@/components/language-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { site } from "@/config/site";
import { messages, type Language } from "@/content/messages";

export function Header({ language }: { language: Language }) {
  const text = messages[language];
  return (
    <header className="sticky top-0 z-10 h-(--header-height) border-b border-foreground/10 bg-background/95 backdrop-blur-md">
      <div className="wrap-page flex h-full items-center justify-between text-sm font-semibold">
        <a
          href="#home"
          aria-label={site.name}
          className="text-link min-w-11 gap-[3px] text-[17px] font-extrabold tracking-[-1.5px] min-[396px]:text-xl min-[430px]:gap-1.5 min-[430px]:text-[23px] wide:text-[26px]"
        >
          <Image
            src={site.logo}
            width={33}
            height={33}
            alt=""
            className="min-[372px]:max-[430px]:size-[26px]"
          />
          <span className="max-[372px]:hidden">{site.wordmark}</span>
        </a>
        <nav
          aria-label={text.navigation}
          className="ml-auto mr-7 hidden gap-[clamp(16px,2vw,28px)] font-bold tablet:flex"
        >
          {Object.entries(text.links).map(([id, label]) => (
            <a key={id} className="text-link" href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <LanguageToggle language={language} />
          <ThemeToggle label={text.dark} />
          <MobileMenu
            links={text.links}
            label={text.menu}
            navigationLabel={text.navigation}
          />
        </div>
      </div>
    </header>
  );
}
