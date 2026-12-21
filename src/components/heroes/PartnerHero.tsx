"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TONES, type Tone } from "@/components/system/tones";
import { useHeroIntro } from "@/components/heroes/useHeroIntro";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Short opener for desk pages: full screen on desktop like the Home hero, shorter on phones and tablets (.hero-h).
 */
export function PartnerHero({
  title,
  intro,
  tone,
  teaser,
  actions,
}: {
  title: string;
  intro?: ReactNode;
  tone: Tone;
  teaser?: ReactNode;
  actions?: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const t = TONES[tone];

  useHeroIntro(root, (tl) => {
    tl.from("[data-hero-teaser]", { y: 36, autoAlpha: 0, duration: 0.8, ease: "back.out(1.6)" }, 0.55);
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-hero={t.dark ? "dark" : "light"} aria-labelledby="page-title" className="hero-h">
      <div className={`relative flex h-full min-h-[inherit] flex-col overflow-clip rounded-b-[var(--radius-2xl)] ${t.bg} ${t.ink}`}>
        {/* Dynamic wavy contour graphics matched to the palette */}

        <div className="shell page-grid relative z-10 flex-1 content-center items-center gap-y-8 pb-[clamp(2.5rem,6svh,5rem)] pt-[calc(var(--header-h)+2rem)] lg:pt-[calc(var(--header-h)+1.5rem)]">
          <div className="span-lead max-w-[46rem] lg:max-w-[48rem]">
            <h1 id="page-title" data-hero-title className="display text-[clamp(2.9rem,5.6vw,5.6rem)] leading-[0.92]">
              {title}
            </h1>
            {intro && (
              <div data-hero-fade className={`mt-5 max-w-[34rem] text-[clamp(1.1rem,1.35vw,1.25rem)] leading-relaxed ${t.sub}`}>
                {intro}
              </div>
            )}
            {actions && (
              <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                {actions}
              </div>
            )}
          </div>
          {teaser && (
            <div data-hero-teaser className="col-span-full mt-8 lg:mt-0 lg:col-[8/12] xl:col-[8/12] lg:-translate-x-2 xl:-translate-x-4">
              {teaser}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
