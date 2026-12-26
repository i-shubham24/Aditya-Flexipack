"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ButtonLink } from "@/components/ui/Button";
import { afterLoader } from "@/components/layout/Loader";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The original site's headline, set as two lines: the promise, then who it is for.
const LINES = [
  { words: ["Packaging", "that", "powers", "performance."], tone: "text-white" },
  { words: ["For", "India\u2019s", "leading", "brands."], tone: "text-blush" },
];

/**
 * Branded pouch layers positioned across the stage, cut from the original site's pouch render and upscaled 4x.
 * Depth sets scroll speed and bob height; spin is the entrance turn; sheen marks the pouches that catch the light.
 * The cookies are sharp studio cut-outs in three views (top, tilted, edge-on), reused at different turns.
 * The cluster render has two soft cookies baked in, so `covers` lays sharp ones exactly over them (in % of the
 * cluster image) and they move with it.
 */
type Layer = {
  src: string; w: number; h: number; left: number; top: number; width: number; depth: number; spin: number;
  sheen?: boolean; covers?: { left: number; top: number; width: number; turn: number }[];
};
const LAYERS: Layer[] = [
  { src: "green", w: 488, h: 648, left: 38.04, top: 14.92, width: 19.58, depth: 0.6, spin: -8, sheen: true },
  { src: "magenta", w: 664, h: 888, left: 62.12, top: 24.59, width: 26.65, depth: 0.85, spin: 7, sheen: true },
  {
    src: "cluster", w: 1428, h: 1172, left: 8.35, top: 35.74, width: 57.3, depth: 1, spin: -5, sheen: true,
    covers: [
      { left: 50.98, top: 52.56, width: 17.51, turn: 24 },
      { left: 67.58, top: 81.06, width: 12.04, turn: -40 },
    ],
  },
  { src: "cookie-top", w: 300, h: 303, left: 79.13, top: 66.03, width: 8.67, depth: 1.7, spin: 70 },
  { src: "cookie-tilt", w: 300, h: 233, left: 52.65, top: 41.32, width: 8.67, depth: 1.5, spin: -60 },
  { src: "cookie-edge", w: 300, h: 107, left: 10.26, top: 32.85, width: 10, depth: 1.9, spin: 90 },
  { src: "cookie-tilt", w: 300, h: 233, left: 7.54, top: 57.01, width: 4.65, depth: 2.2, spin: -120 },
  { src: "cookie-top", w: 300, h: 303, left: 66.61, top: 62.6, width: 4.49, depth: 2, spin: 110 },
  { src: "cookie-tilt", w: 300, h: 233, left: 89.09, top: 29.78, width: 3.85, depth: 2.4, spin: -90 },
];

