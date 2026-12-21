"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/company/common/CountUp";
import { useHeroIntro } from "@/components/heroes/useHeroIntro";
import { certificates } from "@/content/awards";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STATS = [
  { value: "2", label: "Presidents of India honoured us" },
  { value: String(certificates.length), label: "certifications held" },
  { value: "3", label: "FMCG clients' awards: Parle, ITC, Britannia" },
];

/**
 * Awards and certifications opener: the five certification seals stamp down one after another on the crimson
 * field, and the honours count up along the foot, sized to mirror the products page hero height.
 */
export function AwardsHero({ tone }: { tone?: string } = {}) {
  const root = useRef<HTMLElement>(null);
  void tone;

  useHeroIntro(root, (tl) => {
    tl.from(
      "[data-hero-photo]",
      { scale: 1.7, rotate: -12, autoAlpha: 0, duration: 0.55, ease: "back.out(2.2)", stagger: 0.14 },
      0.2,
    );
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to("[data-seals]", {
          yPercent: -10,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-hero="dark" aria-labelledby="page-title" className="hero-h">
      <div className="relative flex h-full flex-col justify-between overflow-clip rounded-b-[var(--radius-2xl)] bg-crimson text-white">

        <div className="shell page-grid relative z-10 flex-1 content-center items-center gap-y-6 pb-4 pt-[calc(var(--header-h)+1rem)]">
          <div className="span-lead">
            <h1 id="page-title" data-hero-title className="display text-[clamp(2.8rem,6vw,5.6rem)] leading-[0.9]">
              Recognised by Presidents.
            </h1>
            <p data-hero-fade className="mt-4 max-w-[28rem] text-[clamp(1.05rem,1.3vw,1.2rem)] leading-relaxed text-white/90">
              Twice Entrepreneur of the Year, and certified for safe, quality packaging.
            </p>
            <div data-hero-fade className="mt-6">
              <ButtonLink href="/about-us/" tone="white">
                Our story
              </ButtonLink>
            </div>
          </div>

          <div className="span-side flex justify-center lg:justify-end lg:pr-4 xl:pr-8">
            <ul data-seals aria-label="Our certifications" className="grid w-full max-w-[26rem] grid-cols-3 gap-2.5 sm:gap-3">
              {certificates.map((c) => (
                <li key={c.name} data-hero-photo className="relative aspect-square rounded-[var(--radius-md)] bg-white">
                  <Image src={c.mark} alt={c.name} fill priority sizes="8rem" className="object-contain p-[18%]" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom statistics strip: matching height and two-line stacked layout as used in Products hero */}
        <div className="relative bg-crimson-deep shrink-0">
          <dl className="shell grid grid-cols-3 gap-4 py-4 lg:grid-cols-12 lg:gap-6">
            {STATS.map((s) => (
              <div key={s.label} className="lg:col-span-4">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="display tabular block text-[clamp(1.6rem,2.2vw,2.2rem)] leading-tight">
                    <CountUp value={s.value} />
                  </span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-white/85 sm:text-small">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
