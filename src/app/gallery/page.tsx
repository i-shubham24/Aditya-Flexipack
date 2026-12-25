import type { Metadata } from "next";
import { GalleryHero } from "@/components/company/gallery/GalleryHero";
import { CtaPanel } from "@/components/page/CtaPanel";
import { GalleryWall } from "@/components/about/GalleryWall";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

export const metadata: Metadata = pageMetadata({
  title: "Gallery",
  description:
    "Photographs from the Aditya Flexipack plant near Kanpur: the press hall, cylinder engraving, blown film towers, converting lines and the 18-acre campus.",
  path: "/gallery/",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Gallery", "/gallery/"]])} />
      <GalleryHero />
      <GalleryWall />
      <CtaPanel />
    </>
  );
}
