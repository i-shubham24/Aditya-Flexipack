"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CountUp } from "@/components/company/common/CountUp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LAMP_ON = "#d0101b"; // crimson

/** Where each flake of recycled film sits in the band drawing. */
const LOOSE = Array.from({ length: 8 });

const glyph = "block h-auto w-28 shrink-0 overflow-visible fill-none stroke-wine/45 [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2] sm:w-36 [&_*]:[vector-effect:non-scaling-stroke]";

function Tanks() {
  return (
    <svg aria-hidden viewBox="0 0 200 120" className={glyph}>
      <path d="M8 14 H192 M45 14 V30 M100 14 V30 M155 14 V30" />
      {[20, 75, 130].map((x) => (
        <rect key={`l${x}`} data-level x={x + 5} y="52" width="40" height="52" rx="5" fill={LAMP_ON} stroke="none" />
      ))}
      {[20, 75, 130].map((x) => (
        <rect key={x} x={x} y="30" width="50" height="80" rx="9" />
      ))}
      <path d="M70 98 H75 M125 98 H130" />
    </svg>
  );
}

function SolarArray() {
  return (
    <svg aria-hidden viewBox="0 0 200 120" className={glyph}>
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2, 3, 4, 5].map((c) => (
          <rect key={`${r}${c}`} data-cell data-d={r + c} x={10 + c * 31} y={10 + r * 22} width="27" height="18" rx="2" fill={LAMP_ON} />
        )),
      )}
      <path d="M58 78 L46 112 M142 78 L154 112 M28 112 H172" />
    </svg>
  );
}

function Pyrolysis() {
  return (
    <svg aria-hidden viewBox="0 0 200 120" className={glyph}>
      <path d="M8 6 H60 L44 34 H24 Z M34 34 V54" />
      {[14, 78, 142].map((x) => (
        <rect key={x} data-chamber x={x} y="54" width="44" height="48" rx="5" fill={LAMP_ON} />
      ))}
      <path d="M58 78 H78 M122 78 H142 M164 54 V22 M157 22 H171 M8 110 H192" />
    </svg>
  );
}

function FilmBand() {
  return (
    <svg aria-hidden viewBox="0 0 200 120" className={glyph}>
      {LOOSE.map((_, i) => (
        <rect key={i} data-flake x={12 + i * 22} y="50" width="22" height="20" rx="2" fill={LAMP_ON} stroke="none" />
      ))}
      <rect x="12" y="50" width="176" height="20" rx="4" />
      <path d="M12 88 H188" strokeDasharray="2 7" />
    </svg>
  );
}

type Region = { title: string; readout: string; unit?: string; spoken: string; body: string; glyph: ReactNode };

/** The four initiatives from the old Sustainability page, each with the figure the copy gives it. */
const REGIONS: Region[] = [
  {
    title: "Rainwater harvesting",
    readout: "3",
    spoken: "rainwater harvesting systems",
    body: "Water conservation is critical to how we run. Three systems collect and reuse rainwater. We rely less on outside water sources.",
    glyph: <Tanks />,
  },
  {
    title: "Solar power",
    readout: "1.35",
    unit: "MW",
    spoken: "of solar power installed",
    body: "We are moving to clean, renewable energy. Solar meets a significant share of the plant's needs. That cuts carbon emissions and fossil fuel use.",
    glyph: <SolarArray />,
  },
  {
    title: "Recycling and pyrolysis",
    readout: "3",
    unit: "stages",
    spoken: "of pyrolysis",
    body: "We close the loop. Our pyrolysis system turns waste into energy. Our recycling plant gives plastic waste a second life.",
    glyph: <Pyrolysis />,
  },
  {
    title: "Post-industrial recycled (PIR) materials",
    readout: "PIR",
    spoken: "",
    body: "Where clients need it, we add post-industrial recycled waste to their packs. It helps brands meet sustainability goals, with no loss of quality or performance.",
    glyph: <FilmBand />,
  },
];

/** The plant's four initiatives as one even grid of cards: figure, drawing of the system, and what it does. */
export function Initiatives() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-init-head] > *", {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
        });
        gsap.from("[data-region]", {
          y: 32,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-regions]", start: "top 82%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="init-title" className="py-[var(--section-y)]">
      <div className="shell">
        <div data-init-head className="page-grid items-end gap-y-6">
          <h2 id="init-title" className="display col-span-full text-d2 text-wine lg:col-span-7">
            Our key sustainability <span className="text-crimson">initiatives</span>
          </h2>
          <p className="col-span-full max-w-[30rem] text-lead text-ink-soft lg:col-span-5">
            Every process on our 18-acre campus is designed to conserve resources, cut waste and meet global environmental
            standards.
          </p>
        </div>

        <ul data-regions className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-5">
          {REGIONS.map((r) => (
            <li key={r.title} data-region className="flex flex-col rounded-[var(--radius-2xl)] bg-crimson-wash p-7 sm:p-9">
              <div className="flex items-start justify-between gap-6">
                <p className="display tabular text-[clamp(2.75rem,4.4vw,4rem)] leading-none text-crimson">
                  {/^\d/.test(r.readout) ? <CountUp value={r.readout} /> : r.readout}
                  {r.unit && <span className="ml-2 text-[0.4em] text-wine">{r.unit}</span>}
                  {r.spoken && <span className="sr-only"> {r.spoken}</span>}
                </p>
                {r.glyph}
              </div>
              <h3 className="display mt-8 text-d4 text-wine">{r.title}</h3>
              <p className="mt-3 max-w-[34rem] text-[1.02rem] leading-relaxed text-ink-soft">{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
