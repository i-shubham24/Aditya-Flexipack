/** "Our offering": every item from the old page, numbered on white cards. */
export function OfferingList({ title, items, id = "offering-title" }: { title: string; items: string[]; id?: string }) {
  return (
    <section aria-labelledby={id} className="pt-[var(--frame)]">
      <div className="panel bg-foil py-[var(--section-y)]">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <h2 id={id} className="display text-[clamp(2.6rem,5vw,4.8rem)] text-ink lg:col-span-4">
            {title}
          </h2>
          <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {items.map((item, i) => (
              <li
                key={item}
                className="group flex min-h-[5.5rem] items-center gap-5 rounded-[var(--radius-md)] bg-white px-5 py-4"
              >
                <span aria-hidden className="tabular w-8 shrink-0 font-display text-[0.95rem] font-bold text-crimson">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[1.12rem] font-semibold leading-snug text-ink">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
