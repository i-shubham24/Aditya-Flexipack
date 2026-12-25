import type { Metadata } from "next";
import { PartnerHero } from "@/components/heroes/PartnerHero";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/system/SectionHeader";
import { TearStrip } from "@/components/system/TearStrip";
import { Rise } from "@/components/desk/Rise";
import { PartnerCounts } from "@/components/desk/PartnerCounts";
import { JobTicket } from "@/components/desk/JobTicket";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

export const metadata: Metadata = pageMetadata({
  title: "Packaging partnership",
  description:
    "Partner with Aditya Flexipack for laminates, pouches, films, polybags, inks and cylinders. Share your requirement and our team will evaluate, sample and onboard you.",
  path: "/packaging-partnership/",
});

/** Our partnership differentiators, as published. */
const REASONS = [
  { title: "Structures built for your line", body: "Each laminate is specified for your product, barrier needs and filling machine." },
  { title: "Print that sells", body: "Rotogravure printing with cylinders engraved in-house, so colour stays consistent run after run." },
  { title: "Dependable supply", body: "With film, inks and cylinders made on site, fewer outside delays reach your production schedule." },
  { title: "Long relationships", body: "Many of the brands we supply have worked with us for years, and our awards from Parle, ITC and Britannia reflect that." },
  { title: "Audited practices", body: "BRCGS, HACCP and SEDEX audits cover food safety, working conditions and ethics." },
  { title: "Lower-impact packs", body: "Mono-material and recycled-content options, made in a plant partly powered by its own solar." },
];

export default function PackagingPartnershipPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Packaging partnership", "/packaging-partnership/"]])} />
      <PartnerHero
        tone="crimson"
        title="Packaging partnership"
        intro={<p>Ready to innovate? Partner with the leaders.</p>}
        actions={
          <ButtonLink href="#begin" tone="white">
            Begin your partnership
          </ButtonLink>
        }
        teaser={<PartnerCounts />}
      />

      <section aria-labelledby="why-title" className="py-[var(--section-y)]">
        <Rise className="shell">
          <div data-rise>
            <SectionHeader id="why-title" title="Why partner with Aditya Flexipack?" />
          </div>
          <ol className="page-grid gap-y-[var(--stack)]">
            {REASONS.map((r, i) => (
              <li key={r.title} data-rise className="col-span-full sm:col-span-4">
                <span aria-hidden className="display tabular block text-d3 text-crimson">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-4 text-d4 text-wine">{r.title}</h3>
                <p className="mt-2 max-w-[24rem] text-ink-soft">{r.body}</p>
              </li>
            ))}
          </ol>
        </Rise>
      </section>

      <section id="begin" aria-labelledby="begin-title" className="scroll-mt-24">
        <div className="panel bg-crimson-wash py-[var(--section-y)]">
          <div className="shell relative">
            <SectionHeader
              id="begin-title"
              title="Begin your partnership"
              standfirst="We welcome partners who share our commitment to quality and innovation. Across food, pharma and personal care, we look for high performance, reliability and print quality."
            />
            <JobTicket />
          </div>
        </div>
      </section>

      <TearStrip from="/packaging-partnership/" />
    </>
  );
}
