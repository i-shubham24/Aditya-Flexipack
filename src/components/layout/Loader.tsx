"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";
import { AF } from "@/components/ui/Logo";

// Sections that open with an entrance (the hero) wait for the loader to clear first. The loader in turn holds
// its exit until the hero has registered here, so it never opens onto a hero whose entrance has not loaded yet.
let done = false;
const waiting = new Set<() => void>();
let onWaiter: (() => void) | null = null;

export function afterLoader(cb: () => void) {
  if (done) {
    cb();
    return () => {};
  }
  waiting.add(cb);
  onWaiter?.();
  return () => {
    waiting.delete(cb);
  };
}

function finish() {
  done = true;
  waiting.forEach((cb) => cb());
  waiting.clear();
}

/**
 * Four overlapping blobs, one per corner, each reaching well past the middle so together they cover the screen.
 * Each sits in its own SVG so the shrink runs as a compositor transform; origin is the blob's outer corner.
 */
const BLOBS = [
  { d: "M-12 -12 H 70 C 74 10, 60 18, 66 34 S 74 60, 58 66 C 44 72, 36 60, 22 68 S -6 76, -12 66 Z", origin: "-12% -12%", turn: "-14deg" },
  { d: "M112 -12 V 64 C 92 70, 84 56, 70 62 S 40 70, 36 54 C 32 40, 46 30, 38 16 S 30 -6, 34 -12 Z", origin: "112% -12%", turn: "12deg" },
  { d: "M112 112 H 34 C 30 92, 44 84, 38 70 S 30 44, 46 38 C 60 32, 68 44, 82 36 S 106 28, 112 36 Z", origin: "112% 112%", turn: "-10deg" },
  { d: "M-12 112 V 38 C 10 30, 18 46, 32 40 S 60 30, 64 46 C 68 60, 54 70, 62 84 S 70 106, 66 112 Z", origin: "-12% 112%", turn: "16deg" },
];

// When the pouches are sealed and the mark is in place (ms from first paint): the earliest the exit may start.
const SEALED = 2200;
// How long to hold the sealed pouches for the hero before opening anyway (ms after this script runs).
const GIVE_UP = 8000;

type Pouch = { key: string; w: number; h: number; d: string; detail: ReactNode; cap?: boolean; label?: boolean };

/** The three packs the original site's loader fills: a zip stand-up pouch, a pillow bag and a spout pouch. */
const POUCHES: Pouch[] = [
  {
    key: "zip",
    w: 160,
    h: 220,
    d: "M6 0 H154 Q160 0 160 6 V200 Q160 214 146 216 Q80 222 14 216 Q0 214 0 200 V6 Q0 0 6 0 Z",
    detail: (
      <>
        <path d="M0 26 H160" strokeDasharray="5 4" />
        <path d="M12 198 Q80 208 148 198" />
      </>
    ),
  },
  {
    key: "pillow",
    w: 150,
    h: 232,
    d: "M0 0 H150 V22 Q142 116 150 210 V232 H0 V210 Q8 116 0 22 Z",
    label: true,
    detail: (
      <>
        <path d="M0 22 H150 M0 210 H150" />
        <path
          opacity={0.6}
          d="M5 5 V17 M15 5 V17 M25 5 V17 M35 5 V17 M45 5 V17 M55 5 V17 M65 5 V17 M75 5 V17 M85 5 V17 M95 5 V17 M105 5 V17 M115 5 V17 M125 5 V17 M135 5 V17 M145 5 V17 M5 215 V227 M15 215 V227 M25 215 V227 M35 215 V227 M45 215 V227 M55 215 V227 M65 215 V227 M75 215 V227 M85 215 V227 M95 215 V227 M105 215 V227 M115 215 V227 M125 215 V227 M135 215 V227 M145 215 V227"
        />
      </>
    ),
  },
  {
    key: "spout",
    w: 150,
    h: 224,
    d: "M10 40 H100 L134 18 Q144 12 148 24 V210 Q148 224 134 224 H14 Q0 224 0 210 V50 Q0 40 10 40 Z",
    cap: true,
    detail: <path d="M12 206 Q74 214 136 206" />,
  },
];
const ROW = 520;

