"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { faqs as QA, type QA as QAItem } from "@/content/faq";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Faq({ items = QA, title = "Common questions" }: { items?: QAItem[]; title?: string }) {
  const root = useRef<HTMLElement>(null);
  const uid = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => setOpenIndex(openIndex === idx ? null : idx);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-faq-item]", {
          y: 20,
          duration: 0.5,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="faq-title" className="pt-[var(--frame)]">
      <div className="panel bg-crimson-wash py-[var(--section-y)]">
      <div className="shell grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <h2 id="faq-title" className="display text-[clamp(2.8rem,6vw,5.8rem)] text-ink">
              {title}
            </h2>
            <div className="mt-6 lg:mt-8">
              <p className="text-[1.06rem] leading-relaxed text-ink-soft">
                Still unsure? Call or write to us.
                <Link
                  href="/contact-us/"
                  className="group mt-2 flex min-h-11 w-fit items-center gap-2 font-semibold text-crimson underline decoration-crimson/30 underline-offset-4 hover:decoration-crimson"
                >
                  Contact the team
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </p>
            </div>
          </div>
        </div>

        <ul className="grid content-start gap-3 lg:col-span-8">
          {items.map((x, i) => {
            const isOpen = openIndex === i;
            const btnId = `${uid}-q${i}`;
            const panelId = `${uid}-a${i}`;
            return (
              <li key={x.q} data-faq-item>
                <div
                  className={`overflow-hidden rounded-[var(--radius-xl)] transition-colors duration-300 ${
                    isOpen ? "bg-white ring-2 ring-crimson" : "bg-white hover:bg-blush/40"
                  }`}
                >
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      onClick={() => toggle(i)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group flex min-h-[4.5rem] w-full cursor-pointer items-center gap-4 px-5 py-4 text-left sm:gap-6 sm:px-7"
                    >
                      <span aria-hidden className="display tabular w-[2.4ch] shrink-0 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-none text-crimson">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className={`flex-1 text-[1.1rem] font-semibold leading-snug transition-colors duration-300 sm:text-[1.18rem] ${isOpen ? "text-crimson" : "text-ink"}`}>{x.q}</span>
                      <span
                        className={`grid size-11 shrink-0 place-items-center rounded-full transition-[rotate,background-color,color] duration-300 ${
                          isOpen ? "rotate-45 bg-crimson text-white" : "bg-crimson-wash text-ink group-hover:text-crimson"
                        }`}
                      >
                        <Plus aria-hidden className="size-5" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <p className="max-w-[46rem] pb-6 pl-5 pr-5 text-[1.04rem] leading-relaxed text-ink-soft sm:pl-[5.75rem] sm:pr-7">
                        {x.a}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      </div>
    </section>
  );
}
