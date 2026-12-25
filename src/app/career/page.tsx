import type { Metadata } from "next";
import { TearStrip } from "@/components/system/TearStrip";
import { PhotoFrame } from "@/components/system/PhotoFrame";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Rise } from "@/components/company/common/Rise";
import { CareerHero } from "@/components/company/career/CareerHero";
import { RidingApply } from "@/components/company/career/RidingApply";
import { pageOf } from "@/content/next";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

const PATH = "/career/";

export const metadata: Metadata = pageMetadata({
  title: "Career",
  description:
    "Build a career with purpose at Aditya Flexipack. Join 500+ skilled professionals redefining flexible packaging, with a culture of continuous learning and mentorship.",
  path: PATH,
});

const CULTURE = [
  { title: "Responsibility early, with people around to help" },
  { title: "Learn on the job from experienced operators and engineers" },
  { title: "Modern machines across printing, lamination, film and pouching" },
];

export default function CareerPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Career", "/career/"]])} />
      <CareerHero tone={pageOf(PATH).tone} />

      {/* 2. The team and how we work: one white section, story and photo above, culture in three columns below */}
      <section aria-labelledby="team-title" className="py-[var(--section-y)]">
        <Rise className="shell page-grid items-center gap-y-12">
          <div data-rise className="col-span-full lg:col-span-5">
            <h2 id="team-title" className="display text-d2 text-wine">
              Work with a team of <span className="text-crimson">500+</span>
            </h2>
            <div className="mt-6 max-w-measure space-y-3 text-lead text-ink-soft">
              <p>Our people run every stage of packaging production, from film to finished pouch.</p>
              <p>From day one, you will find support to grow and develop.</p>
              <p>We look for people who take ownership of their work and care about getting it right.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#apply">View open positions</ButtonLink>
              <TextLink href="/about-us/">About us</TextLink>
            </div>
          </div>
          <PhotoFrame
            src="/media/plant/press-hall.webp"
            alt="The modern press hall at Rania: lines of roll stock on the right, high-speed machine hall in the centre"
            ratio="16:9"
            caption="The converting floor at the Rania campus"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="col-span-full lg:col-span-7"
          />
        </Rise>

        <div id="culture" className="shell mt-[calc(var(--section-y)*0.9)] scroll-mt-28">
          <div className="page-grid gap-y-8">
            <div className="col-span-full lg:col-span-4">
              <h2 id="culture-title" className="display text-d3 text-wine">
                Our culture
              </h2>
              <p className="mt-4 max-w-measure text-lead text-ink-soft">
                Integrity, continuous learning and purpose drive every shift across our 18-acre campus.
              </p>
            </div>
            <ul className="col-span-full grid gap-3 sm:grid-cols-3 lg:col-span-8">
              {CULTURE.map((c, i) => (
                <li key={c.title} className="flex flex-col rounded-[var(--radius-xl)] bg-crimson-wash p-6">
                  <span aria-hidden className="display tabular text-[1.05rem] text-crimson">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="display mt-8 text-d4 text-wine">{c.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. The application form on the wine field, so the white closing strip never sits on white */}
      <section id="apply" aria-labelledby="apply-title" className="scroll-mt-24 pt-[var(--frame)]">
        <div className="panel bg-wine py-[var(--section-y)] text-white">
          <Rise className="shell page-grid gap-y-12">
            <div data-rise className="col-span-full lg:col-span-4">
              <h2 id="apply-title" className="display text-d2">
                Apply now
              </h2>
              <ul className="mt-6 max-w-measure space-y-2 text-lead text-white/85">
                <li>Tell us about yourself and where you work today.</li>
                <li>Attach your resume at the end.</li>
              </ul>
            </div>
            <div className="col-span-full lg:col-span-8 lg:col-start-5">
              <EnquiryForm form="career" tone="wash" />
            </div>
          </Rise>
        </div>
      </section>

      <TearStrip from={PATH} />

      <RidingApply target="#apply" />
    </>
  );
}
