"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Pack } from "@/components/ui/Pack";
import { STRIPS } from "@/components/offerings/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ENQUIRY = "/packaging-partnership/#begin";

// The three groups of the old Offerings list, each a column heading over its cards.
const GROUPS = ["Food", "Home and personal care", "Pack formats"];

/**
 * Every offering as a white card on the crimson field, grouped as the old list was: food aisles, home and
 * personal care, then the pack formats. Each card starts an enquiry.
 */
export function OfferingGrid() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-offer]", {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.04,
          scrollTrigger: { trigger: "[data-offers]", start: "top 82%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="laddi-title" className="pt-[var(--frame)]">
      <div className="panel bg-crimson py-[var(--section-y)] text-white">
        <div className="shell">
          <div className="page-grid gap-y-5 lg:items-end">
            <h2 id="laddi-title" className="display col-span-full text-d2 lg:col-span-7">
              Packaging, from our plant to yours
            </h2>
            <p className="col-span-full max-w-[28rem] text-lead text-white/90 lg:col-span-4 lg:col-start-9">
              Thirteen lines across food, home and personal care. Choose one to start an enquiry.
            </p>
          </div>

          <div data-offers className="mt-[var(--stack)] grid gap-x-[clamp(1.25rem,1.8vw,1.5rem)] gap-y-10 lg:grid-cols-3">
            {STRIPS.map((group, g) => (
              <div key={GROUPS[g]}>
                <h3 className="text-[1.05rem] font-semibold text-white/85">{GROUPS[g]}</h3>
                <ul className="mt-4 grid gap-2.5">
                  {group.map((o) => (
                    <li key={o.name} data-offer>
                      <Link
                        href={ENQUIRY}
                        className="group grid min-h-[5.5rem] grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-4 rounded-[var(--radius-lg)] bg-white px-5 py-4 text-ink transition-colors duration-200 hover:bg-crimson-wash focus-visible:outline-white"
                      >
                        <Pack format={o.pack} className="h-12 w-10" />
                        <span className="min-w-0">
                          <span className="display block text-d4 text-wine">{o.name}</span>
                          {o.items && <span className="mt-1 block text-small leading-snug text-ink-soft">{o.items}</span>}
                          <span className="sr-only">, start an enquiry</span>
                        </span>
                        <ArrowRight
                          aria-hidden
                          className="size-5 text-crimson transition-transform duration-200 group-hover:translate-x-0.5"
                          strokeWidth={2.4}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
