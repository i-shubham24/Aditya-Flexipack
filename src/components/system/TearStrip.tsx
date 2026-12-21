"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { nextPage } from "@/content/next";
import { type Tone } from "@/components/system/tones";
import { setCurtainTone } from "@/components/layout/RouteCurtain";

const AVOID_FOOTER: Partial<Record<Tone, Tone>> = { wine: "crimson" };

/**
 * The shared ending: a clean, pure white panel directly above the footer that invites users
 * to the next section. Hover or focus lifts it gracefully with high-contrast typography.
 */
export function TearStrip({ from, tone }: { from: string; tone?: Tone }) {
  const next = nextPage(from);
  if (!next) return null;
  const field = tone ?? AVOID_FOOTER[next.tone] ?? next.tone;

  return (
    <section aria-labelledby="tear-title" className="pt-[var(--frame)]">
      <Link
        href={next.href}
        onClick={() => setCurtainTone(field)}
        className="panel group block bg-white text-ink"
      >
        <div className="shell flex items-end justify-between gap-6 border-t border-foil-2 py-[calc(var(--section-y)*0.75)] lg:min-h-[clamp(16rem,40vh,24rem)]">
          <div className="min-w-0">
            <span aria-hidden className="eyebrow text-crimson">
              Next page
            </span>
            <h2 id="tear-title" className="display mt-3 text-d2 text-ink transition-colors group-hover:text-crimson lg:text-d1">
              <span className="sr-only">Next page: </span>
              {next.title}
            </h2>
            <p className="mt-3 text-[1.05rem] text-ink-soft sm:text-lead">{next.note}</p>
          </div>
          <span
            aria-hidden
            className="grid size-12 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-crimson text-white transition-[background-color,translate] duration-300 group-hover:translate-x-1 group-hover:bg-wine sm:size-16"
          >
            <ArrowRight className="size-6 sm:size-7" strokeWidth={2.2} />
          </span>
        </div>
      </Link>
    </section>
  );
}
