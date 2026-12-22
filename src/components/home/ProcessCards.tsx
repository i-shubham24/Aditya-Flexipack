"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ClipboardList, FlaskConical, Handshake, SearchCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEPS = [
  { icon: ClipboardList, title: "Share your brief", body: "Tell us about your product, format, volumes and the certifications you need." },
  { icon: SearchCheck, title: "Evaluation and review", body: "We assess the structure, quality, compliance and fit with your filling line." },
  { icon: FlaskConical, title: "Testing and approval", body: "Samples and documents go through trials and final review before approval." },
  { icon: Handshake, title: "Partnership agreement", body: "You receive onboarding confirmation and production begins." },
];

export function ProcessCards() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-step]", {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: { trigger: "[data-deck]", start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="process-title" className="pt-[var(--frame)]">
      <div className="panel bg-crimson-wash pb-[var(--section-y)] pt-[calc(var(--section-y)*0.8)]">
        <div className="shell relative grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-crimson">Working with us</p>
            <h2 id="process-title" className="display mt-4 text-d2">
              How we work together
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[1.08rem] leading-relaxed text-ink-soft">
              We welcome partners who share our commitment to quality and innovation, across food, pharma and personal care.
            </p>
            <ButtonLink href="/packaging-partnership/" className="mt-6">
              Begin your partnership
            </ButtonLink>
          </div>
        </div>

        <ol data-deck className="shell relative mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <li
              key={title}
              data-step
              className="flex flex-col border-t-2 border-ink/80 bg-transparent pb-2 pt-6"
            >
              <span className="flex items-center justify-between">
                <span className="tabular font-display text-[0.95rem] font-bold tracking-wide text-crimson">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon aria-hidden className="size-6 text-ink-soft" strokeWidth={1.6} />
              </span>
              <h3 className="display mt-8 text-d4">{title}</h3>
              <p className="mt-3 max-w-[22rem] text-[1rem] leading-relaxed text-ink-soft">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
