import { site } from "@/content/site";

type Json = Record<string, unknown>;

/**
 * Structured data as a script tag. Every `<` is written as `<` so no string in the data can close the
 * script element early, which keeps the markup safe even if content ever comes from an editor.
 */
export function JsonLd({ data }: { data: Json | Json[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** Breadcrumb trail from the homepage down to the current page; pass each step as [name, path]. */
export function breadcrumbs(trail: [name: string, path: string][]): Json {
  const steps: [string, string][] = [["Home", "/"], ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: steps.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${site.url}${path}`,
    })),
  };
}

/** The organisation node every page links back to by @id. */
export const ORG_ID = `${site.url}/#organization`;
