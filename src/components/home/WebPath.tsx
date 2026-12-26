"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ButtonLink } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Station = {
  id: string;
  title: string;
  body: string;
  photo: { src: string; alt: string };
};

const STATIONS: Station[] = [
  {
    id: "film",
    title: "Film, blown and cast",
    body: "Blown film lines make 3, 5 and 7-layer films with auto gauge control. Our CPP line casts the sealant layers our laminates are built on.",
    photo: { src: "/media/plant/blown-film-tower.webp", alt: "Blown film tower at the Aditya Flexipack plant" },
  },
  {
    id: "metallise",
    title: "Metallising",
    body: "India's first Bobst Vision K5 1,650 mm metalliser lays a uniform aluminium layer on CPP and PE, with Hawk-Eye inspection for precise barrier control.",
    photo: { src: "/media/products/metallised-slitting.webp", alt: "Metallised film being slit into narrow webs on a slitter rewinder" },
  },
  {
    id: "cylinders",
    title: "Gravure cylinders",
    body: "Engraved in house, from prepress to production, with micro-precision engraving, specialised coatings and re-engraving.",
    photo: { src: "/media/plant/cylinder-engraver.webp", alt: "Copper gravure cylinder on an engraving machine" },
  },
  {
    id: "inks",
    title: "Inks",
    body: "Our ISO 22000:2018 certified sister concern formulates PU, non-toluene non-ketone, ARSR and water-based gravure inks.",
    photo: { src: "/media/products/ink-tins-pour.webp", alt: "Open tins of cyan, magenta, yellow and black gravure ink, yellow running over a palette knife" },
  },
  {
    id: "print",
    title: "Rotogravure printing",
    body: "High-speed rotogravure printing with precision in colour, tone and registration, consistent across long runs.",
    photo: { src: "/media/plant/press-hall.webp", alt: "Rotogravure press hall at the Aditya Flexipack plant" },
  },
  {
    id: "laminate",
    title: "Lamination",
    body: "Adhesive and extrusion lamination join print, barrier and sealant layers, from high-dart to high-barrier to mono-material.",
    photo: { src: "/media/plant/laminator-unwind.webp", alt: "Printed rolls on a laminator unwind stand" },
  },
  {
    id: "slit",
    title: "Slitting and rewinding",
    body: "Master rolls are slit to the width your packing line runs and rewound into reels ready for form, fill and seal.",
    photo: { src: "/media/plant/slitter-rewinder.webp", alt: "Slitter rewinder cutting master rolls at the plant" },
  },
  {
    id: "pouch",
    title: "Pouching",
    body: "Centre seal, side seal, three side seal, stand-up, shaped and liquid pouches, with auto detection that minimises errors and waste.",
    photo: { src: "/media/products/pouch-range-row.webp", alt: "Finished pouches: white spouted, silver foil zip, white flat-bottom, kraft with a window and a foil sachet" },
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "Every layer, under one roof": the in-house process as a film strip.
 * On large screens the panel pins and the strip of stations runs sideways as you scroll, like a web through
 * a press, with a reel along the foot that fills and lights a roller at each station passed.
 * Below that, or with reduced motion, the stations sit in a swipeable row.
 */
export function WebPath() {
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        const p = panel.current;
        const t = track.current;
        if (!p || !t) return;
        const distance = () => Math.max(0, t.scrollWidth - p.clientWidth);
        const dots = gsap.utils.toArray<HTMLElement>("[data-reel-dot]");
        const count = p.querySelector<HTMLElement>("[data-reel-count]");
        const last = STATIONS.length - 1;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: p,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // Rollers light up as the strip carries each station past; plain class toggles, no tween.
              const reached = Math.min(last, Math.floor(self.progress * last + 0.15));
              dots.forEach((d, i) => d.toggleAttribute("data-on", i <= reached));
              if (count) count.textContent = pad(reached + 1);
            },
          },
        });
        tl.to(t, { x: () => -distance() }, 0)
          .fromTo("[data-reel-fill]", { scaleX: 0 }, { scaleX: 1 }, 0)
          .to("[data-web-contour]", { xPercent: -12 }, 0);
      });

      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px)", () => {
        gsap.from("[data-station-card]", {
          y: 28,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-stations]", start: "top 85%", once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="web-title" className="pt-[var(--frame)]">
      <div
        ref={panel}
        className="panel bg-wine py-[var(--section-y)] text-white lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:pb-24 lg:pt-[calc(var(--header-h)+1.5rem)]"
      >
        {/* Soft contours in a deeper wine, like the hero's, drifting slowly against the strip */}
        <svg aria-hidden viewBox="0 0 1200 800" preserveAspectRatio="none" className="absolute inset-0 h-full w-[120%]">
          <g data-web-contour>
            <path d="M0 520 C 180 430, 330 610, 560 520 S 900 330, 1200 420 V800 H0 Z" fill="#5e0f1a" />
            <path d="M0 690 C 220 610, 420 760, 680 680 S 1020 560, 1200 620 V800 H0 Z" fill="#6a1320" />
          </g>
        </svg>

        <div
          ref={track}
          className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16 lg:pl-[max(calc(var(--gutter)-var(--frame)),calc((100%-92rem)/2+var(--gutter)))] lg:pr-[calc(var(--gutter)-var(--frame))] lg:motion-safe:[.js_&]:w-max"
        >
          <div className="px-[calc(var(--gutter)-var(--frame))] lg:w-[clamp(22rem,30vw,30rem)] lg:shrink-0 lg:px-0">
            <h2 id="web-title" className="display text-d2">
              Every layer, under <span className="text-crimson-light">one roof</span>
            </h2>
            <p className="mt-6 max-w-[26rem] text-[1.08rem] leading-relaxed text-white/80">
              From polymer to finished pouch, the film never leaves our campus. Every stage runs in house, for tighter control over
              quality, cost and lead time.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
              <ButtonLink href="/products/" tone="white">
                Explore our capabilities
              </ButtonLink>
              <Link
                href="/sustainability/"
                className="inline-flex min-h-11 items-center text-[0.98rem] font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
              >
                What happens to the scrap
              </Link>
            </div>
          </div>

          <ol
            data-stations
            aria-label="In-house stages, from film to pouch"
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[calc(var(--gutter)-var(--frame))] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:min-w-0 lg:gap-7 lg:px-0 lg:motion-safe:[.js_&]:snap-none lg:motion-safe:[.js_&]:overflow-visible"
          >
            {STATIONS.map((s, i) => (
              <li
                key={s.id}
                className={`w-[min(80vw,21rem)] shrink-0 snap-start lg:w-[clamp(18rem,22vw,22rem)]`}
              >
                <article data-station-card className="flex h-full flex-col">
                  <div className="rounded-[var(--radius-xl)] bg-white p-2">
                    <Image
                      src={s.photo.src}
                      alt={s.photo.alt}
                      width={720}
                      height={540}
                      sizes="(min-width: 1024px) 22vw, 80vw"
                      className="aspect-[4/3] w-full rounded-[var(--radius-lg)] object-cover"
                    />
                  </div>
                  <div className="mt-5 flex items-start gap-4">
                    <span aria-hidden className="display tabular text-[clamp(2.75rem,4vw,4rem)] leading-[0.8] text-crimson-light">
                      {pad(i + 1)}
                    </span>
                    <h3 className="display pt-1 text-d4">{s.title}</h3>
                  </div>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-white/75">{s.body}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>

        {/* The reel: a web line that fills with progress, one roller per station (large screens with motion only) */}
        <div
          aria-hidden
          className="absolute inset-x-[calc(var(--gutter)-var(--frame))] bottom-8 hidden items-center gap-6 lg:motion-safe:[.js_&]:flex"
        >
          <span className="display tabular text-[1.15rem] text-blush">
            <span data-reel-count>01</span>
            <span className="text-white/45"> / {pad(STATIONS.length)}</span>
          </span>
          <div className="relative h-1 flex-1 rounded-full bg-wine-2">
            <span data-reel-fill className="absolute inset-0 origin-left scale-x-0 rounded-full bg-crimson-light" />
            {STATIONS.map((s, i) => (
              <span
                key={s.id}
                data-reel-dot
                className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-wine-2 ring-4 ring-wine transition-colors duration-300 data-[on]:bg-crimson-light"
                style={{ left: `${(i / (STATIONS.length - 1)) * 100}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
