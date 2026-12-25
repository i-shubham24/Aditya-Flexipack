import type { Metadata } from "next";
import { Check } from "lucide-react";
import { AboutHero } from "@/components/company/about/AboutHero";
import { TearStrip } from "@/components/system/TearStrip";
import { NumberedList } from "@/components/system/NumberedList";
import { PhotoFrame } from "@/components/system/PhotoFrame";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Pack, type PackFormat } from "@/components/ui/Pack";
import { Rise } from "@/components/company/common/Rise";
import { DriftPhoto } from "@/components/company/common/DriftPhoto";
import { UnderOneRoof } from "@/components/company/about/UnderOneRoof";
import { compliance } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

const PATH = "/about-us/";

export const metadata: Metadata = pageMetadata({
  title: "About us",
  description:
    "Over 25 years of flexible packaging for India's leading FMCG brands: 4,000 MT a month of laminates, in-house inks, cylinders and metallising, on an 18-acre BRC A Grade campus near Kanpur.",
  path: PATH,
});

const REASONS = ["Benchmarked quality", "Rapid turnaround time", "Heavily backward integrated", "Customer satisfaction", "Ethical practices"];

const QUALITY = [
  { title: "Raw materials inspected on arrival" },
  { title: "Processes monitored in real time" },
  { title: "Finished products validated" },
  { title: "Computer-regulated systems keep every run consistent" },
  { title: "Retained samples and data for full traceability" },
  { title: "Standards set to client needs and international norms" },
];

