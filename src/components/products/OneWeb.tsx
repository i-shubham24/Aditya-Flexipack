"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { products, type ProductSlug } from "@/content/products";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** One real photograph per line, the widest and sharpest we have of each. */
const COVERS: Record<ProductSlug, { src: string; alt: string }> = {
  laminates: { src: "/media/old/home/photo-printed-film-rolls-on-shafts.webp", alt: "Printed laminate rolls on shafts at the plant" },
  pouches: { src: "/media/old/products-pouches/photo-pouch-range-autumn.webp", alt: "White, silver foil and kraft pouches on a round wooden stand" },
  films: { src: "/media/process/metallised-rolls.webp", alt: "Metallised film rolls turning on a slitter rewinder shaft" },
  inks: { src: "/media/old/products-inks/photo-ink-pots-printing-unit.webp", alt: "Blue, red and yellow ink pots in the inking unit of a press" },
  cylinders: { src: "/media/old/products-cylinders/photo-cylinders-printed-film-close.webp", alt: "Chrome gravure cylinders carrying printed film" },
  polybags: { src: "/media/old/products-polybags/photo-polybag-film-roll.webp", alt: "A large wound roll of clear polyethylene film" },
};

/**
 * One web, six products. A single film web runs down the page over six rollers, one per product line, and draws
 * itself as the reader scrolls; each roller lights as its product reaches the middle of the screen. Rows alternate
 * photo and copy either side of the web. The HTML holds every row in full; the web is decoration.
 */
export function OneWeb() {
  const root = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [d, setD] = useState("");
  const [box, setBox] = useState({ w: 1, h: 1 });

  // Thread the web through each roller, in the list's own pixels, swinging gently between them.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const build = () => {
      const b = el.getBoundingClientRect();
      const pts = [...el.querySelectorAll<HTMLElement>("[data-web-roller]")]
        .filter((r) => r.offsetWidth > 0)
        .map((r) => {
          const rb = r.getBoundingClientRect();
          return { x: rb.left - b.left + rb.width / 2, y: rb.top - b.top + rb.height / 2 };
        });
      setBox({ w: b.width, h: b.height });
      if (pts.length < 2) {
        setD("");
        return;
      }
      const swing = Math.min(90, b.width * 0.06);
      let p = `M ${pts[0].x} 0 L ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const c = pts[i];
        const dx = i % 2 ? swing : -swing;
        const third = (c.y - a.y) / 3;
        p += ` C ${a.x + dx} ${a.y + third}, ${c.x + dx} ${c.y - third}, ${c.x} ${c.y}`;
      }
      const last = pts[pts.length - 1];
      p += ` L ${last.x} ${b.height}`;
      setD(p);
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const p = path.current;
        if (p && d) {
          const len = p.getTotalLength();
          gsap.fromTo(
            p,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 65%", end: "bottom 65%", scrub: 0.5 } },
          );
        }
        gsap.utils.toArray<HTMLElement>("[data-web-row]").forEach((row) => {
          gsap.from(row.querySelectorAll("[data-web-in]"), {
            y: 28,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: row, start: "top 80%", once: true },
          });
        });
      });
      // Rollers light as their row crosses the middle of the screen (a class toggle, never a tween).
      gsap.utils.toArray<HTMLElement>("[data-web-row]").forEach((row) => {
        ScrollTrigger.create({ trigger: row, start: "top 55%", end: "bottom 55%", toggleClass: { targets: row, className: "is-on" } });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [d] },
  );

  return (
    <section aria-labelledby="web-title" className="py-[var(--section-y)]">
      <div className="shell page-grid gap-y-6">
        <h2 id="web-title" className="display col-span-full text-d1 text-wine lg:col-[1/8]">
          One web, <span className="text-crimson">six products</span>
        </h2>
        <p className="col-span-full max-w-[30rem] text-lead text-ink-soft lg:col-[9/13] lg:self-end">
          Every line starts as film on our own campus. Follow the web from laminates through to polybags.
        </p>
      </div>

      <div ref={root} className="shell relative mt-[var(--stack)] lg:mt-24">
        {/* The web: drawn behind the rows on wide screens */}
        <svg aria-hidden viewBox={`0 0 ${box.w} ${box.h}`} className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block">
          {d && (
            <>
              <path d={d} fill="none" stroke="var(--color-crimson-wash)" strokeWidth="14" strokeLinecap="round" />
              <path ref={path} d={d} fill="none" stroke="var(--color-crimson)" strokeWidth="14" strokeLinecap="round" />
            </>
          )}
        </svg>

        <ol className="relative grid gap-16 lg:gap-28">
          {products.map((p, i) => {
            const flip = i % 2 === 1;
            const cover = COVERS[p.slug];
            return (
              <li key={p.slug} data-web-row className="group page-grid items-center gap-y-6">
                <div data-web-in className={`col-span-full lg:col-span-5 ${flip ? "lg:order-3" : ""}`}>
                  <Link href={`/products/${p.slug}/`} tabIndex={-1} aria-hidden className="block overflow-hidden rounded-[var(--radius-2xl)]">
                    <Image
                      src={cover.src}
                      alt=""
                      width={1200}
                      height={900}
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] hover:scale-[1.04]"
                    />
                  </Link>
                </div>

                <div className="relative hidden h-full lg:order-2 lg:col-span-2 lg:grid lg:place-items-center">
                  <span
                    data-web-roller
                    aria-hidden
                    className="grid size-14 place-items-center rounded-full bg-white ring-[6px] ring-crimson-wash transition-colors duration-300 group-[.is-on]:bg-crimson group-[.is-on]:ring-blush"
                  >
                    <span className="tabular text-[0.85rem] font-bold text-crimson transition-colors duration-300 group-[.is-on]:text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                </div>

                <div data-web-in className={`col-span-full lg:col-span-5 ${flip ? "lg:order-1" : "lg:order-3"}`}>
                  <p className="tabular text-caption font-semibold text-crimson lg:hidden">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="display text-d2 text-wine">{p.name}</h3>
                  <p className="mt-4 max-w-[30rem] text-lead text-ink-soft">{p.summary}</p>
                  <dl className="mt-6 grid max-w-[30rem] grid-cols-2 gap-x-6 gap-y-4">
                    {p.glance.slice(0, 2).map((g) => (
                      <div key={g.label}>
                        <dt className="sr-only">{g.label}</dt>
                        <dd>
                          <span className="display block text-d4 text-crimson">{g.value}</span>
                          <span className="mt-1 block text-small leading-snug text-ink-soft">{g.label}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    href={`/products/${p.slug}/`}
                    className="group/l mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-crimson underline decoration-crimson/30 underline-offset-4 transition-colors hover:decoration-crimson"
                  >
                    Explore {p.name.toLowerCase()}
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/l:translate-x-0.5" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
