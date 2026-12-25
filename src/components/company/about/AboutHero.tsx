"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { CountUp } from "@/components/company/common/CountUp";
import { useHeroIntro } from "@/components/heroes/useHeroIntro";
import { facts } from "@/content/site";

// The four published figures that sum up the company.
const FIGURES = [
  { value: facts.years.value, label: "years in flexible packaging" },
  { value: facts.team.value, label: "skilled people" },
  { value: facts.capacity.value, label: "MT of laminates a month" },
  { value: facts.acres.value, label: "acre campus near Kanpur" },
];

/**
 * About opener on the bright wash: the headline beside one large photograph of the plant, with the four figures
 * set as a straight row of white tiles that count up as the hero settles.
 */
export function AboutHero({ actions }: { actions?: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useHeroIntro(root, (tl) => {
    tl.from("[data-hero-photo]", { y: 28, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.07 }, 0.2);
  });

  return (
    <section ref={root} data-hero="light" aria-labelledby="page-title" className="hero-h">
      <div className="relative flex h-full flex-col overflow-clip rounded-b-[var(--radius-2xl)] bg-crimson-wash text-wine">
        <svg aria-hidden viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <path d="M760 800 C 720 680, 680 600, 760 500 S 960 420, 1010 300 S 1150 160, 1200 190 V800 Z" fill="#ffe4de" />
        </svg>

        <div className="shell page-grid relative flex-1 content-center items-center gap-y-10 pb-[clamp(2rem,6svh,4rem)] pt-[calc(var(--header-h)+2rem)]">
          <div className="col-span-full lg:col-[1/7]">
            <h1 id="page-title" data-hero-title className="display text-[clamp(2.8rem,5.6vw,5.75rem)] leading-[0.92]">
              <span className="text-crimson">25 years</span> of packaging India&apos;s food brands
            </h1>
            <p data-hero-fade className="mt-6 max-w-[30rem] text-lead text-ink-soft">
              A family business near Kanpur that grew from one unit into a backward-integrated, 18-acre plant.
            </p>
            {actions && (
              <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                {actions}
              </div>
            )}
          </div>

          <div className="col-span-full lg:col-[7/13]">
            <div data-hero-photo className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-2xl)]">
              <Image
                src="/media/old/about-us/plant-exterior-wide.webp"
                alt="The Aditya Flexipack plant across its lawn under a hazy sun"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="object-cover"
              />
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {FIGURES.map((f) => (
                <div key={f.label} data-hero-photo className="flex flex-col-reverse rounded-[var(--radius-xl)] bg-white p-4">
                  <dt className="mt-1 text-[0.85rem] leading-snug text-ink-soft">{f.label}</dt>
                  <dd className="display tabular text-[clamp(1.6rem,2.4vw,2.3rem)] leading-none text-crimson">
                    <CountUp value={f.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
