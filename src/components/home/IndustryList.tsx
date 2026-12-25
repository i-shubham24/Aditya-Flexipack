import { ButtonLink } from "@/components/ui/Button";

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

/** Markets on the crimson field: a tidy, numbered grid of tiles beside the heading. */
export function IndustryList() {
  return (
    <section aria-labelledby="aisles-title" className="pt-[var(--frame)]">
      <div className="panel bg-crimson py-[var(--section-y)] text-white">
        <svg aria-hidden viewBox="0 0 1200 700" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M1200 700 H560 C 640 600, 800 620, 900 520 S 1100 380, 1200 400 Z" fill="#b80b15" />
        </svg>

        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <h2 id="aisles-title" className="display text-d2">
              Markets we serve
            </h2>
            <p className="mt-5 max-w-[26rem] text-[1.08rem] leading-relaxed text-white/90">
              From biscuits to detergent, each market needs its own barrier, print and seal. We build the structure around your
              product.
            </p>
            <ButtonLink href="/offerings/" tone="white" className="mt-7">
              See packs by market
            </ButtonLink>
          </div>

          <ul className="grid gap-2.5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {MARKETS.map((m, i) => (
              <li
                key={m}
                className="flex min-h-[4.25rem] items-center gap-4 rounded-[var(--radius-lg)] bg-white/[0.09] px-5 py-3 transition-colors duration-200 hover:bg-white hover:text-crimson"
              >
                <span className="tabular text-[0.85rem] font-semibold opacity-70">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[1.04rem] font-semibold leading-snug">{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
