import { Mail, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

const BRIEF = ["Product and pack format", "Structure or barrier needs, if known", "Monthly volumes", "Filling machine and target launch date"];

/** Closing call to action: what to send, and how to reach the team directly. */
export function Shelf() {
  return (
    <section aria-labelledby="shelf-title" className="pt-[var(--frame)]">
      <div className="panel bg-crimson py-[var(--section-y)] text-white">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <h2 id="shelf-title" className="display text-d2">
              Tell us about your next pack.
            </h2>
            <p className="mt-6 max-w-[32rem] text-[1.06rem] leading-relaxed text-white/85">
              Share a brief and our team will come back with a suggested structure, samples and a quote.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact-us/" tone="white">
                Start an enquiry
              </ButtonLink>
              <ButtonLink href="/packaging-partnership/" tone="wine" plain>
                Packaging partnership
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6">
            <div>
              <h3 className="text-[1.06rem] font-semibold">What to include</h3>
              <ul className="mt-4 grid gap-3 border-t border-white/25 pt-4">
                {BRIEF.map((b) => (
                  <li key={b} className="text-[0.98rem] leading-snug text-white/85">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[1.06rem] font-semibold">Talk to us directly</h3>
              <ul className="mt-4 grid gap-1 border-t border-white/25 pt-3">
                <li>
                  <a href={site.phoneHref} className="flex min-h-11 items-center gap-3 text-[0.98rem] font-medium hover:underline">
                    <Phone aria-hidden className="size-4 text-white/70" />
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-3 text-[0.98rem] font-medium hover:underline">
                    <Mail aria-hidden className="size-4 text-white/70" />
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
