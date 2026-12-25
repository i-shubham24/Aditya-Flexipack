"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Each reason brings up the part of the plant that proves it.
const REASONS = [
  { t: "Benchmarked quality", d: "Certified to BRCGS Issue 7 (Grade A) and HACCP, the standards food brands audit their suppliers against.", photo: "/media/plant/proof-press.webp", alt: "Proofing press used to check print quality at the plant" },
  { t: "Rapid turnaround", d: "Film, cylinders, inks and printing sit on one campus, so jobs never wait on an outside supplier.", photo: "/media/plant/press-hall.webp", alt: "Rotogravure press hall at the Aditya Flexipack plant" },
  { t: "Backward integrated", d: "Blown and cast film, metallising, gravure cylinders and inks are all made in-house.", photo: "/media/plant/blown-film-tower.webp", alt: "Blown film tower making film in-house" },
  { t: "Ethical practices", d: "SEDEX / SMETA 4-pillar audited, with recycling and pyrolysis to close the loop on scrap.", photo: "/media/plant/plant-exterior.webp", alt: "The Aditya Flexipack plant building near Kanpur" },
  { t: "25+ years, family owned", d: "Family owned and professionally run for over 25 years, with long relationships across India's leading brands.", photo: "/media/plant/production-shed.webp", alt: "Production shed on the Aditya Flexipack campus" },
];

export function WhyUs() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-why-photo]", {
          clipPath: "inset(6% 6% 6% 6% round 1.5rem)",
          duration: 1,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
        gsap.from("[data-reason]", {
          y: 20,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: "[data-reasons]", start: "top 80%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="why-title" className="py-[var(--section-y)]">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-6">
        {/* The photo that answers the reason in focus */}
        <div className="relative lg:col-span-6">
          <div data-why-photo className="relative aspect-[4/3] overflow-clip rounded-[var(--radius-2xl)] bg-wine sm:aspect-[16/11] lg:aspect-[4/5]">
            {REASONS.map((r, i) => (
              <Image
                key={r.photo}
                src={r.photo}
                alt={i === active ? r.alt : ""}
                aria-hidden={i !== active}
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className={`object-cover transition-[opacity,scale] duration-700 ease-[var(--ease-out-expo)] ${
                  i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                }`}
              />
            ))}
          </div>

          {/* Plain stat card on the photo's corner */}
          <div className="absolute bottom-4 left-4 rounded-[var(--radius-xl)] bg-crimson px-5 py-4 text-white sm:bottom-6 sm:left-6 sm:px-6 sm:py-5">
            <span className="display tabular block text-[clamp(2.2rem,3.6vw,3.2rem)] leading-none">25+</span>
            <span className="mt-1.5 block text-[0.95rem] font-semibold text-white/90">years, family owned</span>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <h2 id="why-title" className="display text-d2 text-wine">
            One campus, <span className="text-crimson">every layer.</span>
          </h2>
          <p className="mt-5 max-w-[30rem] text-[1.08rem] leading-relaxed text-ink-soft">
            When the film, cylinders, inks and print all come from one campus, one team answers for how your pack performs.
          </p>

          <ul data-reasons className="mt-8 grid gap-2">
            {REASONS.map((r, i) => {
              const on = i === active;
              return (
                <li key={r.t} data-reason>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`why-${i}`}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className={`w-full cursor-pointer rounded-[var(--radius-xl)] px-5 py-4 text-left transition-colors duration-300 ${
                      on ? "bg-crimson text-white" : "bg-crimson-wash text-wine hover:bg-blush"
                    }`}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className={`display tabular text-[1rem] ${on ? "text-blush" : "text-crimson"}`}>{String(i + 1).padStart(2, "0")}</span>
                      <span className="display text-d4">{r.t}</span>
                    </span>
                    <span id={`why-${i}`} className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <span className="overflow-hidden">
                        <span className="block pl-[2.6rem] pt-2 text-[1rem] leading-relaxed text-white/90">{r.d}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
