import type { Metadata } from "next";
import { ProductsHero } from "@/components/products/ProductsHero";
import { TearStrip } from "@/components/system/TearStrip";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { OneWeb } from "@/components/products/OneWeb";
import { IndustryPanel } from "@/components/products/IndustryPanel";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

const productList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Aditya Flexipack products",
  itemListElement: products.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    url: `${site.url}/products/${p.slug}/`,
  })),
};

const description =
  "Laminates, pouches, films, inks, gravure cylinders and polybags for food, pharma, FMCG and more, made on one campus near Kanpur.";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description,
  path: "/products/",
});

/**
 * Products index, three large sections so the colour changes only at real breaks: the crimson hero, the six lines
 * along one film web on the white sheet, then industries and recycling together on one wine panel, before the
 * white tear strip to Laminates.
 */
export default function ProductsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs([["Products", "/products/"]]), productList]} />
      <ProductsHero
        lead={<p>Innovative packaging for every industry: food, pharma, FMCG and more.</p>}
        spec={[
          { value: "6 lines", label: "laminates, pouches, films, inks, cylinders, polybags" },
          { value: "4,000 MT", label: "laminates production capacity every month" },
          { value: "18 acres", label: "one campus on NH-2, 15 km from Kanpur" },
          { value: "BRCGS", label: "Issue 7, Grade A certified" },
        ]}
        actions={
          <>
            <ButtonLink href="/contact-us/" tone="white">
              Get in touch
            </ButtonLink>
            <TextLink href="/packaging-partnership/" tone="white">
              Packaging partnership
            </TextLink>
          </>
        }
      />

      <OneWeb />

      <IndustryPanel />

      <TearStrip from="/products/" />
    </>
  );
}
