"use client";

import { useRef, type ReactNode } from "react";
import { TONES, type Tone } from "@/components/system/tones";
import { useHeroIntro } from "@/components/heroes/useHeroIntro";

/**
 * Opener for the legal pages: a short field with the H1 and its one-line promise on the left, and on the right a
 * plain white card saying who to ask. Lines rise and nothing else moves.
 */
export function DocHero({ title, intro, tone, aside }: { title: string; intro?: ReactNode; tone: Tone; aside?: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const t = TONES[tone];
  useHeroIntro(root);

  return (
    <section ref={root} data-hero={t.dark ? "dark" : "light"} aria-labelledby="page-title">
      <div className={`overflow-clip rounded-b-[var(--radius-2xl)] ${t.bg} ${t.ink}`}>
        <div className="shell page-grid min-h-[max(44svh,24rem)] items-end gap-y-8 pb-[calc(var(--section-y)*0.6)] pt-[calc(var(--header-h)+2.5rem)]">
          <div className="span-lead">
            <h1 id="page-title" data-hero-title className="display text-d1">
              {title}
            </h1>
            {intro && (
              <div data-hero-fade className={`mt-5 max-w-doc text-lead ${t.sub}`}>
                {intro}
              </div>
            )}
          </div>
          {aside && (
            <div data-hero-fade className="col-span-full rounded-[var(--radius-xl)] bg-white p-6 text-ink sm:p-7 lg:col-span-4 lg:col-start-9">
              {aside}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
