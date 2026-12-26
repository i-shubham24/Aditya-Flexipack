import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * A page that sets its own `openGraph` replaces the layout's object instead of merging with it, so spread this
 * in first to keep the site name, locale and type on every share card.
 */
export const openGraphBase = {
  type: "website",
  siteName: site.name,
  locale: "en_IN",
} as const;

// The link preview for WhatsApp, LinkedIn and others: a 1200x630 JPEG kept well under WhatsApp's ~300 KB limit.
export const SHARE_CARD = {
  url: "/media/share-card.jpg?v=2",
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: "Aditya Flexipack, flexible packaging manufacturer near Kanpur",
};

/**
 * Title, description, canonical and share tags for one inner page. Without this, a page that only sets a title
 * inherits the homepage's og:title and og:url, so links to it preview as the homepage.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const shareTitle = `${title} | ${site.name}`;
  const images = image ? [image] : [SHARE_CARD];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...openGraphBase, url: path, title: shareTitle, description, images },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}
