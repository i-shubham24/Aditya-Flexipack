"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { useHeroIntro } from "@/components/heroes/useHeroIntro";
import { facts } from "@/content/site";

const PROOF = [
  { value: facts.years.value, label: "Years in flexible packaging" },
  { value: facts.capacity.value, unit: "MT", label: "Laminates per month" },
  { value: facts.team.value, label: "Skilled professionals" },
  { value: "BRCGS", unit: "Grade A", label: "HACCP and SEDEX audited" },
];

/**
 * The seven stages the lead names, in the order a pack is made. Each is one layer of the stack, with a swatch
 * of its own material: clear film, vapour-laid aluminium, copper, process inks, the printed web, the laminate's
 * plies and the finished silver pouch.
 */
const STAGES = [
  {
    name: "Film",
    line: "Blown and cast film lines",
    swatch: "bg-[linear-gradient(90deg,#f4f8fc,#c9d7e4_60%,#eef3f8)]",
    photo: { src: "/media/old/products-films/photo-clear-film-roll-on-machine.webp", alt: "A wound roll of clear film on its machine at the Aditya Flexipack plant" },
  },
  {
    name: "Metallising",
    line: "Aluminium laid on film under vacuum",
    swatch: "metal-swatch",
    photo: { src: "/media/process/metallised-rolls.webp", alt: "Metallised film rolls turning on a slitter rewinder shaft" },
  },
  {
    name: "Cylinders",
    line: "Gravure cylinders engraved in house",
    swatch: "bg-[linear-gradient(90deg,#8a4b22,#e8a878_45%,#b87333)]",
    photo: { src: "/media/process/cylinder-tall.webp", alt: "Gravure cylinders carrying printed film on a press" },
  },
  {
    name: "Inks",
    line: "Formulated by our sister concern",
    swatch: "bg-[linear-gradient(90deg,#00a0e3,#e5007e_50%,#ffe100)]",
    photo: { src: "/media/process/ink-swirl.webp", alt: "Blue ink swirled with yellow by a stirring rod" },
  },
  {
    name: "Printing",
    line: "High-speed rotogravure",
    swatch: "bg-crimson-light",
    photo: { src: "/media/process/cylinder-print.webp", alt: "Printed film running over the rollers of a rotogravure line at the Aditya Flexipack plant" },
  },
  {
    name: "Lamination",
    line: "Barrier and sealant plies bonded",
    swatch: "bg-[repeating-linear-gradient(180deg,#eceef1_0_2px,#ce0000_2px_4px,#8b9198_4px_6px)]",
    photo: { src: "/media/process/laminate-roll.webp", alt: "Clear laminate film wound round a roller" },
  },
  {
    name: "Pouching",
    line: "Stand-up, shaped and seal pouches",
    swatch: "bg-[linear-gradient(90deg,#c6cbd1,#f4f5f7_50%,#a9afb7)]",
    photo: { src: "/media/process/foil-pouches.webp", alt: "Silver foil stand-up pouches with zip closures" },
  },
] as const;

const DWELL = 4600;

