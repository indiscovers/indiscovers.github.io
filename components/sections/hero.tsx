import { ArrowDown, ArrowUpRight, Heart } from "lucide-react";
import { Panorama } from "@/components/panorama";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import type { Messages } from "@/content/messages";

export function Hero({ text }: { text: Messages }) {
  return (
    <section className="hero relative isolate border-b-[5px] border-[#10202e] text-center">
      <Panorama />
      <div className="flex items-center justify-center gap-3.5 text-[10px] font-[650] tracking-[2px] uppercase tablet:text-xs">
        <span aria-hidden="true" className="inline-flex gap-1 text-accent">
          {[0, 1, 2].map((index) => (
            <Heart key={index} size={14} fill="currentColor" />
          ))}
        </span>
        Game content creator
      </div>
      <h1 className="my-3.5 leading-[1.04] font-[690] tracking-[-.066em] tablet:mt-[17px] tablet:mb-[18px]">
        {text.headline}{" "}
        <span className="block tablet:inline">{text.ending}</span>
      </h1>
      <p className="mx-auto w-[96%] max-w-[360px] text-[clamp(15px,1.4vw,19px)] font-[450] text-balance tablet:w-[76%] tablet:max-w-[450px] wide:max-w-[560px]">
        {text.intro}
      </p>
      <div className="hero-actions mt-6 flex flex-wrap justify-center gap-3 tablet:gap-4">
        <Button
          asChild
          size="lg"
          className="group bg-navy text-cream hover:bg-[#33556e] dark:bg-cream dark:text-navy dark:hover:bg-white"
        >
          <a href="#konten">
            {text.action}
            <ArrowDown
              size={19}
              className="motion-safe:group-hover:translate-y-0.5"
            />
          </a>
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="group bg-background hover:bg-background dark:border-border"
        >
          <a href={site.mediaKit} target="_blank" rel="noopener">
            Media Kit
            <ArrowUpRight
              size={19}
              className="motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </a>
        </Button>
      </div>
    </section>
  );
}
