import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section data-hero="dark" aria-labelledby="nf-title">
      <div className="relative overflow-clip rounded-b-[var(--radius-2xl)] bg-wine text-white">
        <div className="shell relative grid min-h-[min(86svh,52rem)] place-items-center pb-[var(--section-y)] pt-[calc(var(--header-h)+3rem)] text-center">
          <div className="max-w-[54rem]">
            <p className="display text-[clamp(6rem,20vw,16rem)] leading-none text-crimson-light">404</p>
            <h1 id="nf-title" className="display mt-2 text-[clamp(2.4rem,5.6vw,5rem)]">
              This pack is not on our shelf
            </h1>
            <p className="hand mt-4 inline-block  text-[2rem] text-blush">The page may have moved when we rebuilt the site</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/" tone="white">
                Back to home
              </ButtonLink>
              <ButtonLink href="/products/" tone="crimson" plain>
                See our products
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
