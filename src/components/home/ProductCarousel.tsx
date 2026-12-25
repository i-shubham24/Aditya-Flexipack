"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { products } from "@/content/products";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Six product lines as a bento: two feature tiles over four, each a real plant photo carrying a solid slab in the
 * brand colours. On wide screens the four small slabs keep their summary folded until hover or focus.
 */
const TILES = [
  { span: "lg:col-span-7", tall: true, slab: "bg-crimson text-white", sub: "text-white/90", dot: "bg-white text-crimson" },
  { span: "lg:col-span-5", tall: true, slab: "bg-wine text-white", sub: "text-white/85", dot: "bg-crimson text-white" },
  { span: "lg:col-span-3", slab: "bg-blush text-wine", sub: "text-wine/85", dot: "bg-wine text-white" },
  { span: "lg:col-span-3", slab: "bg-white text-ink", sub: "text-ink-soft", dot: "bg-crimson text-white" },
  { span: "lg:col-span-3", slab: "bg-crimson-deep text-white", sub: "text-white/90", dot: "bg-white text-crimson-deep" },
  { span: "lg:col-span-3", slab: "bg-wine text-white", sub: "text-white/85", dot: "bg-blush text-wine" },
];

export function ProductCarousel() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-prod-head] > *", {
          y: 28,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
        });
        // Each tile opens upward like a pack being unsealed
        gsap.fromTo(
          "[data-tile]",
          { clipPath: "inset(18% 0% 0% 0% round 1.5rem)", y: 40 },
          {
            clipPath: "inset(0% 0% 0% 0% round 1.5rem)",
            y: 0,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.08,
            clearProps: "clipPath",
            scrollTrigger: { trigger: "[data-bento]", start: "top 82%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="products-title" className="py-[var(--section-y)]">
      <div data-prod-head className="shell grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id="products-title" className="display text-d1 lg:col-span-7">
          Our <span className="text-crimson">products</span>
        </h2>
        <div className="lg:col-span-5 lg:pb-2">
          <p className="max-w-[30rem] text-[1.1rem] leading-relaxed text-ink-soft">
            Six product lines for food, FMCG, pharma and more, each engineered for barrier, print and performance, and all made on
            one campus.
          </p>
        </div>
      </div>

      <ul data-bento className="shell mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-14 lg:grid-cols-12">
        {products.map((p, i) => {
          const t = TILES[i % TILES.length];
          return (
            <li key={p.slug} data-tile className={`${t.span} ${i < 2 ? "sm:col-span-2" : ""}`}>
              <Link
                href={`/products/${p.slug}/`}
                className={`group relative flex overflow-clip rounded-[var(--radius-2xl)] bg-wine ${
                  t.tall ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-[clamp(26rem,36vw,34rem)]" : "aspect-[4/3] lg:aspect-auto lg:h-[clamp(22rem,28vw,27rem)]"
                }`}
              >
                <Image
                  src={p.photo.src}
                  alt={p.photo.alt}
                  fill
                  sizes={t.tall ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]"
                />
                <span className="display tabular absolute left-4 top-3 text-[1.05rem] text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.45)] sm:left-5 sm:top-4">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* The slab: name always, summary always on big tiles and small screens, folded on small tiles at lg */}
                <span
                  className={`absolute inset-x-2 bottom-2 flex flex-col rounded-[calc(var(--radius-2xl)-0.4rem)] p-4 transition-[translate] duration-500 ease-[var(--ease-out-expo)] sm:inset-x-3 sm:bottom-3 sm:p-5 ${t.slab} ${
                    t.tall ? "lg:right-auto lg:w-[min(30rem,80%)] lg:p-6" : ""
                  }`}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className={`display ${t.tall ? "text-d3" : "text-d4"}`}>{p.name}</span>
                    <span
                      aria-hidden
                      className={`grid size-11 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-back)] group-hover:rotate-45 ${t.dot}`}
                    >
                      <ArrowUpRight className="size-5" strokeWidth={2.2} />
                    </span>
                  </span>
                  <span
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] ${
                      t.tall ? "grid-rows-[1fr]" : "grid-rows-[1fr] lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-visible:grid-rows-[1fr] lg:group-focus-visible:opacity-100"
                    }`}
                  >
                    <span className="overflow-hidden">
                      <span className={`block pt-2 text-[0.98rem] leading-snug ${t.sub}`}>{p.summary}</span>
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
