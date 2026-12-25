"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { productBySlug } from "@/content/products";
import { SectionHeader } from "@/components/system/SectionHeader";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Two quiet silver tones alternate so each layer reads as its own band without turning the list into a colour chart.
 */
const FILLS = [
  { bg: "bg-foil border-b border-white", ink: "text-ink", sub: "text-ink-soft" },
  { bg: "bg-foil-2/70 border-b border-white", ink: "text-ink", sub: "text-ink-soft" },
] as const;

/**
 * Laminates, "The Lay-up". The ten laminate types are ten layers of one laminate, each carrying its solution
 * line. Scrolling presses the exploded layers together (linear scrub, no pin) until the gaps close and only the
 * stack's outer corners stay round. The HTML holds the laminated stack.
 */
export function LaminatesCentrepiece() {
  const root = useRef<HTMLElement>(null);
  const p = productBySlug("laminates");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", phone: "(max-width: 639.98px)" },
        (ctx) => {
          const { motion, phone } = ctx.conditions as { motion: boolean; phone: boolean };
          if (!motion) return;
          const bands = gsap.utils.toArray<HTMLElement>("[data-band]", root.current);
          const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          const gap = (phone ? 1.5 : 2) * rem;
          const corner = 0.875 * rem;
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom 80%", scrub: true },
          });
          // Bands only travel: they never scale, so every line stays readable at every point.
          tl.from(
            bands,
            {
              y: (i: number) => i * gap,
              borderTopLeftRadius: corner,
              borderTopRightRadius: corner,
              borderBottomLeftRadius: corner,
              borderBottomRightRadius: corner,
              duration: 1,
            },
            0,
          );
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  if (!p) return null;
  const lines = p.layup ?? [];

  return (
    <section ref={root} aria-labelledby="layup-title" className="py-[var(--section-y)]">
      <div className="shell">
        <SectionHeader id="layup-title" title={p.solutionsTitle ?? "Our laminate solutions"} standfirst="Ten structures, laid up as one laminate." />

        <ol className="grid">
          {p.offerings.map((name, i) => {
            const f = FILLS[i % FILLS.length];
            const edge = i === 0 ? "rounded-t-[var(--radius-xl)]" : i === p.offerings.length - 1 ? "rounded-b-[var(--radius-xl)]" : "";
            return (
              <li
                key={name}
                data-band
                className={`grid min-h-[5.5rem] items-center gap-x-[clamp(1.25rem,1.8vw,1.5rem)] gap-y-1.5 px-5 py-4 sm:px-7 lg:grid-cols-12 ${edge} ${f.bg}`}
              >
                <h3 className={`display text-d4 lg:col-span-5 ${f.ink}`}>{name}</h3>
                {lines[i] && <p className={`leading-snug lg:col-span-6 lg:col-start-7 ${f.sub}`}>{lines[i]}</p>}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
