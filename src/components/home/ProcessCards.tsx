"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ClipboardList, FlaskConical, Handshake, SearchCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Four steps in a row, each a shade further along the brand palette.
const STEPS = [
  { icon: ClipboardList, title: "Share your brief", body: "Tell us about your product, format, volumes and the certifications you need.", card: "bg-white text-ink", sub: "text-ink-soft", chip: "bg-crimson-wash text-crimson", num: "[--num:var(--color-crimson)]" },
  { icon: SearchCheck, title: "Evaluation and review", body: "We assess the structure, quality, compliance and fit with your filling line.", card: "bg-white text-ink", sub: "text-ink-soft", chip: "bg-crimson-wash text-crimson", num: "[--num:var(--color-crimson)]" },
  { icon: FlaskConical, title: "Testing and approval", body: "Samples and documents go through trials and final review before approval.", card: "bg-crimson text-white", sub: "text-white/90", chip: "bg-white/15 text-white", num: "[--num:#fff]" },
  { icon: Handshake, title: "Partnership agreement", body: "You receive onboarding confirmation and production begins.", card: "bg-wine text-white", sub: "text-white/85", chip: "bg-white/10 text-blush", num: "[--num:var(--color-blush)]" },
];

export function ProcessCards() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-step]", {
          y: 30,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-deck]", start: "top 80%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="process-title" className="pt-[var(--frame)]">
      <div className="panel bg-crimson-wash pb-[var(--section-y)] pt-[var(--section-y)]">
        {/* Soft contours in the hero's language */}
        <svg aria-hidden viewBox="0 0 1200 800" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 520 C 180 430, 330 610, 560 520 S 960 330, 1200 420 V800 H0 Z" fill="#ffe1db" />
          <path d="M760 0 C 820 90, 980 120, 1060 60 S 1180 10, 1200 0 Z" fill="#ffe1db" />
        </svg>

        <div className="shell relative grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="process-title" className="display text-d1 text-wine">
              How we work <span className="text-crimson">together</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-4">
            <p className="text-[1.08rem] leading-relaxed text-ink-soft">
              We welcome partners who share our commitment to quality and innovation, across food, pharma and personal care.
            </p>
            <ButtonLink href="/packaging-partnership/" className="mt-6">
              Begin your partnership
            </ButtonLink>
          </div>
        </div>

        <div data-deck className="shell relative mt-14 lg:mt-20">

          <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {STEPS.map(({ icon: Icon, title, body, card, sub, chip, num }, i) => (
              <li key={title} data-step>
                <div
                  className={`group flex h-full min-h-[17rem] flex-col rounded-[var(--radius-2xl)] p-6 transition-transform duration-300 ease-out hover:-translate-y-1 sm:p-7 ${card}`}
                >
                  <span className="flex items-start justify-between">
                    <span className={`grid size-14 place-items-center rounded-full ${chip}`}>
                      <Icon aria-hidden className="size-6" strokeWidth={1.8} />
                    </span>
                    <span aria-hidden className={`display tabular text-[1.05rem] text-[color:var(--num)] ${num}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <h3 className="display mt-auto pt-10 text-d4">
                    <span className="sr-only">Step {i + 1}: </span>
                    {title}
                  </h3>
                  <p className={`mt-3 text-[1rem] leading-relaxed ${sub}`}>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
