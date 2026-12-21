"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const REASONS = [
  { t: "Benchmarked quality", d: "Certified to BRCGS Issue 7 (Grade A) and HACCP, the standards food brands audit their suppliers against." },
  { t: "Rapid turnaround", d: "Film, cylinders, inks and printing sit on one campus, so jobs never wait on an outside supplier." },
  { t: "Backward integrated", d: "Blown and cast film, metallising, gravure cylinders and inks are all made in-house." },
  { t: "Ethical practices", d: "SEDEX / SMETA 4-pillar audited, with recycling and pyrolysis to close the loop on scrap." },
  { t: "25+ years, family owned", d: "Family owned and professionally run for over 25 years, with long relationships across India's leading brands." },
];

export function WhyUs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-reason]", {
          y: 20,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-reasons]", start: "top 80%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="why-title" className="pt-[var(--frame)]">
      <div className="py-[var(--section-y)] text-ink">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <p className="eyebrow text-crimson">Why Aditya Flexipack</p>
              <h2 id="why-title" className="display mt-3 text-d2">
                One campus, every layer.
              </h2>
              <p className="mt-6 max-w-[26rem] text-[1.08rem] leading-relaxed text-ink-soft">
                When the film, cylinders, inks and print all come from one campus, there is one team answerable for how your pack performs.
              </p>
            </div>
          </div>

          <ul data-reasons className="lg:col-span-7 lg:col-start-6">
            {REASONS.map((r) => (
              <li
                key={r.t}
                data-reason
                className="grid gap-2 border-t border-foil-2 py-6 last:border-b sm:grid-cols-[1fr_1.3fr] sm:gap-x-8 sm:py-7"
              >
                                <h3 className="display text-d4">{r.t}</h3>
                <p className="text-[1rem] leading-relaxed text-ink-soft">{r.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
