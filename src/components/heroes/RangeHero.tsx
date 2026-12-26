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
 * Product-line opener, one family for all six lines and set like the home hero: the brand field with soft contour
 * shapes, the range index across the top, the product name in large type beside one real photograph of the line,
 * and four key facts along the foot. Only the photograph and the facts change from product to product.
 */
export function RangeHero({
  slug,
  name,
  lead,
  tone,
  photo,
  spec,
  actions,
  range,
}: {
  slug: ProductSlug;
  name: string;
  /** Kept for callers; the hero no longer shows a note card. */
  note?: string;
  lead?: ReactNode;
  tone: Tone;
  photo: { src: string; alt: string; cutout?: boolean };
  spec?: { label: string; value: string }[];
  actions?: ReactNode;
  range: { slug: ProductSlug; name: string }[];
}) {
  const root = useRef<HTMLElement>(null);
  const t = TONES[tone];
  const at = Math.max(0, range.findIndex((r) => r.slug === slug));
  const no = String(at + 1).padStart(2, "0");
  const of = String(range.length).padStart(2, "0");

  useHeroIntro(root, (tl) => {
    tl.fromTo(
      "[data-range-photo]",
      { autoAlpha: 1, clipPath: "inset(8% 0% 8% 12% round 1.5rem)" },
      { clipPath: "inset(0% 0% 0% 0% round 1.5rem)", duration: 1.2, ease: "expo.out", clearProps: "clipPath" },
      0.1,
    )
      .from("[data-photo-inner]", { scale: 1.12, duration: 1.6, ease: "power3.out" }, 0.1)
      .from("[data-spec-cell]", { y: 16, autoAlpha: 0, duration: 0.6, ease: "power3.out", stagger: 0.06 }, 0.6)
      .from("[data-index]", { y: -8, autoAlpha: 0, duration: 0.5, ease: "power3.out", stagger: 0.03 }, 0.3);
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-photo-drift]", { yPercent: 8, ease: "none", scrollTrigger: st });
        gsap.to("[data-range-contour]", { yPercent: (i) => [-6, 8][i] ?? 0, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-hero={t.dark ? "dark" : "light"} aria-labelledby="page-title" className="hero-h">
      <div className={`relative flex h-full flex-col overflow-clip rounded-b-[var(--radius-2xl)] ${t.bg} ${t.ink}`}>
        {/* Soft contour shapes in the field's own deeper shade, as on the home hero */}
        <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full">
          <path data-range-contour d="M760 900 C 720 760, 640 640, 760 520 S 1080 380, 1160 220 S 1360 40, 1440 80 V900 Z" fill={t.contour} />
          <path data-range-contour d="M0 900 C 120 820, 240 850, 330 770 S 470 660, 600 720 S 720 860, 760 900 Z" fill={t.contour} opacity={0.7} />
        </svg>

        {/* Where this product sits in the range */}
        <nav aria-label="Product range" className="shell relative z-10 mt-[var(--header-h)] flex items-center justify-between gap-6 pt-3">
          <p data-index className={`hidden text-caption font-semibold sm:block ${t.sub}`}>
            <Link href="/products/" className="underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current">
              Products
            </Link>
            <span aria-hidden className="mx-2 opacity-60">
              /
            </span>
            <span className="tabular">
              {no} of {of}
            </span>
          </p>
          <ol className="-mx-2 flex min-w-0 flex-1 snap-x items-center gap-1 overflow-x-auto [scrollbar-width:none] sm:flex-none sm:justify-end">
            {range.map((r) => {
              const here = r.slug === slug;
              return (
                <li key={r.slug} data-index className="shrink-0 snap-start">
                  <Link
                    href={`/products/${r.slug}/`}
                    aria-current={here ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-[var(--radius-sm)] px-3 text-caption font-semibold transition-colors duration-200 ${
                      here
                        ? t.dark
                          ? "bg-white text-ink"
                          : "bg-ink text-white"
                        : t.dark
                          ? "text-white/75 hover:bg-white/10 hover:text-white"
                          : "text-ink-soft hover:bg-ink/5 hover:text-ink"
                    }`}
                  >
                    {r.name}
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="shell page-grid relative z-10 flex-1 content-center items-center gap-y-8 py-[clamp(1.5rem,4svh,3rem)]">
          <div className="col-span-full lg:col-[1/7]">
            <h1 id="page-title" data-hero-title className="display text-[clamp(3.4rem,8vw,8rem)] leading-[0.88]">
              {name}
            </h1>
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

          <figure className="col-span-full lg:col-[7/13]">
            <div
              data-range-photo
              className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-2xl)] sm:aspect-[16/10] lg:aspect-auto lg:h-[min(56svh,34rem)]"
            >
              <div data-photo-drift className="absolute inset-x-0 -top-[6%] h-[112%]">
                <div data-photo-inner className="relative h-full w-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className={
                      photo.cutout
                        ? "object-contain object-bottom p-[4%] drop-shadow-[0_14px_14px_rgb(74_9_18/0.3)]"
                        : "object-cover"
                    }
                  />
                </div>
              </div>
            </div>
          </figure>
        </div>

        {spec && spec.length > 0 && (
          <div className={`${t.deeper} relative z-10 shrink-0`}>
            <dl className="shell page-grid gap-y-5 py-5 lg:py-6">
              {spec.slice(0, 4).map((s) => (
                <div key={s.label} data-spec-cell className="col-span-2 flex flex-col-reverse justify-end sm:col-span-4 lg:col-span-3">
                  <dt className={`mt-1.5 text-caption leading-snug ${t.sub}`}>{s.label}</dt>
                  <dd className="display text-[clamp(1.5rem,2.1vw,2.1rem)] leading-none">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
