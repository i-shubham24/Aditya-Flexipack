"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/company/common/CountUp";
import { useHeroIntro } from "@/components/heroes/useHeroIntro";
import { facts } from "@/content/site";
import type { Tone } from "@/components/system/tones";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The three things the old Sustainability page leads with, as figures.
const STATS = [
  { value: facts.solar.value, unit: "MW", label: "Solar power on site" },
  { value: facts.rainwater.value, unit: "systems", label: "Rainwater harvesting" },
  { value: "3", unit: "stages", label: "Pyrolysis, turning waste into energy" },
];

/**
 * Sustainability opener: a bright blush field with the campus photo set large beside the headline, and the plant's
 * three headline figures on a white strip along the foot, counting up once the loader hands over.
 */
export function SustainHero(props?: { title?: string; intro?: ReactNode; tone?: Tone; photo?: { src: string; alt: string }; action?: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  void props;

  useHeroIntro(root, (tl) => {
    tl.fromTo("[data-hero-photo]", { clipPath: "inset(10% 0% 10% 0% round 1.5rem)", autoAlpha: 0 }, { clipPath: "inset(0% 0% 0% 0% round 1.5rem)", autoAlpha: 1, duration: 1.2, ease: "power3.out", clearProps: "clipPath" }, 0.1);
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        // The photo drifts a little slower than the page, inside its frame
        gsap.to("[data-hero-parallax]", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-hero="light" aria-labelledby="page-title" className="hero-h">
      <div className="relative flex h-full flex-col overflow-clip rounded-b-[var(--radius-2xl)] bg-crimson-wash text-ink">
        <svg aria-hidden viewBox="0 0 1200 800" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 620 C 220 520, 420 700, 660 600 S 1040 470, 1200 540 V800 H0 Z" fill="#ffe1db" />
        </svg>

        <div className="shell page-grid relative flex-1 items-center gap-y-10 pb-8 pt-[calc(var(--header-h)+2rem)] lg:pb-10">
          <div className="col-span-full lg:col-span-6">
            <h1 id="page-title" data-hero-title className="display text-d1 text-wine">
              Engineering a <span className="text-crimson">sustainable future</span>
            </h1>
            <p data-hero-fade className="mt-6 max-w-[32rem] text-lead text-ink-soft">
              1.35 MW of on-site solar power, closed-loop recycling and recyclable mono-material packaging, on one 18-acre campus
              near Kanpur.
            </p>
            <div data-hero-fade className="mt-8">
              <ButtonLink href="/packaging-partnership/">Talk to us</ButtonLink>
            </div>
          </div>

          <div className="col-span-full lg:col-span-6">
            <div data-hero-photo className="relative aspect-[4/3] overflow-clip rounded-[var(--radius-2xl)] bg-wine lg:aspect-[5/4]">
              <div data-hero-parallax className="absolute inset-x-0 -top-[6%] h-[112%]">
                <Image
                  src="/media/old/about-us/plant-exterior-wide.webp"
                  alt="The Aditya Flexipack campus at Rania, near Kanpur"
                  fill
                  priority
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* The plant's headline figures on a white strip along the foot */}
        <div className="shell relative pb-[var(--frame)] lg:pb-8">
          <dl data-hero-fade className="grid gap-3 sm:grid-cols-3">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-[var(--radius-xl)] bg-white px-6 py-5 sm:py-6">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="display tabular block text-[clamp(2rem,3.2vw,3rem)] leading-none text-crimson">
                    <CountUp value={s.value} />
                    <span className="ml-1.5 text-[0.45em] text-wine">{s.unit}</span>
                  </span>
                  <span className="mt-2 block text-small font-medium text-ink-soft">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
