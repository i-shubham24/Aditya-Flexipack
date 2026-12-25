"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useHeroIntro } from "@/components/heroes/useHeroIntro";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Products opener, in the same family as the six product heroes: the crimson field with soft contours, the title
 * and lead beside one real photograph of printed film, and the range's key figures along the foot.
 */
export function ProductsHero({ lead, actions, spec }: { lead: ReactNode; actions: ReactNode; spec: { value: string; label: string }[] }) {
  const root = useRef<HTMLElement>(null);

  useHeroIntro(root, (tl) => {
    tl.fromTo(
      "[data-hero-photo]",
      { autoAlpha: 1, clipPath: "inset(8% 0% 8% 12% round 1.5rem)" },
      { clipPath: "inset(0% 0% 0% 0% round 1.5rem)", duration: 1.2, ease: "expo.out", clearProps: "clipPath" },
      0.1,
    ).from("[data-spec-cell]", { y: 16, autoAlpha: 0, duration: 0.6, ease: "power3.out", stagger: 0.06 }, 0.6);
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-photo-drift]", { yPercent: 8, ease: "none", scrollTrigger: st });
        gsap.to("[data-products-contour]", { yPercent: (i) => [-6, 8][i] ?? 0, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-hero="dark" aria-labelledby="page-title" className="hero-h">
      <div className="relative flex h-full flex-col overflow-clip rounded-b-[var(--radius-2xl)] bg-crimson text-white">
        <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full">
          <path data-products-contour d="M760 900 C 720 760, 640 640, 760 520 S 1080 380, 1160 220 S 1360 40, 1440 80 V900 Z" fill="#dc1a20" />
          <path data-products-contour d="M0 900 C 120 820, 240 850, 330 770 S 470 660, 600 720 S 720 860, 760 900 Z" fill="#b80b15" />
        </svg>

        <div className="shell page-grid relative z-10 flex-1 content-center items-center gap-y-8 pb-8 pt-[calc(var(--header-h)+1.5rem)]">
          <div className="col-span-full lg:col-[1/7]">
            <h1 id="page-title" data-hero-title className="display text-[clamp(3.5rem,8vw,8rem)] leading-[0.88]">
              Products
            </h1>
            <div data-hero-fade className="mt-6 max-w-[28rem] text-[clamp(1.08rem,1.35vw,1.3rem)] leading-relaxed text-white/90">
              {lead}
            </div>
            <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {actions}
            </div>
          </div>

          <figure className="col-span-full lg:col-[7/13]">
            <div data-hero-photo className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-2xl)] sm:aspect-[16/10] lg:aspect-auto lg:h-[min(56svh,34rem)]">
              <div data-photo-drift className="absolute inset-x-0 -top-[6%] h-[112%]">
                <Image
                  src="/media/old/home/photo-printed-film-rolls-on-shafts.webp"
                  alt="Printed film rolls on shafts at the Aditya Flexipack plant"
                  fill
                  priority
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </figure>
        </div>

        <div className="relative z-10 shrink-0 bg-crimson-deep">
          <dl className="shell page-grid gap-y-5 py-5 lg:py-6">
            {spec.slice(0, 4).map((s) => (
              <div key={s.label} data-spec-cell className="col-span-2 flex flex-col-reverse justify-end sm:col-span-4 lg:col-span-3">
                <dt className="mt-1.5 text-caption leading-snug text-white/85">{s.label}</dt>
                <dd className="display text-[clamp(1.5rem,2.1vw,2.1rem)] leading-none">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
