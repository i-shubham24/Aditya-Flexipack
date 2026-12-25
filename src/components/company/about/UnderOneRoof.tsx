"use client";

import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/company/common/CountUp";
import { Rise } from "@/components/company/common/Rise";
import { facts } from "@/content/site";

type Bay = { title: string; photo: { src: string; alt: string; caption: string } };

/** The old About page's "Our integrated infrastructure" list, one capability per bay, in the old order. */
const BAYS: Bay[] = [
  {
    title: "In-house ink manufacturing",
    photo: {
      src: "/media/old/products-inks/photo-ink-pots-printing-unit.webp",
      alt: "Blue, red and yellow ink pots sitting in the inking unit of a printing press",
      caption: "Ink pots in the inking unit of a press",
    },
  },
  {
    title: "Cylinder making",
    photo: {
      src: "/media/old/home/plant-copper-cylinder-engraver.webp",
      alt: "A copper-plated gravure cylinder mounted on an engraving machine",
      caption: "A copper cylinder on the engraving machine",
    },
  },
  {
    title: "CPP film processing",
    photo: {
      src: "/media/old/home/plant-blown-film-tower-close.webp",
      alt: "The blown-film tower seen from below, with blue handrails",
      caption: "The blown-film tower, seen from below",
    },
  },
  {
    title: "In-house metallising",
    photo: {
      src: "/media/old/products-films/banner-film-slitting-rolls.webp",
      alt: "Narrow rolls of metallised film on a slitter-rewinder shaft",
      caption: "Metallised film rolls on a slitter",
    },
  },
  {
    title: "Liquid and shaped pouching",
    photo: {
      src: "/media/old/home/plant-super-perfast-machine.webp",
      alt: "A red and steel machine labelled Super Perfast, with a touchscreen, in a white tiled room",
      caption: "The Super Perfast machine",
    },
  },
  {
    title: "Pyrolysis plant and waste recycling",
    photo: {
      src: "/media/old/career/stock-recycling-sorting.webp",
      alt: "Plant recycling and material sorting line in operation",
      caption: "Recycling & pyrolysis recovery line",
    },
  },
];

/**
 * About's centrepiece on the wine field: the six in-house capabilities as a straight grid of photographs, then the
 * campus's own solar and rainwater figures. One topic, one colour: everything made on the same campus.
 */
export function UnderOneRoof() {
  return (
    <section aria-labelledby="roof-title" className="pt-[var(--frame)]">
      <div className="panel bg-wine py-[var(--section-y)] text-white">
        <svg aria-hidden viewBox="0 0 1200 800" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[28rem] w-full">
          <path d="M0 0 H1200 V180 C 980 260, 820 100, 600 180 S 200 290, 0 160 Z" fill="#5e0f1a" />
        </svg>
        <Rise className="shell relative">
          <div className="page-grid gap-y-5">
            <h2 id="roof-title" data-rise className="display span-lead text-d2">
              Our integrated <span className="text-crimson-light">infrastructure</span>
            </h2>
            <p data-rise className="span-side max-w-[30rem] self-end text-lead text-white/85">
              Ink, cylinders, film, metallising, pouching and recycling, all run in house on one campus.
            </p>
          </div>

          <ol className="mt-[var(--stack)] grid gap-x-[clamp(1.25rem,1.8vw,1.5rem)] gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {BAYS.map((b, i) => (
              <li key={b.title} data-rise>
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)]">
                    <Image src={b.photo.src} alt={b.photo.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-4 flex items-baseline gap-4">
                    <span aria-hidden className="display tabular text-d4 text-crimson-light">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="display block text-d4">{b.title}</span>
                      <span className="mt-1 block text-[0.95rem] text-white/75">{b.photo.caption}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>

          {/* The seventh capability: power and water from the campus itself */}
          <div data-rise className="page-grid mt-[var(--stack)] items-end gap-y-8 rounded-[var(--radius-2xl)] bg-wine-2 p-[clamp(1.5rem,3vw,2.5rem)]">
            <div className="col-span-full lg:col-span-5">
              <span aria-hidden className="display tabular text-d4 text-crimson-light">
                07
              </span>
              <h3 className="display mt-2 text-d3">Solar energy generation and rainwater harvesting</h3>
              <p className="mt-4 max-w-measure text-white/80">Sustainable pack options, built to cut waste and champion recyclability.</p>
            </div>
            <dl className="col-span-full grid grid-cols-2 gap-x-6 lg:col-span-4">
              {[facts.solar, facts.rainwater].map((f) => (
                <div key={f.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-small text-white/75">{f.label}</dt>
                  <dd className="display tabular text-d2 text-white">
                    <CountUp value={f.value} />
                    <span className="ml-2 text-d4 text-blush">{f.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="col-span-full flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-3 lg:justify-end">
              <ButtonLink href="/sustainability/" tone="white">
                Sustainability
              </ButtonLink>
              <Link href="/gallery/" className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white">
                Visit the gallery
              </Link>
            </div>
          </div>
        </Rise>
      </div>
    </section>
  );
}