function mask(p: Pouch): CSSProperties {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${p.w} ${p.h}' preserveAspectRatio='none'><path d='${p.d}'/></svg>`;
  const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  return { maskImage: url, WebkitMaskImage: url, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" };
}

/**
 * Opens the home page only: three empty pouches are traced in crimson, fill from the bottom one after another,
 * are sealed, and the centre pack takes the AF mark. The white field then breaks into four blobs that shrink
 * back to the corners, letting the hero through.
 * Timed in CSS so it plays from the first paint and always clears, however late the scripts arrive. Every moving
 * part is an HTML layer that only moves, scales or fades, so the GPU runs it while the page is still loading.
 * An inline script in the layout hides it on every other page and for reduced motion.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || document.documentElement.hasAttribute("data-noloader")) {
      finish();
      return;
    }
    // The pouches play on the CSS clock from first paint. The exit waits until the hero's entrance is loaded and
    // registered (or a few seconds, in case it never does) and the pouches have sealed, whichever comes later.
    window.__lenis?.stop();
    const timers: number[] = [];
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      onWaiter = null;
      const bar = el.querySelector(".ld-bar")?.getAnimations()[0];
      const wait = Math.max(0, SEALED - Number(bar?.currentTime ?? SEALED));
      timers.push(
        window.setTimeout(() => el.setAttribute("data-loader-go", ""), wait),
        window.setTimeout(() => {
          window.__lenis?.start();
          finish();
        }, wait + 300),
        window.setTimeout(() => {
          el.hidden = true;
        }, wait + 1400),
      );
    };
    if (waiting.size > 0) start();
    else {
      onWaiter = start;
      timers.push(window.setTimeout(start, GIVE_UP));
    }
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      onWaiter = null;
      window.__lenis?.start();
    };
  }, []);

  return (
    <div ref={root} data-loader aria-hidden className="loader fixed inset-0 z-[80] overflow-hidden">
      <div className="loader-field absolute inset-0 bg-paper" />
      {BLOBS.map((b, i) => (
        <svg
          key={b.origin}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="loader-blob absolute inset-0 h-full w-full overflow-visible"
          style={{ transformOrigin: b.origin, ["--i" as string]: i, ["--turn" as string]: b.turn }}
        >
          <path d={b.d} fill="#ffffff" />
        </svg>
      ))}
      <div className="loader-stage relative grid h-full place-content-center justify-items-center gap-7">
        <div className="flex w-[min(78vw,30rem)] items-end justify-between">
          {POUCHES.map((p, i) => (
            <div
              key={p.key}
              className="relative"
              style={{ width: `${(p.w / ROW) * 100}%`, aspectRatio: `${p.w} / ${p.h}`, ["--i" as string]: i }}
            >
              <div className="absolute inset-0 overflow-hidden" style={mask(p)}>
                <div className="ld-fill absolute inset-x-0 -top-2 bottom-0 bg-crimson">
                  <div className="ld-crest absolute -top-2 left-0 h-3 w-[200%]" />
                </div>
                <div className="ld-seal absolute inset-x-0 top-0 h-[6%] bg-crimson-deep" />
              </div>
              <div className="ld-wipe absolute -inset-1 overflow-hidden">
                <div className="ld-wipe-in absolute inset-1">
                  <svg viewBox={`0 0 ${p.w} ${p.h}`} className="h-full w-full overflow-visible">
                    <path d={p.d} fill="none" stroke="#d0101b" strokeWidth="2.4" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <svg viewBox={`0 0 ${p.w} ${p.h}`} className="ld-detail absolute inset-0 h-full w-full overflow-visible">
                <g fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.6">
                  {p.detail}
                </g>
                {p.cap && (
                  <g fill="#a50d15">
                    <rect x="124" y="0" width="16" height="16" rx="2" transform="rotate(-32 132 8)" />
                    <rect x="120" y="-14" width="24" height="12" rx="3" transform="rotate(-32 132 -8)" />
                  </g>
                )}
              </svg>
              {p.label && (
                <div className="ld-label absolute top-[44%] left-1/2 grid aspect-square w-[51%] place-items-center rounded-full bg-paper">
                  <svg viewBox="-2 -1 52 54" className="w-[66%]">
                    <ellipse fill="#d0101b" cx="23.72" cy="25.53" rx="25.33" ry="16.96" transform="rotate(116.89 23.72 25.53)" />
                    <path fillRule="evenodd" fill="#ffffff" d={AF} />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="ld-tagline text-[0.8rem] font-semibold tracking-[0.32em] text-crimson">QUALITY IS OUR IDENTITY</p>
        <div className="h-[3px] w-40 overflow-hidden rounded-full bg-[#f3e3e0]">
          <div className="ld-bar h-full w-full rounded-full bg-crimson" />
        </div>
      </div>
    </div>
  );
}
