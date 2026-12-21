"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TONES, type Tone } from "@/components/system/tones";
import { useHeroIntro } from "@/components/heroes/useHeroIntro";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Product-line opener: calibrated with dynamic wavy graphics matched to each product's palette.
 */
export function RangeHero({
  name,
  note,
  lead,
  tone,
  photo,
  spec,
  actions,
}: {
  name: string;
  note?: string;
  lead?: ReactNode;
  tone: Tone;
  photo: { src: string; alt: string };
  spec?: { label: string; value: string }[];
  actions?: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const t = TONES[tone];

  useHeroIntro(root, (tl) => {
    tl.fromTo(
      "[data-range-photo]",
      { xPercent: 12, autoAlpha: 0 },
      { xPercent: 0, autoAlpha: 1, duration: 1, ease: "power3.out" },
      0.2,
    );
    const [a, b] = ["[data-register=a]", "[data-register=b]"];
    tl.fromTo(a, { x: -6, y: -2, autoAlpha: 0.9 }, { x: 0, y: 0, autoAlpha: 0, duration: 0.45, ease: "back.out(2)" }, 0.3)
      .fromTo(b, { x: 6, y: 3, autoAlpha: 0.9 }, { x: 0, y: 0, autoAlpha: 0, duration: 0.45, ease: "back.out(2)" }, 0.3);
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
      <div className={`relative h-full flex flex-col justify-between overflow-clip rounded-b-[var(--radius-2xl)] ${t.bg} ${t.ink}`}>
        {/* Dynamic wavy contour graphics matched to the product's color palette */}

        <div className="shell page-grid relative z-10 flex-1 items-center gap-y-6 pt-[var(--header-h)] pb-4">
          <div className="span-lead relative z-10 max-w-[44rem]">
            <div className="relative isolate">
              <span aria-hidden data-register="a" className="display invisible absolute inset-0 -z-10 text-[clamp(3.4rem,7.5vw,7.4rem)] text-crimson-light">
                {name}
              </span>
              <span aria-hidden data-register="b" className={`display invisible absolute inset-0 -z-10 text-[clamp(3.4rem,7.5vw,7.4rem)] ${t.dark ? "text-ink" : "text-wine"}`}>
                {name}
              </span>
              <h1 id="page-title" className="display text-[clamp(3.4rem,7.5vw,7.4rem)] leading-[0.88]">
                {name}
              </h1>
            </div>
            {note && (
              <p data-hero-fade className={`hand mt-3 inline-block  text-note ${t.note}`}>
                {note}
              </p>
            )}
            {lead && (
              <div data-hero-fade className={`mt-4 max-w-[34rem] text-[clamp(1.05rem,1.3vw,1.22rem)] leading-relaxed ${t.sub}`}>
                {lead}
              </div>
            )}
            {actions && (
              <div data-hero-fade className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                {actions}
              </div>
            )}
          </div>

          {/* Photo: a full-width band under the title on phones and tablets, columns 9-12 bleeding off the right on desktop */}
          <div
            data-range-photo
            className="relative col-span-full -mx-[var(--gutter)] aspect-[16/10] sm:aspect-[16/8] lg:col-[9/13] lg:mx-0 lg:mr-[calc(-1*(var(--gutter)+max(0px,(100vw-92rem)/2)))] lg:aspect-auto lg:h-[min(48svh,25rem)]"
          >
            <div className="relative h-full w-full overflow-hidden lg:rounded-l-[var(--radius-xl)]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {spec && spec.length > 0 && (
          <div className={`${t.deeper} shrink-0 relative z-10 backdrop-blur-md`}>
            <dl data-spec className="shell page-grid gap-y-3 py-4">
              {spec.slice(0, 4).map((s) => (
                <div key={s.label} className="col-span-2 sm:col-span-4 lg:col-span-3">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="display block text-[clamp(1.6rem,2.2vw,2.2rem)]">{s.value}</span>
                    <span className={`mt-0.5 block text-caption ${t.sub}`}>{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
