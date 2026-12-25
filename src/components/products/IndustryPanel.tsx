import Image from "next/image";
import { Bath, Car, Cookie, ShoppingBag, Sprout, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { industries } from "@/content/products";

const ICONS: Record<(typeof industries)[number], LucideIcon> = {
  "Food and beverages": Cookie,
  "Personal care and hygiene": Bath,
  "Agriculture and seeds": Sprout,
  "Retail and consumer goods": ShoppingBag,
  "Automotive and lubricants": Car,
};

/**
 * One wine panel closes the products index: the industries we pack for as a tidy row of tiles, then the recycling
 * commitment with its photograph. Two related topics in one field, so the page changes colour only once here.
 */
export function IndustryPanel() {
  return (
    <section aria-labelledby="industry-title" className="pt-[var(--frame)]">
      <div className="panel bg-wine py-[var(--section-y)] text-white">
        <svg aria-hidden viewBox="0 0 1200 800" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 0 H560 C 500 120, 360 150, 250 240 S 70 340, 0 310 Z" fill="#580d17" />
        </svg>

        <div className="shell relative">
          <div className="page-grid gap-y-6">
            <h2 id="industry-title" className="display col-span-full text-d2 lg:col-[1/8]">
              Solutions for your industry
            </h2>
            <p className="col-span-full max-w-[28rem] text-lead text-white/85 lg:col-[9/13] lg:self-end">
              Solvent-based lamination gives strong adhesion and durability, whatever the product inside.
            </p>
          </div>

          <ul className="mt-[var(--stack)] grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {industries.map((name) => {
              const Icon = ICONS[name];
              return (
                <li key={name} className="flex min-h-[9.5rem] flex-col justify-between gap-6 rounded-[var(--radius-xl)] bg-white/[0.07] p-5">
                  <span className="grid size-12 place-items-center rounded-full bg-crimson text-white">
                    <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="display text-[clamp(1.25rem,1.5vw,1.5rem)] leading-tight">{name}</span>
                </li>
              );
            })}
          </ul>

          <div className="page-grid mt-[calc(var(--section-y)*0.9)] items-center gap-y-8">
            <div className="col-span-full overflow-hidden rounded-[var(--radius-2xl)] lg:col-[1/7]">
              <Image
                src="/media/old/home/photo-eco-pouch-shopping-basket.webp"
                alt="Hands holding a printed kraft pouch with the Aditya Flexipack mark over a basket of fresh produce"
                width={1472}
                height={736}
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="col-span-full lg:col-[8/13]">
              <h3 id="recycle-title" className="display text-d3">
                Recycling maximised. <span className="text-blush">Forests sustained.</span>
              </h3>
              <p className="mt-5 max-w-[28rem] text-lead text-white/85">We recover our process scrap and run the plant partly on solar power.</p>
              <ButtonLink href="/sustainability/" tone="white" className="mt-8">
                Our sustainability work
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
