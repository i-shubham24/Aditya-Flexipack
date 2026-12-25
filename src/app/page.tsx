import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { ProcessCards } from "@/components/home/ProcessCards";
import { WebPath } from "@/components/home/WebPath";
import { IndustryList } from "@/components/home/IndustryList";
import { WhyUs } from "@/components/home/WhyUs";
import { Credentials } from "@/components/home/Credentials";
import { Loop } from "@/components/home/Loop";
import { Faq } from "@/components/home/Faq";
import { Shelf } from "@/components/home/Shelf";
import { faqs } from "@/content/faq";
import { JsonLd } from "@/lib/jsonld";

// Set here, not in the layout, so no other page (a 404 included) inherits the homepage as its canonical.
export const metadata: Metadata = { alternates: { canonical: "/" } };

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <Hero />
      <ProductCarousel />
      <WebPath />
      <ProcessCards />
      <IndustryList />
      <WhyUs />
      <Credentials />
      <Loop />
      <Faq />
      <Shelf />
    </>
  );
}
