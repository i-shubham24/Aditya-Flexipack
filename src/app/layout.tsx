import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import { awards } from "@/content/awards";
import { JsonLd, ORG_ID } from "@/lib/jsonld";
import { SHARE_CARD } from "@/lib/seo";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { RouteScroll } from "@/components/layout/RouteScroll";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Loader } from "@/components/layout/Loader";
import { RouteCurtain } from "@/components/layout/RouteCurtain";

// Cabinet Grotesk and General Sans by the Indian Type Foundry (Fontshare, ITF Free Font License), self-hosted.
const cabinet = localFont({
  variable: "--font-cabinet",
  display: "swap",
  src: [
    { path: "../fonts/CabinetGrotesk-700.woff2", weight: "700" },
    { path: "../fonts/CabinetGrotesk-800.woff2", weight: "800" },
  ],
});
const general = localFont({
  variable: "--font-general",
  display: "swap",
  src: [
    { path: "../fonts/GeneralSans-400.woff2", weight: "400" },
    { path: "../fonts/GeneralSans-500.woff2", weight: "500" },
    { path: "../fonts/GeneralSans-600.woff2", weight: "600" },
  ],
});

// Share cards and og:url must point at the host the link was shared from. On Vercel that is the project's
// production domain (the vercel.app address until the real domain is attached); elsewhere the real domain.
const shareOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : site.url;

export const metadata: Metadata = {
  metadataBase: new URL(shareOrigin),
  title: {
    default: "Aditya Flexipack | Flexible Packaging Manufacturer in Kanpur, India",
    template: "%s | Aditya Flexipack",
  },
  description:
    "Flexible packaging manufacturer near Kanpur: laminates, pouches, CPP and blown films, inks, gravure cylinders and polybags from a BRCGS Grade A plant.",
  keywords: [
    "flexible packaging manufacturer India",
    "rotogravure printing Kanpur",
    "barrier laminates manufacturer",
    "stand up pouches supplier India",
    "custom packaging pouches",
    "CPP films manufacturer",
    "metallised film converter",
    "sustainable packaging India",
    "food packaging supplier",
    "BRCGS certified packaging",
    "Aditya Flexipack",
    "flexible packaging Kanpur",
    "packaging converting plant Uttar Pradesh",
  ],
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.name,
  publisher: site.legalName,
  applicationName: site.name,
  generator: "Next.js",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: "/",
    title: "Aditya Flexipack | Quality is our Identity | Flexible Packaging Manufacturer",
    description:
      "Premier flexible packaging manufacturer in Kanpur, India: high-barrier laminates, stand-up pouches, CPP & blown films, inks and gravure cylinders made on one 18-acre campus.",
    images: [SHARE_CARD],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Flexipack | Flexible Packaging Manufacturer",
    description:
      "High-performance laminates, stand-up pouches, films, inks and cylinders made on an 18-acre BRCGS A-Grade campus near Kanpur.",
    images: [SHARE_CARD],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#d0101b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// E.164 form of the published number, which is what structured data expects.
const PHONE = site.phoneHref.replace("tel:", "");

/**
 * Who the company is and where the plant stands. Only facts the site itself publishes: no opening hours or
 * founding year until the client confirms them.
 */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": ORG_ID,
      name: site.legalName,
      alternateName: site.name,
      url: `${site.url}/`,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/media/brand/af-emblem.png`,
        width: 512,
        height: 512,
      },
      image: `${site.url}/media/share-card.jpg`,
      slogan: site.tagline,
      description: site.description,
      email: site.email,
      telephone: PHONE,
      identifier: { "@type": "PropertyValue", propertyID: "CIN", value: site.cin },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Gata No. 445 Kha, Rania, Fatehpur Roshnai",
        addressLocality: "Kanpur Dehat",
        addressRegion: "Uttar Pradesh",
        postalCode: "209304",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: site.plant.geo.lat,
        longitude: site.plant.geo.lng,
      },
      hasMap: site.plant.mapUrl,
      areaServed: { "@type": "Country", name: "India" },
      knowsAbout: [
        "Flexible packaging",
        "Rotogravure printing",
        "Barrier laminates",
        "Stand-up pouches",
        "Blown film extrusion",
        "Cast polypropylene (CPP) film",
        "Metallised film",
        "Gravure cylinder engraving",
        "Printing inks",
        "Recyclable mono-material packaging",
      ],
      award: awards.map((a) => a.title),
      sameAs: [site.social.facebook, site.social.linkedin],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: PHONE,
        email: site.email,
        contactType: "sales",
        availableLanguage: ["English", "Hindi"],
        areaServed: "IN",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      description: site.description,
      publisher: { "@id": ORG_ID },
      inLanguage: "en-IN",
    },
  ],
};

// Before first paint: every load starts at the top, so a reload of the home page always lands on the hero and
// plays the loader again. Every other page, and reduced motion, opens without it.
const NO_LOADER = `try{history.scrollRestoration="manual";scrollTo(0,0)}catch(e){}try{var h=document.documentElement;h.classList.add("js");if(location.pathname!=="/"||matchMedia("(prefers-reduced-motion: reduce)").matches)h.setAttribute("data-noloader","")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${cabinet.variable} ${general.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: NO_LOADER }} />
        <a
          href="#main"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-[var(--radius-sm)] bg-ink px-5 py-3 font-semibold text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <RouteScroll />
        <Loader />
        <RouteCurtain />
        <div className="sheet pb-[var(--frame)]">
          <SiteHeader />
          <main id="main">{children}</main>
        </div>
        <SiteFooter />
        <JsonLd data={organizationJsonLd} />
      </body>
    </html>
  );
}