/** The old About page's application areas, each drawn as the pack format it typically runs in. */
const AREAS: { name: string; format: PackFormat }[] = [
  { name: "Biscuits and cakes", format: "pillow" },
  { name: "Confectionery", format: "wrapper" },
  { name: "Shrink films and collation packs", format: "polybag" },
  { name: "Atta, salt and oil", format: "gusset" },
  { name: "Pouches", format: "standup" },
  { name: "Home, personal and healthcare", format: "sachet" },
  { name: "Aluminium foil based wrappers", format: "laddi" },
  { name: "Pet food and meat packaging", format: "spout" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["About us", "/about-us/"]])} />
      <AboutHero
        actions={
          <>
            <ButtonLink href="/contact-us/" tone="crimson">
              Contact us
            </ButtonLink>
            <TextLink href="/products/" tone="ink">
              Our products
            </TextLink>
          </>
        }
      />

      {/* 2. Who we are, and why brands choose us: one white section */}
      <section aria-labelledby="story-title" className="py-[var(--section-y)]">
        <Rise className="shell">
          <div className="page-grid gap-y-8">
            <h2 id="story-title" data-rise className="display span-lead text-d2 text-wine">
              A trusted partner to <span className="text-crimson">top-tier FMCG brands</span>
            </h2>
            <div data-rise className="span-side max-w-measure space-y-3 self-end text-lead text-ink-soft">
              <p>We are a key player in India&apos;s flexible packaging industry, known for innovation, quality and ethical practice.</p>
              <p>Our packs meet the highest global standards. They protect, preserve and add brand value.</p>
              <p className="font-semibold text-ink">From film to finished pouch, every layer is made and checked on our own campus.</p>
            </div>
          </div>

          <div className="page-grid mt-[var(--stack)] gap-y-6">
            <div data-rise className="col-span-full lg:col-span-4">
              <h3 id="why-title" className="display text-d3 text-wine">
                Why us
              </h3>
              <p className="mt-4 max-w-measure text-ink-soft">
                We are family-owned and managed, and pair experience with professionalism. Stable leadership and open
                communication mean quick decisions, lasting partnerships and steady growth.
              </p>
            </div>
            <ul className="col-span-full grid gap-3 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
              {REASONS.map((r, i) => (
                <li
                  key={r}
                  data-rise
                  className={`flex min-h-[8.5rem] flex-col justify-between rounded-[var(--radius-xl)] p-5 ${i === 0 ? "bg-crimson text-white" : "bg-crimson-wash text-wine"}`}
                >
                  <span aria-hidden className={`display tabular text-[1rem] ${i === 0 ? "text-blush" : "text-crimson"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="display mt-6 text-d4">{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </Rise>
      </section>

      {/* 3. The centrepiece: every capability on one campus */}
      <UnderOneRoof />

      {/* 4. The plant, its standards and the proof: one white section */}
      <section aria-labelledby="infra-title" className="py-[var(--section-y)]">
        <Rise className="shell">
          <div className="page-grid items-center gap-y-12">
            <div data-rise className="col-span-full lg:col-span-6">
              <h2 id="infra-title" className="display text-d2 text-wine">
                Infrastructure and <span className="text-crimson">quality</span>
              </h2>
              <div className="mt-6 max-w-measure space-y-3 text-lead text-ink-soft">
                <p>Our campus is 15 km from Kanpur, Uttar Pradesh, on the Kolkata to Delhi highway (NH-2), for fast delivery across India.</p>
                <p>We meet strict international food safety and quality standards. Our unit complies with:</p>
              </div>
              <ul className="mt-6 grid max-w-[34rem] gap-x-6 gap-y-3 sm:grid-cols-2">
                {compliance.map((c) => (
                  <li key={c} className="flex min-h-11 items-center gap-3 font-semibold text-ink">
                    <Check aria-hidden className="size-5 shrink-0 text-crimson" strokeWidth={3} />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <DriftPhoto
              src="/media/old/home/plant-exterior-building.webp"
              alt="The plant building with its entrance block, flagpoles and lawn"
              ratio="4:3"
              caption="The plant building on the Kolkata to Delhi highway"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="col-span-full lg:col-span-6 lg:col-start-7"
            />
          </div>

          <div className="page-grid mt-[var(--stack)] items-start gap-y-10">
            <PhotoFrame
              src="/media/old/gallery/plant-proof-press-sleeve-close.webp"
              alt="The proof press with a blue printed sleeve on the cylinder and cleaning cloths"
              ratio="4:5"
              caption="The proof press, with a printed sleeve on the cylinder"
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="col-span-full sm:col-span-4 lg:col-span-4"
            />
            <div data-rise className="col-span-full sm:col-span-4 lg:col-span-7 lg:col-start-6">
              <h3 id="quality-title" className="display text-d3 text-wine">
                Checked at every stage
              </h3>
              <p className="mt-4 max-w-measure text-lead text-ink-soft">Our fully equipped QC laboratory checks every stage of production.</p>
              <NumberedList items={QUALITY} cols={2} className="mt-10" />
            </div>
          </div>

          {/* Recognition in short; the evidence lives on the Awards page */}
          <div data-rise className="page-grid mt-[var(--stack)] items-end gap-y-6 rounded-[var(--radius-2xl)] bg-crimson p-[clamp(1.5rem,3vw,2.5rem)] text-white">
            <h3 id="recognition-title" className="display col-span-full text-d3 lg:col-span-5">
              Recognised by clients and the nation
            </h3>
            <ul className="col-span-full max-w-measure space-y-2 text-white/90 lg:col-span-4">
              <li>Accolades from leading clients.</li>
              <li>Commendations from two past Presidents of India.</li>
              <li>Multiple awards from the Uttar Pradesh government for entrepreneurship and innovation.</li>
            </ul>
            <div className="col-span-full lg:col-span-3 lg:justify-self-end">
              <ButtonLink href="/awards-recognitions/" tone="white">
                Awards and recognitions
              </ButtonLink>
            </div>
          </div>
        </Rise>
      </section>

      {/* 5. Application areas, as pack silhouettes on the wash */}
      <section aria-labelledby="apps-title" className="pt-[var(--frame)]">
        <div className="panel bg-crimson-wash py-[var(--section-y)]">
          <Rise className="shell page-grid gap-y-12">
            <h2 id="apps-title" data-rise className="display span-lead text-d2 text-wine">
              Application areas
            </h2>
            <div data-rise className="span-side self-end lg:justify-self-end">
              <ButtonLink href="/offerings/" tone="ink">
                Our offerings
              </ButtonLink>
            </div>
            <ul className="col-span-full grid grid-cols-subgrid gap-y-12">
              {AREAS.map((a, i) => (
                <li key={a.name} data-rise className="col-span-2 lg:col-span-3">
                  <span className="flex h-28 items-end sm:h-36">
                    <Pack format={a.format} ink={i % 2 ? "#4a0912" : "#d0101b"} className="h-full w-auto max-w-full" />
                  </span>
                  <h3 className="display mt-5 text-d4 text-wine">{a.name}</h3>
                </li>
              ))}
            </ul>
          </Rise>
        </div>
      </section>

      <TearStrip from={PATH} />
    </>
  );
}
