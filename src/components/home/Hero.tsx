"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { afterLoader } from "@/components/layout/Loader";
import { facts } from "@/content/site";

gsap.registerPlugin(useGSAP);

const PROOF = [
  { value: facts.years.value, label: "Years in flexible packaging" },
  { value: facts.capacity.value, unit: "MT", label: "Laminates per month" },
  { value: facts.team.value, label: "Skilled professionals" },
  { value: "BRCGS", unit: "Grade A", label: "HACCP and SEDEX audited" },
];

/**
 * Home hero: a plain statement of what the company makes, a real photograph from the press line,
 * and the figures a buyer checks first. Dark ink ground so the crimson reads as an accent, not a wall.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
        intro
          .fromTo("[data-hero-photo]", { autoAlpha: 0, scale: 1.04 }, { autoAlpha: 1, scale: 1, duration: 1.2 }, 0)
          .fromTo("[data-hero-fade]", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.1);
        const release = afterLoader(() => intro.play());
        return () => release?.();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-hero="dark" aria-labelledby="hero-title" className="relative">
      <div className="relative overflow-clip rounded-b-[var(--radius-2xl)] bg-press text-white">
        <div className="shell grid min-h-[min(100svh,60rem)] grid-rows-[auto_auto_auto] gap-10 lg:grid-rows-[1fr_auto] pb-10 pt-[calc(var(--header-h)+2.5rem)] lg:grid-cols-12 lg:gap-6 lg:pb-12 lg:pt-[calc(var(--header-h)+3rem)]">
          {/* Statement */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-6">
            <p data-hero-fade className="eyebrow text-crimson-light">
              Flexible packaging manufacturer<span className="hidden sm:inline">&nbsp;· Kanpur, India</span>
            </p>
            <h1 id="hero-title" data-hero-fade className="display mt-6 text-[clamp(2.6rem,5.4vw,5.5rem)] leading-[0.95]">
              Flexible packaging for India&apos;s leading <span className="text-crimson-light">FMCG brands.</span>
            </h1>
            <p data-hero-fade className="mt-6 max-w-[34rem] text-[clamp(1rem,1.25vw,1.15rem)] leading-relaxed text-white/75">
              Films, metallising, gravure cylinders, inks, printing, lamination and pouching, all made in-house on one 18-acre
              campus. One supplier, accountable for every layer of your pack.
            </p>
            <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href="/contact-us/" tone="crimson">
                Request a quote
              </ButtonLink>
              <Link
                href="/products/"
                className="group inline-flex min-h-11 items-center gap-2 font-semibold text-white transition-colors hover:text-white/75"
              >
                Explore products
                <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Photograph from the line */}
          <figure data-hero-photo className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] sm:aspect-[16/9] lg:col-span-6 lg:aspect-auto">
            <Image
              src="/media/process/cylinder-print.webp"
              alt="Printed film running over the rollers of a rotogravure line at the Aditya Flexipack plant"
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 92vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-press/70 via-transparent to-transparent" />
            <figcaption className="absolute bottom-0 left-0 p-5 text-[0.875rem] text-white/85">
              Rotogravure printing on our Kanpur campus
            </figcaption>
          </figure>

          {/* Proof strip */}
          <dl data-hero-fade className="grid grid-cols-2 border-t border-white/15 lg:col-span-12 lg:grid-cols-4">
            {PROOF.map((p, i) => (
              <div
                key={p.label}
                className={`py-6 pr-4 ${i % 2 ? "pl-4 sm:pl-6" : ""} ${i > 0 ? "lg:border-l lg:border-white/15 lg:pl-6" : ""} ${
                  i === 1 || i === 3 ? "border-l border-white/15 lg:border-l" : ""
                }`}
              >
                <dt className="sr-only">{p.label}</dt>
                <dd>
                  <span className="display tabular whitespace-nowrap text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none">
                    {p.value}
                    {p.unit && <span className="ml-1.5 whitespace-nowrap text-[0.5em] font-bold text-white/70">{p.unit}</span>}
                  </span>
                  <span aria-hidden className="mt-2 block text-[0.875rem] leading-snug text-white/65">
                    {p.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
