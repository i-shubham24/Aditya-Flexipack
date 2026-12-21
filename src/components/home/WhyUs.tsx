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
      <div className="panel bg-wine py-[var(--section-y)] text-white">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <p className="eyebrow text-blush">Why Aditya Flexipack</p>
              <h2 id="why-title" className="display mt-4 text-d2">
                One campus, every layer.
              </h2>
              <p className="mt-6 max-w-[26rem] text-[1.08rem] leading-relaxed text-white/80">
                Brands choose us because the whole pack, from resin to finished pouch, is engineered and controlled under one roof.
              </p>
            </div>
          </div>

          <ol data-reasons className="lg:col-span-7 lg:col-start-6">
            {REASONS.map((r, i) => (
              <li
                key={r.t}
                data-reason
                className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-white/20 py-7 last:border-b sm:grid-cols-[4rem_1fr_1.2fr] sm:gap-x-6"
              >
                <span className="tabular pt-1 font-display text-[0.95rem] font-bold text-blush">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display text-d4">{r.t}</h3>
                <p className="col-start-2 mt-2 text-[1rem] leading-relaxed text-white/75 sm:col-start-3 sm:mt-0">{r.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
