"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TONES, type Tone } from "@/components/system/tones";
import { useHeroIntro } from "@/components/heroes/useHeroIntro";
import type { ProductSlug } from "@/content/products";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Each product's own line drawing for the job ticket, drawn on a 48 grid in currentColor. They are plain
 * shapes with no outside art: a laminate's layers, a stand-up pouch, a film roll, an ink drop, an engraved
 * cylinder and a 3-side-sealed bag.
 */
function Glyph({ slug }: { slug: ProductSlug }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  switch (slug) {
    case "laminates":
      return (
        <g {...common}>
          <path d="M8 30 L24 38 L40 30 L24 22 Z" />
          <path d="M8 24 L24 32 L40 24 L24 16 Z" strokeOpacity="0.7" />
          <path d="M8 18 L24 26 L40 18 L24 10 Z" strokeOpacity="0.45" />
        </g>
      );
    case "pouches":
      return (
        <g {...common}>
          <path d="M13 7 H35 V40 Q35 43 32 43 H16 Q13 43 13 40 Z" />
          <path d="M13 13 H35" strokeDasharray="2 2" />
          <path d="M18 43 Q24 37 30 43" />
          <path d="M31 7 V10" />
        </g>
      );
    case "films":
      return (
        <g {...common}>
          <ellipse cx="14" cy="24" rx="6" ry="14" />
          <ellipse cx="14" cy="24" rx="2" ry="5" />
          <path d="M14 10 H30 M14 38 H40 Q44 38 44 34 V30" />
          <path d="M30 10 Q36 10 36 18" strokeOpacity="0.55" />
        </g>
      );
    case "inks":
      return (
        <g {...common}>
          <path d="M24 6 C24 6 11 21 11 30 A13 13 0 0 0 37 30 C37 21 24 6 24 6 Z" />
          <path d="M14.5 32 Q19 29 24 32 T33.5 32" strokeOpacity="0.7" />
          <path d="M18 23 Q16 27 17 30" strokeOpacity="0.45" />
        </g>
      );
    case "cylinders":
      return (
        <g {...common}>
          <ellipse cx="11" cy="24" rx="4" ry="12" />
          <path d="M11 12 H37 M11 36 H37" />
          <ellipse cx="37" cy="24" rx="4" ry="12" />
          <path d="M17 18 h2 M23 18 h2 M29 18 h2 M20 24 h2 M26 24 h2 M17 30 h2 M23 30 h2 M29 30 h2" strokeOpacity="0.6" />
          <path d="M41 24 H46" />
        </g>
      );
    case "polybags":
      return (
        <g {...common}>
          <path d="M10 8 H38 V42 H10 Z" />
          <path d="M13 11 V39 H35 V11" strokeDasharray="2 2" strokeOpacity="0.7" />
          <path d="M10 14 H38" strokeOpacity="0.45" />
        </g>
      );
  }
}

/** The colour bar a press proof carries: process inks, then the brand's own reds. */
const BAR = ["#00a0e3", "#e5007e", "#ffe100", "#1c1517", "#ce0000", "#45060e", "#ffc9c2", "#eceef1"];

/** One printer's crop mark: an L of two short rules set off the corner it marks. */
function Crop({ className }: { className: string }) {
  return (
    <span data-crop aria-hidden className={`pointer-events-none absolute hidden size-5 lg:block ${className}`}>
      <span className="absolute left-0 top-0 h-px w-full bg-current opacity-70" />
      <span className="absolute left-0 top-0 h-full w-px bg-current opacity-70" />
    </span>
  );
}

/**
 * Product-line opener, set as a press proof. A film web runs through the field over two rollers (they turn as
 * the page scrolls); the photograph is the proof, with crop marks, a registration target and a colour bar; a job
 * ticket carries the product's own drawing; the range index moves between the six products; and the spec strip
 * reads like a gauge. Every colour comes from the page's tone, so the six heroes are one family.
 */