/**
 * Home hero, "Every layer": the statement on the left, and on the right the seven in-house stages as the plies
 * of one laminate. Each ply is a button with its material's swatch; the frame shows that stage at the plant, the
 * next photo laid over the last from below like a new ply. The stack steps on by itself (with a visible timer and
 * a pause button) only while the hero is on screen and motion is allowed. It opens on Printing, the stage a buyer pictures first; the HTML holds that frame, finished.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [at, setAt] = useState(4);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [auto, setAuto] = useState(false);
  const [seen, setSeen] = useState(true);

  useHeroIntro(root, (tl) => {
    tl.fromTo(
      "[data-hero-photo]",
      { autoAlpha: 1, clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut" },
      0.1,
    )
      .from("[data-ply]", { x: -24, autoAlpha: 0, duration: 0.55, ease: "power3.out", stagger: 0.06 }, 0.35);
    // The figures count up as part of the entrance (not on scroll: they are already on screen). Each keeps its
    // final width while counting, and the HTML always holds the final value.
    root.current?.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
      const value = el.dataset.count ?? "";
      const m = value.match(/^(\D*)(\d[\d,]*)(.*)$/);
      if (!m) return;
      const [, pre, num, post] = m;
      const target = parseFloat(num.replace(/,/g, ""));
      const fmt = (n: number) => pre + Math.round(n).toLocaleString("en-US", { useGrouping: num.includes(",") }) + post;
      const o = { n: 0 };
      tl.to(
        o,
        {
          n: target,
          duration: 1.4,
          ease: "power2.out",
          onStart: () => {
            el.style.minWidth = `${el.getBoundingClientRect().width}px`;
          },
          onUpdate: () => {
            el.textContent = fmt(o.n);
          },
          onComplete: () => {
            el.textContent = value;
            el.style.minWidth = "";
          },
        },
        0.6,
      );
    });
  });

  // Autoplay only for visitors who allow motion, and only while the hero is in view.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setAuto(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    if (root.current) io.observe(root.current);
    return () => {
      mq.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);

  const running = auto && seen && !paused && !held;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => go((at + 1) % STAGES.length), DWELL);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, at]);

  function go(i: number) {
    if (i === at) return;
    setPrev(at);
    setAt(i);
  }

  const s = STAGES[at];
  const no = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <section ref={root} data-hero="dark" aria-labelledby="hero-title" className="relative">
      <div className="relative overflow-clip rounded-b-[var(--radius-2xl)] bg-press text-white">
        <div className="shell relative grid min-h-[min(100svh,62rem)] gap-10 pb-8 pt-[calc(var(--header-h)+2rem)] lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:gap-x-6 lg:gap-y-8 lg:pb-10 lg:pt-[calc(var(--header-h)+2.5rem)]">
          {/* Statement */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-4">
            <p data-hero-fade className="eyebrow flex items-center gap-3 text-crimson-light">
              <span aria-hidden className="h-px w-8 bg-current" />
              Flexible packaging manufacturer<span className="hidden sm:inline">&nbsp;· Kanpur, India</span>
            </p>
            <h1 id="hero-title" data-hero-title className="display mt-6 text-[clamp(2.7rem,5.9vw,6.1rem)] leading-[0.93]">
              Flexible packaging for India&apos;s leading{" "}
              <span className="text-crimson-light">FMCG brands.</span>
            </h1>
            <p data-hero-fade className="mt-7 max-w-[34rem] text-[clamp(1rem,1.25vw,1.15rem)] leading-relaxed text-white/75">
              Films, metallising, gravure cylinders, inks, printing, lamination and pouching, all made in-house on one 18-acre
              campus. One supplier, accountable for every layer of your pack.
            </p>
            <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href="/contact-us/" tone="crimson">
                Request a quote
              </ButtonLink>
              <Link
                href="/products/"
                className="group inline-flex min-h-11 items-center gap-2 font-semibold text-white transition-colors hover:text-white/75"
              >
                Explore products
                <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* The stack: seven plies beside the frame */}
          <div
            className="grid gap-4 lg:col-span-6 lg:grid-cols-[minmax(10.5rem,0.42fr)_1fr] lg:gap-5"
            onPointerEnter={() => setHeld(true)}
            onPointerLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
            }}
          >
            <figure
              id="hero-stage"
              data-hero-photo
              className="relative order-1 aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-ink sm:aspect-[16/10] lg:order-2 lg:aspect-auto lg:min-h-[26rem]"
            >
              {STAGES.map((st, i) => {
                const on = i === at;
                const under = i === prev;
                return (
                  <div
                    key={st.name}
                    aria-hidden={!on}
                    className={`absolute inset-0 transition-[clip-path] duration-[900ms] ease-[var(--ease-out-expo)] ${
                      on ? "z-20 [clip-path:inset(0_0_0_0)]" : under ? "z-10 [clip-path:inset(0_0_0_0)]" : "z-0 [clip-path:inset(100%_0_0_0)]"
                    }`}
                  >
                    <Image
                      src={st.photo.src}
                      alt={st.photo.alt}
                      fill
                      priority={i === 4}
                      sizes="(min-width: 1024px) 34vw, 92vw"
                      className={`object-cover transition-transform duration-[1400ms] ease-out ${on ? "scale-100" : "scale-110"}`}
                    />
                  </div>
                );
              })}
              <div aria-hidden className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-t from-press/85 via-press/10 to-transparent" />

              <span className="absolute right-3 top-3 z-30 rounded-full bg-press/70 px-3 py-1.5 text-[0.75rem] font-semibold text-white/90 backdrop-blur-sm">
                In-house · Kanpur campus
              </span>

              <figcaption className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-4 p-4 sm:p-5">
                <div key={at} className="animate-[cap-in_0.6s_var(--ease-out-expo)_both]">
                  <span className="tabular text-[0.75rem] font-semibold text-white/60">
                    Stage {no(at)} / {no(STAGES.length - 1)}
                  </span>
                  <span className="display mt-1 block text-[clamp(1.5rem,2.2vw,2.1rem)] leading-none">{s.name}</span>
                  <span className="mt-1.5 block text-[0.875rem] text-white/80">{s.line}</span>
                </div>
                {auto && (
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? "Play the stages" : "Pause the stages"}
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-white/12 text-white ring-1 ring-white/25 backdrop-blur-sm transition-colors hover:bg-white/25"
                  >
                    {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
                  </button>
                )}
              </figcaption>
            </figure>

            <ol aria-label="Made in-house, stage by stage" className="order-2 -mx-[var(--gutter)] flex snap-x gap-1 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] lg:order-1 lg:mx-0 lg:flex-col lg:justify-center lg:overflow-visible lg:px-0">
              {STAGES.map((st, i) => {
                const on = i === at;
                return (
                  <li key={st.name} data-ply className="shrink-0 snap-start">
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-controls="hero-stage"
                      onClick={() => go(i)}
                      className={`group/ply relative flex min-h-11 w-full items-center gap-3 overflow-hidden rounded-[var(--radius-sm)] px-3 text-left text-[0.9rem] font-semibold transition-colors duration-300 ${
                        on ? "bg-white/[0.08] text-white" : "text-white/55 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`block h-2 shrink-0 rounded-[2px] transition-[width,opacity] duration-500 ease-[var(--ease-out-expo)] ${st.swatch} ${
                          on ? "w-10 opacity-100" : "w-5 opacity-60 group-hover/ply:w-7 group-hover/ply:opacity-90"
                        }`}
                      />
                      <span className="tabular text-[0.72rem] opacity-60">{no(i)}</span>
                      <span className="whitespace-nowrap">{st.name}</span>
                      {/* Dwell timer under the live ply */}
                      {on && auto && (
                        <span
                          key={`${at}-${paused}`}
                          aria-hidden
                          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-crimson-light"
                          style={{
                            animation: `ply-dwell ${DWELL}ms linear forwards`,
                            animationPlayState: running ? "running" : "paused",
                          }}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Proof strip, ruled like a gauge */}
          <div data-hero-fade className="lg:col-span-12">
            <div
              aria-hidden
              className="h-2 w-full opacity-25"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #fff 0 1px, transparent 1px 12px), repeating-linear-gradient(90deg, #fff 0 1px, transparent 1px 60px)",
                backgroundSize: "100% 40%, 100% 100%",
                backgroundRepeat: "no-repeat",
              }}
            />
            <dl className="grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
              {PROOF.map((p, i) => (
                <div
                  key={p.label}
                  className={`flex flex-col-reverse justify-end py-5 pr-4 lg:py-6 ${i % 2 ? "border-l border-white/15 pl-4 sm:pl-6" : ""} ${
                    i > 0 ? "lg:border-l lg:border-white/15 lg:pl-6" : ""
                  }`}
                >
                  <dt className="mt-2 text-[0.875rem] leading-snug text-white/65">{p.label}</dt>
                  <dd className="display tabular whitespace-nowrap text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none">
                    <span data-count={/\d/.test(p.value) ? p.value : undefined} className="inline-block">
                      {p.value}
                    </span>
                    {p.unit && <span className="ml-1.5 whitespace-nowrap text-[0.5em] font-bold text-white/70">{p.unit}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