/** Tonal contour layers in the logo's crimson; they drift slowly on their own (CSS) and part on scroll (GSAP). */
function Contours() {
  return (
    <svg aria-hidden viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <g data-contour>
        <path className="hero-drift [--drift:-2.5%] [--dur:17s]" d="M640 800 C 610 640, 520 560, 600 430 S 860 300, 900 170 S 1080 -20, 1200 40 V800 Z" fill="#dc1a20" />
      </g>
      <g data-contour>
        <path className="hero-drift [--drift:3%] [--dur:13s]" d="M760 800 C 720 680, 680 600, 760 500 S 960 420, 1010 300 S 1150 160, 1200 190 V800 Z" fill="#e8302c" />
      </g>
      <g data-contour>
        <path className="hero-drift [--drift:-3.5%] [--dur:15s]" d="M0 800 C 80 740, 190 760, 250 700 S 330 600, 420 640 S 520 760, 560 800 Z" fill="#b80b15" />
      </g>
    </svg>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Built paused so the start state paints at once, then played when the loader hands over.
        // Each tween owns its element: words rise inside their masks, pouches pop on [data-pop],
        // the CSS bob runs on [data-float] and scroll parallax moves [data-layer].
        const intro = gsap.timeline({ paused: true, delay: 0.05 });
        intro
          .fromTo("[data-word]", { yPercent: 110 }, { yPercent: 0, autoAlpha: 1, duration: 1, ease: "expo.out", stagger: 0.05 }, 0)
          .from(
            "[data-pop]",
            {
              scale: 0.8,
              y: (_i, t) => 50 * Number((t as HTMLElement).dataset.depth || 1),
              rotate: (_i, t) => Number((t as HTMLElement).dataset.spin || 0) * 0.6,
              autoAlpha: 0,
              duration: 1.2,
              ease: "expo.out",
              stagger: 0.05,
            },
            0.15,
          )
          .fromTo("[data-hero-fade]", { y: 18 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.08 }, 0.45);

        const release = afterLoader(() => intro.play());
        const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: 1.2 };

        gsap.to("[data-contour]", { yPercent: (i) => [-8, -14, 10][i], ease: "none", scrollTrigger: scrub });
        return release;
      });
      // Pouch parallax only where the pouches sit beside the copy; on phones and tablets they sit under the
      // buttons, and drifting up would run them into the buttons.
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: 1.2 };
        gsap.utils.toArray<HTMLElement>("[data-layer]").forEach((layer) => {
          const depth = Number(layer.dataset.depth || 1);
          gsap.to(layer, { y: -52 * depth, x: (depth - 1) * 20, ease: "none", scrollTrigger: scrub });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-hero="dark" aria-labelledby="hero-title" className="relative lg:h-[100svh] lg:min-h-[660px]">
      {/* Full bleed, edge to edge and up under the header, rounded only where it meets the page */}
      <div className="relative overflow-clip rounded-b-[var(--radius-2xl)] bg-crimson text-white lg:h-full">
        <Contours />
        <div className="shell relative z-10 flex flex-col pb-4 pt-[calc(var(--header-h)+1.75rem)] sm:pb-6 sm:pt-[calc(var(--header-h)+3rem)] lg:h-full lg:justify-center lg:pb-0 lg:pt-[var(--header-h)]">
          <div className="max-w-[min(46rem,100%)] lg:max-w-[min(46rem,50vw)]">
            <h1 id="hero-title" className="display text-[clamp(2.35rem,5.4vw,5.9rem)] leading-[0.94]">
              {LINES.map((line) => (
                <span key={line.words[0]} className={`block ${line.tone}`}>
                  {line.words[0] === "For" && <span className="sr-only"> </span>}
                  {line.words.map((w, i) => (
                    // Real spaces between the masks keep the heading readable as words to screen readers and search.
                    // The mask leaves room below the baseline so descenders are never cut.
                    <Fragment key={w}>
                      {i > 0 && " "}
                      <span className="-mb-[0.12em] inline-block overflow-clip pb-[0.12em] align-top">
                        <span data-word className="inline-block">
                          {w}
                        </span>
                      </span>
                    </Fragment>
                  ))}
                </span>
              ))}
            </h1>
            <p data-hero-fade className="mt-5 max-w-[24rem] text-[clamp(1rem,1.25vw,1.15rem)] leading-relaxed text-white/90 sm:mt-7 sm:max-w-[34rem]">
              At <strong className="font-semibold text-white">Aditya Flexipack</strong>, we don&apos;t just manufacture packaging. We
              engineer solutions that shape the future of sustainable flexible packaging.
            </p>
            <div data-hero-fade className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:mt-9">
              <ButtonLink href="/products/" tone="white">
                Explore solutions
              </ButtonLink>
              <Link
                href="/packaging-partnership/"
                className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/50 underline-offset-4 transition-colors hover:decoration-white"
              >
                Partner with us
              </Link>
            </div>
          </div>
        </div>

        {/* Floating branded pouches and cookies: under the buttons, centred and near full width on phones and
            tablets; beside the copy on desktop */}
        <div
          data-stage
          className="pointer-events-none relative mx-auto -mt-[6%] mb-6 aspect-[623/610] w-[min(calc(100%-2rem),34rem)] sm:mb-10 lg:absolute lg:right-[3.5%] lg:top-1/2 lg:mx-0 lg:mt-0 lg:mb-0 lg:w-[min(46vw,44rem)] lg:-translate-y-1/2"
        >
          {LAYERS.map((l, i) => (
            <div
              key={`${l.src}-${i}`}
              data-layer
              data-depth={l.depth}
              className="absolute"
              style={{ left: `${l.left}%`, top: `${l.top}%`, width: `${l.width}%` }}
            >
              <div
                className="hero-bob"
                style={{ ["--bob" as string]: `${l.depth > 1.2 ? -10 : -6}px`, ["--bob-dur" as string]: `${3 + (i % 4) * 0.5}s`, ["--bob-delay" as string]: `${-i * 0.7}s` }}
              >
                <div data-pop data-depth={l.depth} data-spin={l.spin} className="relative">
                  <Image
                    src={`/media/packs/${l.src}.webp`}
                    alt={l.src === "cluster" ? "Printed stand-up pouches carrying the Aditya Flexipack mark" : ""}
                    width={l.w}
                    height={l.h}
                    priority={!l.src.startsWith("cookie")}
                    unoptimized
                    className="h-auto w-full drop-shadow-[0_24px_30px_rgb(74_9_18/0.35)]"
                  />
                  {/* A soft band of light sweeps across the printed film now and then, clipped to the pouch outline */}
                  {l.sheen && (
                    <span
                      aria-hidden
                      className="hero-sheen absolute inset-0"
                      style={{
                        maskImage: `url(/media/packs/${l.src}.webp)`,
                        WebkitMaskImage: `url(/media/packs/${l.src}.webp)`,
                        ["--sheen-delay" as string]: `${1.6 + i * 0.45}s`,
                      }}
                    />
                  )}
                  {l.covers?.map((c) => (
                    <Image
                      key={c.left}
                      src="/media/packs/cookie-top.webp"
                      alt=""
                      width={300}
                      height={303}
                      unoptimized
                      className="absolute h-auto"
                      style={{ left: `${c.left}%`, top: `${c.top}%`, width: `${c.width}%`, rotate: `${c.turn}deg` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