export function RangeHero({
  slug,
  name,
  note,
  lead,
  tone,
  photo,
  spec,
  actions,
  range,
}: {
  slug: ProductSlug;
  name: string;
  note?: string;
  lead?: ReactNode;
  tone: Tone;
  photo: { src: string; alt: string };
  spec?: { label: string; value: string }[];
  actions?: ReactNode;
  range: { slug: ProductSlug; name: string }[];
}) {
  const root = useRef<HTMLElement>(null);
  const t = TONES[tone];
  const at = Math.max(0, range.findIndex((r) => r.slug === slug));
  const no = String(at + 1).padStart(2, "0");
  const of = String(range.length).padStart(2, "0");
  const rule = t.dark ? "border-white/20" : "border-ink/15";

  useHeroIntro(root, (tl) => {
    const web = root.current?.querySelectorAll<SVGPathElement>("[data-web-edge]") ?? [];
    web.forEach((p) => {
      const len = p.getTotalLength();
      tl.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 0);
    });
    tl.from("[data-web-band]", { autoAlpha: 0, duration: 1.2, ease: "power1.out" }, 0.2)
      .from("[data-roller]", { scale: 0, transformOrigin: "50% 50%", duration: 0.7, ease: "back.out(1.8)", stagger: 0.12 }, 0.5)
      .fromTo(
        "[data-range-photo]",
        { autoAlpha: 1, clipPath: "inset(0% 0% 0% 100%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut" },
        0.15,
      )
      .from("[data-photo-inner]", { scale: 1.25, duration: 1.6, ease: "power3.out" }, 0.15)
      .from("[data-crop]", { autoAlpha: 0, scale: 0.4, duration: 0.4, ease: "back.out(2)", stagger: 0.06 }, 0.9)
      .from("[data-reg]", { autoAlpha: 0, rotate: -120, scale: 0.5, duration: 0.7, ease: "back.out(1.6)" }, 0.95)
      .from("[data-swatch]", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.3, ease: "power2.out", stagger: 0.04 }, 1)
      .from("[data-ticket]", { y: 40, rotate: 6, autoAlpha: 0, duration: 0.8, ease: "back.out(1.4)" }, 1.05)
      .from("[data-spec-cell]", { y: 18, autoAlpha: 0, duration: 0.5, ease: "power3.out", stagger: 0.07 }, 0.7)
      .from("[data-index]", { y: -10, autoAlpha: 0, duration: 0.5, ease: "power3.out", stagger: 0.04 }, 0.4);
    // The misprint: two plates land off register and pull into the black.
    tl.fromTo("[data-register=a]", { x: -7, y: -3, autoAlpha: 0.9 }, { x: 0, y: 0, autoAlpha: 0, duration: 0.55, ease: "back.out(2)" }, 0.35).fromTo(
      "[data-register=b]",
      { x: 7, y: 4, autoAlpha: 0.9 },
      { x: 0, y: 0, autoAlpha: 0, duration: 0.55, ease: "back.out(2)" },
      0.35,
    );
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-roller-spin]", { rotate: 300, svgOrigin: "0 0", ease: "none", scrollTrigger: st });
        gsap.to("[data-photo-drift]", { yPercent: 10, ease: "none", scrollTrigger: st });
        gsap.to("[data-ticket-drift]", { y: -60, ease: "none", scrollTrigger: st });
        gsap.to("[data-web-svg]", { yPercent: -6, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const titleSize = "text-[clamp(3.4rem,8.2vw,8.6rem)]";

  return (
    <section ref={root} data-hero={t.dark ? "dark" : "light"} aria-labelledby="page-title" className="hero-h">
      <div className={`relative flex h-full flex-col overflow-clip rounded-b-[var(--radius-2xl)] ${t.bg} ${t.ink}`}>
        {/* The film web: a wide band over two rollers, its edges and a running repeat line, all in the tone's contour */}
        <svg
          data-web-svg
          aria-hidden
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <g data-web-band>
            <path d="M-80 760 C 260 760 420 560 700 600 S 1100 330 1520 250" fill="none" stroke={t.contour} strokeWidth="150" strokeLinecap="butt" />
          </g>
          <path data-web-edge d="M-80 685 C 250 685 400 487 700 525 S 1090 255 1520 175" fill="none" stroke="currentColor" strokeOpacity={t.dark ? 0.22 : 0.14} strokeWidth="1.2" />
          <path data-web-edge d="M-80 835 C 270 835 440 633 700 675 S 1110 405 1520 325" fill="none" stroke="currentColor" strokeOpacity={t.dark ? 0.22 : 0.14} strokeWidth="1.2" />
          <path
            className="web-run"
            d="M-80 760 C 260 760 420 560 700 600 S 1100 330 1520 250"
            fill="none"
            stroke="currentColor"
            strokeOpacity={t.dark ? 0.28 : 0.18}
            strokeWidth="1.2"
            strokeDasharray="2 22 40 22"
          />
          {[
            { x: 186, y: 852, r: 74 },
            { x: 700, y: 600, r: 46 },
          ].map((r) => (
            <g key={r.x} data-roller transform={`translate(${r.x} ${r.y})`}>
              <circle r={r.r} fill={t.contour} stroke="currentColor" strokeOpacity={t.dark ? 0.25 : 0.16} strokeWidth="1.2" />
              <g data-roller-spin>
                <circle r={r.r * 0.32} fill="none" stroke="currentColor" strokeOpacity={t.dark ? 0.3 : 0.2} strokeWidth="1.2" />
                <path d={`M0 ${-r.r * 0.82} V${-r.r * 0.5} M0 ${r.r * 0.5} V${r.r * 0.82}`} stroke="currentColor" strokeOpacity={t.dark ? 0.3 : 0.2} strokeWidth="1.2" />
              </g>
            </g>
          ))}
        </svg>

        {/* Where this product sits in the range: crumb on the left, the six products as an index on the right */}
        <nav aria-label="Product range" className={`shell relative z-10 mt-[var(--header-h)] flex items-center justify-between gap-6 border-b pt-2 ${rule}`}>
          <p data-index className={`hidden py-3 text-caption font-semibold sm:block ${t.sub}`}>
            <Link href="/products/" className="underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current">
              Products
            </Link>
            <span aria-hidden className="mx-2 opacity-60">/</span>
            <span className="tabular">
              {no} of {of}
            </span>
          </p>
          <ol className="-mx-2 flex min-w-0 flex-1 snap-x items-center gap-1 overflow-x-auto [scrollbar-width:none] sm:flex-none sm:justify-end">
            {range.map((r, i) => {
              const here = r.slug === slug;
              return (
                <li key={r.slug} data-index className="shrink-0 snap-start">
                  <Link
                    href={`/products/${r.slug}/`}
                    aria-current={here ? "page" : undefined}
                    className={`group/ix relative inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-caption font-semibold transition-colors duration-200 ${
                      here
                        ? t.dark
                          ? "bg-white text-ink"
                          : "bg-ink text-white"
                        : t.dark
                          ? "text-white/70 hover:bg-white/10 hover:text-white"
                          : "text-ink-soft hover:bg-ink/5 hover:text-ink"
                    }`}
                  >
                    <span className="tabular opacity-60">{String(i + 1).padStart(2, "0")}</span>
                    <span>{r.name}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="shell page-grid relative z-10 flex-1 content-center items-center gap-y-8 py-[clamp(1.5rem,4svh,3rem)]">
          <div className="span-lead relative z-10 lg:col-[1/8]">
            <p data-hero-fade className={`eyebrow mb-4 flex items-center gap-3 ${t.note}`}>
              <span aria-hidden className="h-px w-8 bg-current" />
              Product line {no}
            </p>
            <div className="relative isolate">
              <span aria-hidden data-register="a" className={`display invisible absolute inset-0 -z-10 leading-[0.86] ${titleSize} ${t.dark ? "text-crimson-light" : "text-crimson"}`}>
                {name}
              </span>
              <span aria-hidden data-register="b" className={`display invisible absolute inset-0 -z-10 leading-[0.86] ${titleSize} text-[#00a0e3]`}>
                {name}
              </span>
              <h1 id="page-title" className={`display leading-[0.86] ${titleSize}`}>
                {name}
              </h1>
            </div>
            {lead && (
              <div data-hero-fade className={`mt-6 max-w-[30rem] text-[clamp(1.08rem,1.35vw,1.3rem)] leading-relaxed ${t.sub}`}>
                {lead}
              </div>
            )}
            {actions && (
              <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                {actions}
              </div>
            )}
          </div>

          {/* The proof: photo with crop marks, registration target and colour bar; bleeds off the right on desktop */}
          <figure className="relative col-span-full -mx-[var(--gutter)] lg:col-[8/13] lg:mx-0 lg:mr-[calc(-1*(var(--gutter)+max(0px,(100vw-92rem)/2)))] lg:pl-[8%]">
            <div className="relative">
              <div aria-hidden className="mb-3 hidden items-center gap-3 lg:flex">
                <span className="flex overflow-hidden rounded-[3px] ring-1 ring-current/20">
                  {BAR.map((c) => (
                    <span key={c} data-swatch className="block h-3.5 w-5" style={{ background: c }} />
                  ))}
                </span>
                <span className={`tabular text-[0.72rem] font-semibold tracking-wide ${t.sub}`}>
                  AF proof {no}/{of}
                </span>
              </div>

              <Crop className="-left-7 -top-7" />
              <Crop className="-bottom-7 -left-7 -scale-y-100" />

              <div
                data-range-photo
                className="relative aspect-[16/10] overflow-hidden sm:aspect-[16/8] lg:aspect-auto lg:h-[min(56svh,34rem)] lg:rounded-l-[var(--radius-xl)]"
              >
                <div data-photo-drift className="absolute inset-x-0 -top-[8%] h-[116%]">
                  <div data-photo-inner className="relative h-full w-full">
                    <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
                  </div>
                </div>
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              </div>

              {/* Registration target, as printed in a proof's margin */}
              <svg
                data-reg
                aria-hidden
                viewBox="0 0 40 40"
                className={`pointer-events-none absolute -top-3 right-[calc(var(--gutter)+0.5rem)] hidden size-10 lg:block ${t.dark ? "text-white" : "text-ink"}`}
              >
                <circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="20" cy="20" r="5" fill="currentColor" />
                <path d="M20 2 V38 M2 20 H38" stroke="currentColor" strokeWidth="1.2" />
              </svg>

              {/* Job ticket: what this proof is of, with the product's drawing */}
              <div
                data-ticket-drift
                className="absolute bottom-4 left-[var(--gutter)] lg:-bottom-[min(2rem,3svh)] lg:left-0 lg:-translate-x-[38%]"
              >
                <div
                  data-ticket
                  className="w-[13.5rem] -rotate-2 rounded-[var(--radius-lg)] bg-white p-3.5 text-ink ring-1 ring-ink/10 sm:w-[15rem] sm:p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="tabular text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">Job {no}</span>
                    <svg aria-hidden viewBox="0 0 48 48" className="size-11 text-crimson sm:size-12">
                      <Glyph slug={slug} />
                    </svg>
                  </div>
                  <p className="display mt-1 text-[1.35rem] leading-none sm:text-[1.5rem]">{name}</p>
                  {note && <div aria-hidden className="my-2.5 border-t border-dashed border-ink/25" />}
                  {note && <p className="text-[0.82rem] leading-snug text-ink-soft">{note}</p>}
                </div>
              </div>
            </div>
          </figure>
        </div>

        {spec && spec.length > 0 && (
          <div className={`${t.deeper} relative z-10 shrink-0`}>
            {/* Gauge ticks along the top edge */}
            <div
              aria-hidden
              className="h-2 w-full opacity-40"
              style={{
                backgroundImage: `repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 12px), repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 60px)`,
                backgroundSize: "100% 40%, 100% 100%",
                backgroundRepeat: "no-repeat",
              }}
            />
            <dl data-spec className="shell page-grid gap-y-5 pb-5 pt-3 lg:pb-6">
              {spec.slice(0, 4).map((s, i) => (
                <div
                  key={s.label}
                  data-spec-cell
                  className={`col-span-2 flex flex-col-reverse justify-end sm:col-span-4 lg:col-span-3 lg:border-l lg:pl-5 lg:first:border-l-0 lg:first:pl-0 ${rule}`}
                >
                  <dt className={`mt-1.5 text-caption leading-snug ${t.sub}`}>{s.label}</dt>
                  <dd className="flex items-baseline gap-2.5">
                    <span aria-hidden className={`tabular text-[0.7rem] font-semibold ${t.sub} opacity-70`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="display block text-[clamp(1.5rem,2.1vw,2.1rem)] leading-none">{s.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
