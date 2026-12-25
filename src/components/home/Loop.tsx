"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ButtonLink } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Initiative = { figure: string; count?: number; decimals?: number; unit?: string; title: string; body: string };

const INITIATIVES: Initiative[] = [
  { figure: "1.35", count: 1.35, decimals: 2, unit: "MW", title: "Rooftop solar", body: "A large share of the plant's power comes from its own solar installation." },
  { figure: "3", count: 3, unit: "systems", title: "Rainwater harvesting", body: "Rainwater is collected and reused on site." },
  { figure: "3", count: 3, unit: "stages", title: "Recycling and pyrolysis", body: "Scrap is recycled, and a pyrolysis unit turns what is left into energy." },
  { figure: "PIR", title: "Recycled content on request", body: "Post-industrial recycled material can go into your structure." },
];

/** Sustainability on the home page: the plant's own figures as four stat cards that count up as they arrive. */
export function Loop() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Tiles rise in; the numbers inside them count up from zero (separate elements, separate tweens).
        gsap.from("[data-loop-tile]", {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: "[data-loop-stage]", start: "top 80%", once: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const to = Number(el.dataset.count);
          const dec = Number(el.dataset.decimals || 0);
          const proxy = { v: 0 };
          el.textContent = (0).toFixed(dec);
          gsap.to(proxy, {
            v: to,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = proxy.v.toFixed(dec);
            },
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
        // If motion is switched off later, put the real figures back.
        return () => {
          gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
            el.textContent = Number(el.dataset.count).toFixed(Number(el.dataset.decimals || 0));
          });
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="loop-title" className="relative overflow-clip py-[var(--section-y)]">
      <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5 lg:pr-8">
          <h2 id="loop-title" className="display text-d2 text-wine">
            Less waste, from resin to <span className="text-crimson">reel</span>
          </h2>
          <p className="mt-6 max-w-[30rem] text-[1.06rem] leading-relaxed text-ink-soft">
            We design recyclable mono-material structures, run the plant partly on its own solar power, and recover our scrap
            instead of sending it to landfill. That helps brands meet their EPR obligations under India&apos;s Plastic Waste
            Management Rules.
          </p>
          <ButtonLink href="/sustainability/" className="mt-8">
            Our sustainability work
          </ButtonLink>
        </div>

        <div data-loop-stage className="lg:col-span-7">
          <dl className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {INITIATIVES.map((it, i) => (
              <div key={it.title}>
                <dt className="sr-only">{it.title}</dt>
                <dd
                  data-loop-tile
                  className={`flex h-full flex-col rounded-[var(--radius-xl)] p-6 sm:p-7 ${i === 0 ? "bg-crimson text-white" : "bg-crimson-wash text-wine"}`}
                >
                  <span className={`display tabular block text-[clamp(2.5rem,4vw,3.5rem)] leading-none ${i === 0 ? "text-white" : "text-crimson"}`}>
                    {it.count !== undefined ? (
                      <span data-count={it.count} data-decimals={it.decimals ?? 0}>
                        {it.figure}
                      </span>
                    ) : (
                      it.figure
                    )}
                    {it.unit && <span className={`ml-1.5 text-[0.42em] ${i === 0 ? "text-white/85" : "text-wine"}`}>{it.unit}</span>}
                  </span>
                  <span aria-hidden className="mt-auto block pt-6 text-[1.04rem] font-semibold leading-snug">
                    {it.title}
                  </span>
                  <span className={`mt-1 block text-[0.95rem] leading-snug ${i === 0 ? "text-white/85" : "text-ink-soft"}`}>{it.body}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
