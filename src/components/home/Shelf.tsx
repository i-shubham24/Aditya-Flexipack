import { Mail, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

const BRIEF = ["Product and pack format", "Structure or barrier needs, if known", "Monthly volumes", "Filling machine and target launch date"];

/** Closing call to action: what to send, and how to reach the team directly. */
export function Shelf() {
  return (
    <section aria-labelledby="shelf-title" className="pt-[var(--frame)]">
      <div className="py-[var(--section-y)] text-ink">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <h2 id="shelf-title" className="display text-d2 text-wine">
              Tell us about your <span className="text-crimson">next pack.</span>
            </h2>
            <p className="mt-6 max-w-[32rem] text-[1.06rem] leading-relaxed text-ink-soft">
              Share a brief and our team will come back with a suggested structure, samples and a quote.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact-us/">
                Start an enquiry
              </ButtonLink>
              <ButtonLink href="/packaging-partnership/" tone="wine" plain>
                Packaging partnership
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6">
            <div>
              <h3 className="text-[1.06rem] font-semibold text-wine">What to include</h3>
              <ul className="mt-4 grid gap-3 border-t border-crimson-wash pt-4">
                {BRIEF.map((b) => (
                  <li key={b} className="text-[0.98rem] leading-snug text-ink-soft">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[1.06rem] font-semibold text-wine">Talk to us directly</h3>
              <ul className="mt-4 grid gap-1 border-t border-crimson-wash pt-3">
                <li>
                  <a href={site.phoneHref} className="flex min-h-11 items-center gap-3 text-[0.98rem] font-medium hover:underline">
                    <Phone aria-hidden className="size-4 text-crimson" />
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-3 text-[0.98rem] font-medium hover:underline">
                    <Mail aria-hidden className="size-4 text-crimson" />
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
