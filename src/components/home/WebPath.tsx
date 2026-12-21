"use client";

import Image from "next/image";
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
    body: "Multiple blown film lines make 3, 5 and 7-layer films with auto gauge control and Plast-Control feeding. Our CPP line casts the sealant layers our laminates are built on.",
    photo: { src: "/media/plant/blown-film-tower.webp", alt: "Blown film tower at the Aditya Flexipack plant" },
  },
  {
    id: "metallise",
    title: "Metallising",
    body: "India's first Bobst Vision K5 1,650 mm metalliser with AluBond lays a uniform aluminium layer on CPP and PE, with Hawk-Eye inspection and optical density measurement for precise barrier control.",
    photo: { src: "/media/process/metallised-rolls.webp", alt: "Rolls of metallised film on a rewinding shaft" },
  },
  {
    id: "cylinders",
    title: "Gravure cylinders",
    body: "Cylinders engraved in house, from prepress to production, with micro-precision engraving, specialised coatings and re-engraving.",
    photo: { src: "/media/plant/cylinder-engraver.webp", alt: "Copper gravure cylinder on an engraving machine" },
  },
  {
    id: "inks",
    title: "Inks",
    body: "Our ISO 22000:2018 certified sister concern formulates PU, non-toluene non-ketone, ARSR and water-based inks, gravure-optimised and compatible with solvent-free lamination.",
    photo: { src: "/media/process/ink-roller.webp", alt: "Yellow gravure ink running onto a press roller" },
  },
  {
    id: "print",
    title: "Rotogravure printing",
    body: "High-speed rotogravure printing with precision in colour, tone and registration, consistent across long production runs.",
    photo: { src: "/media/plant/press-hall.webp", alt: "Rotogravure press hall at the Aditya Flexipack plant" },
  },
  {
    id: "laminate",
    title: "Lamination",
    body: "Adhesive and extrusion lamination marry the printed film to barrier and sealant layers, for structures from high-dart to high-barrier to mono-material.",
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
    body: "Centre seal, side seal, three side seal, stand-up, shaped and liquid pouches, made at speed with an auto detection system that minimises errors and waste.",
    photo: { src: "/media/products/foil-pouch-zip.webp", alt: "Finished aluminium foil stand-up pouches" },
  },
];

/**
 * "Every layer, under one roof": the in-house process as a numbered list beside a sticky introduction.
 * Each station carries its own photograph from the plant.
 */
export function WebPath() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-station]").forEach((el) => {
          gsap.from(el, {
            y: 24,
            autoAlpha: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="web-title" className="pt-[var(--frame)]">
      <div className="panel bg-wine py-[var(--section-y)] text-white">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5 lg:pr-8">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <p className="eyebrow text-blush">Backward integrated</p>
              <h2 id="web-title" className="display mt-4 text-d2">
                Every layer, under <span className="text-crimson-light">one roof</span>
              </h2>
              <p className="mt-6 max-w-[26rem] text-[1.08rem] leading-relaxed text-white/80">
                From polymer to finished pouch, the film never leaves our campus. Nine in-house stages mean tighter control over
                quality, cost and lead time.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/products/" tone="white">
                  Explore our capabilities
                </ButtonLink>
              </div>
              <a
                href="/sustainability/"
                className="mt-5 inline-flex min-h-11 items-center text-[0.95rem] font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white"
              >
                What happens to the scrap
              </a>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {STATIONS.map((s, i) => (
              <li
                key={s.id}
                data-station
                className="grid gap-4 border-t border-white/15 py-7 last:border-b sm:grid-cols-[3rem_1fr_11rem] sm:gap-6 lg:py-10"
              >
                <span className="tabular pt-1.5 font-display text-[0.95rem] font-bold text-blush">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-d4">{s.title}</h3>
                  <p className="mt-3 max-w-[34rem] text-[1rem] leading-relaxed text-white/75">{s.body}</p>
                </div>
                <Image
                  src={s.photo.src}
                  alt={s.photo.alt}
                  width={520}
                  height={390}
                  sizes="(min-width: 640px) 11rem, 92vw"
                  className="aspect-[16/9] w-full rounded-[var(--radius-sm)] object-cover sm:aspect-[4/3]"
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
