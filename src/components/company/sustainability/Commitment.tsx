"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ButtonLink } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PRINCIPLES = [
  "Raw materials from certified sustainable sources",
  "Energy-efficient machinery across all six bays",
  "Closed-loop solvent recovery and water treatment",
];

/**
 * One deep wine panel for the page's second half: why we hold these practices, the three principles behind them,
 * and the closing promise, so the page ends on a single strong field instead of a row of small colour blocks.
 */
export function Commitment() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-commit]", {
          y: 28,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
        gsap.from("[data-principle]", {
          y: 20,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-principles]", start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="commit-title" className="pt-[var(--frame)]">
      <div className="panel bg-wine py-[var(--section-y)] text-white">
        <svg aria-hidden viewBox="0 0 1200 900" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 0 H560 C 500 120, 330 160, 220 260 S 50 360, 0 330 Z" fill="#5e0f1a" />
        </svg>

        <div className="shell page-grid relative items-start gap-y-12">
          <div className="col-span-full lg:col-span-6">
            <h2 id="commit-title" data-commit className="display text-d2">
              Responsible <span className="text-crimson-light">by principle</span>
            </h2>
            <div data-commit className="mt-6 max-w-[32rem] space-y-3 text-lead text-white/85">
              <p>Sustainability is not a trend for us. It is a responsibility.</p>
              <p>
                We conserve resources, save energy and use materials responsibly across every shift. These practices benefit our
                brand partners, their consumers and the environment.
              </p>
            </div>

            <ol data-principles className="mt-10 grid gap-3">
              {PRINCIPLES.map((p, i) => (
                <li key={p} data-principle className="flex items-baseline gap-5 rounded-[var(--radius-xl)] bg-white/[0.07] px-5 py-5 sm:px-6">
                  <span className="display tabular text-[1.1rem] text-crimson-light">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[1.08rem] font-semibold leading-snug">{p}</span>
                </li>
              ))}
            </ol>
          </div>

          <div data-commit className="col-span-full lg:col-span-5 lg:col-start-8">
            <div className="relative aspect-[4/5] overflow-clip rounded-[var(--radius-2xl)]">
              <Image
                src="/media/old/about-us/photo-seedling-in-hand.webp"
                alt="A hand holding a young seedling in soil"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* The closing promise, inside the same field */}
        <div className="shell relative mt-16 flex flex-wrap items-end justify-between gap-8 lg:mt-24">
          <p data-commit className="display text-[clamp(2.4rem,5.4vw,5.5rem)] leading-[0.95]">
            Smart packaging. <span className="text-crimson-light">Cleaner planet.</span>
            <br />
            Sustainable future.
          </p>
          <div data-commit>
            <ButtonLink href="/packaging-partnership/" tone="white">
              Talk to us
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
