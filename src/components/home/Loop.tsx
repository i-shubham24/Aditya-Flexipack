import { ButtonLink } from "@/components/ui/Button";

const INITIATIVES = [
  {
    figure: "1.35",
    unit: "MW",
    title: "Rooftop solar",
    body: "A large share of the plant's power comes from its own solar installation.",
  },
  {
    figure: "3",
    unit: "systems",
    title: "Rainwater harvesting",
    body: "Rainwater is collected and reused on site, so the plant draws less from outside sources.",
  },
  {
    figure: "3",
    unit: "stages",
    title: "Recycling and pyrolysis",
    body: "Process scrap is recycled, and a three-stage pyrolysis unit turns what is left into energy.",
  },
  {
    figure: "PIR",
    title: "Recycled content on request",
    body: "Post-industrial recycled material can go into your structure where your brand needs it.",
  },
];

/** Sustainability on the home page: the plant's own figures, set as a plain ruled table. */
export function Loop() {
  return (
    <section aria-labelledby="loop-title" className="py-[var(--section-y)]">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5 lg:pr-8">
          <p className="eyebrow text-crimson">Sustainability</p>
          <h2 id="loop-title" className="display mt-3 text-d2 text-ink">
            Less waste, from resin to reel
          </h2>
          <p className="mt-6 max-w-[30rem] text-[1.06rem] leading-relaxed text-ink-soft">
            We design recyclable mono-material structures, run the plant partly on its own solar power, and recover our scrap
            instead of sending it to landfill. That helps brands meet their EPR obligations under India&apos;s Plastic Waste
            Management Rules.
          </p>
          <ButtonLink href="/sustainability/" tone="ink" className="mt-8">
            Our sustainability work
          </ButtonLink>
        </div>

        <dl className="grid border-t border-foil-3 sm:grid-cols-2 lg:col-span-7">
          {INITIATIVES.map((it, i) => (
            <div
              key={it.title}
              className={`border-b border-foil-3 py-7 sm:py-8 ${i % 2 === 0 ? "sm:border-r sm:pr-8" : "sm:pl-8"}`}
            >
              <dt className="sr-only">{it.title}</dt>
              <dd>
                <span className="display tabular block text-[clamp(2.25rem,3.4vw,3rem)] leading-none text-crimson">
                  {it.figure}
                  {it.unit && <span className="ml-2 text-[0.45em] font-bold text-ink">{it.unit}</span>}
                </span>
                <span className="mt-4 block text-[1.06rem] font-semibold text-ink">{it.title}</span>
                <span className="mt-1.5 block max-w-[22rem] text-[0.98rem] leading-relaxed text-ink-soft">{it.body}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
