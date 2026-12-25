import type { Metadata } from "next";
import { TearStrip } from "@/components/system/TearStrip";
import { ButtonLink } from "@/components/ui/Button";
import { SustainHero } from "@/components/company/sustainability/SustainHero";
import { Initiatives } from "@/components/company/sustainability/Initiatives";
import { Commitment } from "@/components/company/sustainability/Commitment";
import { pageOf } from "@/content/next";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

const PATH = "/sustainability/";

export const metadata: Metadata = pageMetadata({
  title: "Sustainability",
  description:
    "1.35 MW of on-site solar power, three rainwater harvesting systems, a recycling plant with three-stage pyrolysis, and recycled materials on request, across our 18-acre campus near Kanpur.",
  path: PATH,
});

export default function SustainabilityPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Sustainability", "/sustainability/"]])} />
      <SustainHero
        tone={pageOf(PATH).tone}
        title="Engineering a sustainable future"
        intro="1.35 MW of on-site solar power, closed-loop recycling and high-barrier recyclable mono-material packaging."
        photo={{
          src: "/media/plant/plant-exterior.webp",
          alt: "The 18-acre green campus at Rania with on-site solar installation",
        }}
        action={
          <ButtonLink href="/packaging-partnership/" tone="white">
            Talk to us
          </ButtonLink>
        }
      />

      <Initiatives />
      <Commitment />

      <TearStrip from={PATH} />
    </>
  );
}
