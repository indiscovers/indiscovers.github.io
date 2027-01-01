"use client";
import { Children, useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Messages } from "@/content/messages";

type CarouselLabels = Pick<
  Messages,
  "latest" | "previous" | "next" | "pause" | "play"
>;

export function PicksCarousel({
  labels: text,
  children,
}: {
  labels: CarouselLabels;
  children: ReactNode;
}) {
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [index, setIndex] = useState(0);
  const [canScroll, setCanScroll] = useState(false);
  const [autoplay] = useState(() =>
    Autoplay({ delay: 5000, playOnInit: false }),
  );
  const [viewport, api] = useEmblaCarousel(
    {
      align: "start",
      loop: true,
      breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
    },
    [autoplay],
  );

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setIndex(api.selectedScrollSnap());
      setCanScroll(api.scrollSnapList().length > 1);
    };
    update();
    api.on("select", update).on("reInit", update);
    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api]);

  useEffect(() => {
    if (!api || !canScroll || paused || hovered) return;
    const start = () => {
      if (api.scrollSnapList().length > 1) autoplay.play();
    };
    start();
    api.on("reInit", start).on("pointerUp", start);
    return () => {
      api.off("reInit", start).off("pointerUp", start);
      autoplay.stop();
    };
  }, [api, autoplay, canScroll, paused, hovered]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-y-3">
        <h2 id="picks-title">{text.latest}</h2>
        {canScroll && (
          <div className="flex items-center">
            <Button
              size="icon"
              variant="ghost"
              aria-label={text.previous}
              onClick={() => {
                api?.scrollPrev();
                autoplay.reset();
              }}
            >
              <ChevronLeft size={20} />
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="rounded-full border-border"
              aria-label={paused ? text.play : text.pause}
              onClick={() => setPaused(!paused)}
            >
              {paused ? (
                <Play size={16} fill="currentColor" />
              ) : (
                <Pause size={16} fill="currentColor" />
              )}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              aria-label={text.next}
              onClick={() => {
                api?.scrollNext();
                autoplay.reset();
              }}
            >
              <ChevronRight size={20} />
            </Button>
          </div>
        )}
      </div>
      <div
        ref={viewport}
        className="mx-auto mt-[18px] w-[80vw] overflow-hidden tablet:mt-[26px] tablet:w-full"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={(event) => {
          if (event.target.matches(":focus-visible")) setPaused(true);
        }}
      >
        <div className="-ml-[18px] flex touch-pan-y touch-pinch-zoom wide:-ml-[26px]">
          {Children.map(children, (card) => (
            <div className="min-w-0 shrink-0 grow-0 basis-full pl-[18px] tablet:basis-1/3 wide:pl-[26px]">
              {card}
            </div>
          ))}
        </div>
      </div>
      {canScroll && (
        <div aria-hidden="true" className="mt-6 flex justify-center gap-1.5">
          {Children.map(children, (_, i) => (
            <span
              className={`h-1 rounded-full motion-safe:transition-all ${index === i ? "w-6 bg-foreground" : "w-2 bg-border"}`}
            />
          ))}
        </div>
      )}
    </>
  );
}
