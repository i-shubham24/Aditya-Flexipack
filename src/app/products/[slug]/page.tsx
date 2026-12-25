import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, productBySlug } from "@/content/products";
import { site } from "@/content/site";
import { RangeHero } from "@/components/heroes/RangeHero";
import { TearStrip } from "@/components/system/TearStrip";
import { TONES, type Tone } from "@/components/system/tones";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { sheets } from "@/components/products/sheet";
import { CapacityPanel, ProductAbout, ProductList } from "@/components/products/ProductBlocks";
import { FilmAdvantages, FilmSections } from "@/components/products/FilmSections";
import { Centrepiece } from "@/components/products/centrepieces";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, ORG_ID, breadcrumbs } from "@/lib/jsonld";

type Props = { params: Promise<{ slug: string }> };

// All six slugs are prerendered from generateStaticParams; reading params at the top keeps a real 404 for unknown ones.
export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  return pageMetadata({
    title: p.name,
    description: p.lead,
    path: `/products/${p.slug}/`,
    image: sheets[p.slug].hero.src,
  });
}

// One family: every product line opens on the brand crimson, like the home and products heroes.
const HERO_TONE: Tone = "crimson";

/**
 * One template for the six products, one colour order on every page: the crimson hero, About on the wash panel,
 * the product's own centrepiece on the white sheet, then one wine panel (its list, the films' advantages or
 * Laminates' capacity) before the white tear strip. Inquire now lives in the hero.
 */
export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) notFound();
  const s = sheets[p.slug];
  const path = `/products/${p.slug}/`;
  const tone = HERO_TONE;
  const t = TONES[tone];
  const inquire = `/packaging-partnership/?product=${encodeURIComponent(s.need)}#begin`;

  const crumbs = breadcrumbs([
    ["Products", "/products/"],
    [p.name, path],
  ]);

  // No public prices, so no Offer: an offer without a price is invalid for Google, while a plain Product is not.
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${site.url}${path}#product`,
    name: p.name,
    description: p.lead,
    url: `${site.url}${path}`,
    image: [`${site.url}${s.hero.src}`],
    category: "Flexible packaging materials",
    brand: { "@type": "Brand", name: site.name },
    manufacturer: { "@id": ORG_ID },
  };

  const listItems = s.list ? (s.list.source === "extra" ? p.extra : p.offerings) : undefined;

  return (
    <>
      <RangeHero
        slug={p.slug}
        name={p.name}
        range={products.map((r) => ({ slug: r.slug, name: r.name }))}
        tone={tone}
        lead={<p>{p.short}</p>}
        photo={s.hero}
        spec={p.glance}
        actions={
          <>
            <ButtonLink href={inquire} tone={t.dark ? "white" : "crimson"}>
              Inquire now
            </ButtonLink>
            <TextLink href="/products/" tone={t.dark ? "white" : "ink"}>
              All products
            </TextLink>
          </>
        }
      />

      {s.about && <ProductAbout title={p.headline} lines={p.brief} slot={s.about} />}

      <Centrepiece slug={p.slug} />

      {p.films ? (
        <>
          <FilmSections films={p.films} />
          <FilmAdvantages films={p.films} />
        </>
      ) : s.list && listItems ? (
        <ProductList title={s.list.title} items={listItems} slot={s.list} />
      ) : (
        <CapacityPanel
          facts={p.glance}
          action={
            <ButtonLink href={inquire} tone="white">
              Inquire now
            </ButtonLink>
          }
        />
      )}

      <TearStrip from={path} />

      <JsonLd data={[crumbs, productJsonLd]} />
    </>
  );
}
