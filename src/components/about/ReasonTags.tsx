/**
 * "Why us" from the old About page, set as a numbered list.
 */
const TAGS = [
  { t: "Benchmarked quality", c: "bg-crimson text-white", r: "", x: "lg:ml-[4%]" },
  { t: "Rapid turnaround time", c: "bg-white text-crimson", r: "", x: "lg:ml-[22%]" },
  { t: "Heavily backward integrated", c: "bg-wine text-white", r: "", x: "lg:ml-0" },
  { t: "Customer satisfaction", c: "bg-ink text-white", r: "", x: "lg:ml-[30%]" },
  { t: "Ethical practices", c: "bg-blush text-wine", r: "", x: "lg:ml-[10%]" },
];

export function ReasonTags() {
  return (
    <section aria-labelledby="why-title" className="pt-[var(--frame)]">
      <div className="panel bg-crimson-wash py-[var(--section-y)]">
        <div className="shell relative grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 id="why-title" className="display text-[clamp(3rem,7vw,7.4rem)] text-wine">
              Why us
            </h2>
            <p className="hand mt-2  text-[2rem] text-crimson">Family owned, professionally run</p>
            <p className="mt-6 max-w-[34rem] text-[1.1rem] leading-relaxed text-ink">
              As a family-owned and managed company, we combine experience with professionalism to deliver lasting value. Our stable
              leadership, transparent communication and deep commitment to customers enable swift decision making and enduring
              partnerships, while our aligned vision has driven over 25 years of sustained growth. Guided by perseverance, we embrace
              challenges as opportunities for continued excellence.
            </p>
          </div>
          <ol className="lg:col-span-7">
            {TAGS.map(({ t }, i) => (
              <li key={t} className="flex items-baseline gap-6 border-t border-wine/15 py-5 last:border-b sm:py-6">
                <span aria-hidden className="tabular w-8 shrink-0 font-display text-[0.95rem] font-bold text-crimson">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display block text-d3 text-wine">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
