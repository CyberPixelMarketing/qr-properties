"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "@/components/icons";
import { cn } from "@/components/ui";

export type HeroSlide = { image: string; title: string; body: string };

const AUTOPLAY_MS = 5500;

/**
 * Landing hero: one large swipeable slider (scroll-snap, works in RTL and LTR).
 * Only the slides move; the call-to-action lives outside it and stays put.
 */
export function HeroSlider({ slides, labels }: { slides: HeroSlide[]; labels: { prev: string; next: string; slide: string } }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const paused = useRef(false);

  const go = useCallback(
    (i: number) => {
      const el = track.current?.children[(i + slides.length) % slides.length] as HTMLElement | undefined;
      el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    },
    [slides.length],
  );

  // Track which slide is in view (covers swipes, arrows and autoplay alike).
  useEffect(() => {
    const root = track.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { root, threshold: 0.6 },
    );
    Array.from(root.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  // Autoplay, paused while the user touches or hovers the slider, and when motion is reduced.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!paused.current && document.visibilityState === "visible") go(active + 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [active, go]);

  const pause = () => (paused.current = true);
  const resume = () => (paused.current = false);

  return (
    <div
      className="relative"
      onPointerEnter={pause}
      onPointerLeave={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
      aria-roledescription="carousel"
    >
      <div
        ref={track}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-[23px] shadow-card [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <section
            key={s.image}
            data-i={i}
            aria-roledescription="slide"
            aria-label={labels.slide.replace("{n}", String(i + 1)).replace("{total}", String(slides.length))}
            className="relative h-[min(68dvh,560px)] min-h-[420px] w-full shrink-0 snap-start snap-always"
          >
            <Image
              src={s.image}
              alt=""
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 space-y-2 p-6 pb-12 text-white sm:p-10 sm:pb-14">
              {i === 0 ? (
                <h1 className="text-[27px] font-bold leading-[38px] sm:text-5xl sm:leading-[1.25]">{s.title}</h1>
              ) : (
                <h2 className="text-[27px] font-bold leading-[38px] sm:text-4xl sm:leading-[1.3]">{s.title}</h2>
              )}
              <p className="max-w-xl text-[15px] leading-[26px] text-white/90 sm:text-lg">{s.body}</p>
            </div>
          </section>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5">
        {slides.map((s, i) => (
          <button
            key={s.image}
            type="button"
            onClick={() => go(i)}
            aria-label={labels.slide.replace("{n}", String(i + 1)).replace("{total}", String(slides.length))}
            aria-current={active === i}
            className={cn("h-2 rounded-full transition-all", active === i ? "w-6 bg-white" : "w-2 bg-white/50")}
          />
        ))}
      </div>

      {/* Arrows (larger screens; phones swipe) */}
      <button
        type="button"
        onClick={() => go(active - 1)}
        aria-label={labels.prev}
        className="absolute start-3 top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-ink shadow-card hover:bg-white sm:grid"
      >
        <ChevronRight className="size-5 ltr:rotate-180" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => go(active + 1)}
        aria-label={labels.next}
        className="absolute end-3 top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-ink shadow-card hover:bg-white sm:grid"
      >
        <ChevronLeft className="size-5 ltr:rotate-180" aria-hidden />
      </button>
    </div>
  );
}
