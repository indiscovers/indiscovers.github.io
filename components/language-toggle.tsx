import type { Language } from "@/content/messages";
import { changeLanguage } from "@/lib/language";

export function LanguageToggle({ language }: { language: Language }) {
  return (
    <form action={changeLanguage.bind(null, language === "id" ? "en" : "id")}>
      <button
        type="submit"
        role="switch"
        aria-label={language === "id" ? "Bahasa Inggris" : "English language"}
        aria-checked={language === "en"}
        className="group flex h-11 items-center rounded-full"
      >
        <span className="relative grid grid-cols-2 items-center rounded-full bg-foreground/5 p-1 text-xs font-bold text-accent ring-1 ring-inset ring-border group-hover:ring-accent">
          <span className="absolute left-1 size-8 rounded-full bg-foreground shadow-sm group-aria-checked:translate-x-full motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out" />
          <span className="relative grid size-8 place-items-center text-background group-aria-checked:text-accent">
            ID
          </span>
          <span className="relative grid size-8 place-items-center group-aria-checked:text-background">
            EN
          </span>
        </span>
      </button>
    </form>
  );
}
