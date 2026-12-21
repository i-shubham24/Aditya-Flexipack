import type { Feature } from "@/content/products";

const LOOKS = [
  { bg: "bg-foil", ink: "text-ink", tilt: "" },
];

/** Feature cards dealt in the logo palette; each squares up and lifts when pointed at. */
export function SolutionCards({ title, items, note }: { title: string; items: Feature[]; note?: string }) {
  return (
    <section aria-labelledby="solutions-title" className="py-[var(--section-y)]">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="solutions-title" className="display text-[clamp(2.6rem,5.4vw,5.2rem)] text-ink lg:col-span-8">
            {title}
          </h2>
          {note && <p className="hand  text-[2rem] text-crimson lg:col-span-4">{note}</p>}
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((f, i) => {
            const look = LOOKS[i % LOOKS.length];
            return (
              <li
                key={f.title}
                className={`flex min-h-[14rem] flex-col rounded-[var(--radius-lg)] border-t-2 border-crimson p-7 ${look.tilt} ${look.bg} ${look.ink}`}
              >
                <span aria-hidden className="tabular font-display text-[0.95rem] font-bold text-crimson">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-auto pt-8 text-[clamp(1.7rem,2.2vw,2.1rem)] leading-[1]">{f.title}</h3>
                {f.body && <p className="mt-3 text-[1rem] leading-snug opacity-90">{f.body}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
