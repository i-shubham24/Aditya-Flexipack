import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Every market we pack for, from the old Offerings page. */
const MARKETS = [
  "Biscuits and snacks",
  "Namkeen and chips",
  "Flour, salt and spices",
  "Confectionery",
  "Cereals and oats",
  "Frozen food",
  "Home care",
  "Personal care",
  "Pet food and meat",
  "Liquid pouches",
  "Shrink and collation packs",
  "Laddi packs and foil wrappers",
  "Polybags",
];

export function IndustryList() {
  return (
    <section aria-labelledby="aisles-title" className="pt-[var(--frame)]">
      <div className="panel bg-foil py-[var(--section-y)]">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4 lg:pr-6">
            <p className="eyebrow text-crimson">What we pack</p>
            <h2 id="aisles-title" className="display mt-3 text-d2 text-ink">
              Markets we serve
            </h2>
            <p className="mt-6 max-w-[26rem] text-[1.06rem] leading-relaxed text-ink-soft">
              From biscuits to detergent, each market needs its own barrier, print and seal. We build the structure around
              your product.
            </p>
            <Link
              href="/offerings/"
              className="group mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
            >
              See packs by market
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <ul className="grid content-start border-t border-foil-3 sm:grid-cols-2 sm:gap-x-8 lg:col-span-8 lg:grid-cols-3">
            {MARKETS.map((m) => (
              <li key={m} className="flex min-h-[3.75rem] items-center border-b border-foil-3 text-[1.06rem] font-medium text-ink">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
