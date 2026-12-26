import type { ProductSlug } from "@/content/products";
import type { Tone } from "@/components/system/tones";
import type { Ratio } from "@/components/system/PhotoFrame";

/** A real photograph, with the caption that says what it shows (docs/old-site-media.md). */
/** `cutout` marks a transparent product cut-out: it sits straight on the section, uncropped and unframed. */
export type Photo = { src: string; alt: string; caption: string; cutout?: boolean };

/**
 * Where a photo sits beside its copy. 648 px plant photos never go wider than four columns (`quarter`, 9-12);
 * larger sources may take `side` (8-12); wide banners run `wide` under the copy at 21:9.
 */
export type PhotoSlot = { photo: Photo; ratio: Ratio; fit: "quarter" | "side" | "wide" };

/**
 * The page sequence around each product's centrepiece, the same on all six pages: crimson hero, About on the
 * wash panel, the centrepiece on the white sheet, then one wine panel (the product's list, Laminates' capacity or
 * the films' advantages) before the white tear strip. No two neighbours share a field.
 */
export type ProductSheet = {
  hero: Omit<Photo, "caption">;
  /** Films has none: its copy is the Three Dies' header, so the centrepiece follows the hero. */
  about?: PhotoSlot & { field: Tone };
  /** The product's other list after the centrepiece (Films has its three film lines instead). */
  list?: PhotoSlot & { field: Tone; source: "extra" | "offerings"; title: string };
  /** The matching "Product requirement" option on the packaging partnership form. */
  need: string;
};

const P = {
  laminateRoller: {
    src: "/media/products/hero-laminates.webp",
    cutout: true,
    alt: "A roll of printed laminate film curling off its core, beside a sample with the foil layer peeled back",
  },
  laminatorUnwind: {
    src: "/media/old/home/plant-laminator-unwind-s575.webp",
    alt: "Laminator unwind stand labelled S-575, with its touchscreen and a roll of white film",
    caption: "The S-575 laminator unwind stand at our plant, with a roll of white film.",
  },
  pouchRange: {
    src: "/media/products/pouch-row-v2.webp",
    cutout: true,
    alt: "A row of pouches: white spouted, silver foil zip, white flat-bottom, kraft with a window and a small foil sachet",
  },
  foilPouches: {
    src: "/media/products/pouch-trio-cut.webp",
    cutout: true,
    alt: "Three glossy printed stand-up zip pouches in red, yellow and teal",
    caption: "Printed stand-up zipper pouches.",
  },
  perfast: {
    src: "/media/old/home/plant-super-perfast-machine.webp",
    alt: "Red and steel machine labelled SUPER PERFAST, with a touchscreen, in a white tiled room",
    caption: "The machine labelled SUPER PERFAST, in a white tiled room at our plant.",
  },
  slittingRolls: {
    src: "/media/products/metallised-slitting.webp",
    alt: "Metallised film being slit into narrow webs on a slitter rewinder",
  },
  inkRollerHero: {
    src: "/media/products/hero-inks.webp",
    cutout: true,
    alt: "Open tins of cyan, magenta, yellow and black printing ink, a palette knife resting in the magenta",
  },
  metallisedRolls: {
    src: "/media/products/hero-films.webp",
    cutout: true,
    alt: "Three film rolls standing on end: clear, metallised silver and milky white",
  },
  inkStirring: {
    src: "/media/old/home/photo-blue-ink-stirring.webp",
    alt: "Blue ink swirled with a yellow streak by a metal stirring rod",
    caption: "Blue ink swirled with yellow by a stirring rod.",
  },
  inkPots: {
    src: "/media/old/products-inks/photo-ink-pots-printing-unit.webp",
    alt: "Blue, red and yellow ink pots sitting in the inking unit of a printing press",
    caption: "Blue, red and yellow ink pots in the inking unit of a press.",
  },
  engraver: {
    src: "/media/products/hero-cylinders.webp",
    cutout: true,
    alt: "A copper gravure cylinder with an engraved print pattern, chrome end rings and steel shafts",
  },
  cylindersClose: {
    src: "/media/products/cylinder-silver-band.webp",
    cutout: true,
    alt: "A copper gravure cylinder with a chrome-plated engraved band in the middle",
    caption: "Copper-engraved and chrome-plated, ready for the press.",
  },
  engraverWide: {
    src: "/media/old/home/plant-copper-cylinder-engraver-wide.webp",
    alt: "Cylinder engraving machine with a copper cylinder, the operator's monitor and bright windows",
    caption: "The cylinder engraving machine at our plant, with a copper cylinder in place.",
  },
  polybagRoll: {
    src: "/media/products/hero-polybags.webp",
    cutout: true,
    alt: "A fanned stack of printed clear polybags with sealed edges, beside a roll of polythene film",
  },
  polybagLine: {
    src: "/media/process/polybag-line.webp",
    alt: "Clear film running over the rollers of a converting machine",
    caption: "Clear film running over the rollers of a converting machine.",
  },
  polybagRolls: {
    src: "/media/products/laddi-pack-table.webp",
    alt: "Stacks of printed clear polybags beside a strip of connected laddi pack sachets on a steel table",
    caption: "Printed polybags and a laddi pack strip, ready for dispatch.",
  },
} as const;

export const sheets: Record<ProductSlug, ProductSheet> = {
  laminates: {
    hero: P.laminateRoller,
    about: { photo: P.laminatorUnwind, ratio: "1:1", fit: "quarter", field: "wash" },
    need: "Laminate",
  },
  pouches: {
    hero: P.pouchRange,
    about: { photo: P.foilPouches, ratio: "4:3", fit: "side", field: "wash" },
    list: { photo: P.perfast, ratio: "4:5", fit: "quarter", field: "wine", source: "extra", title: "Our machines' capabilities" },
    need: "Pouches",
  },
  films: {
    hero: P.metallisedRolls,
    need: "CPP films",
  },
  inks: {
    hero: P.inkRollerHero,
    about: { photo: P.inkStirring, ratio: "4:5", fit: "side", field: "wash" },
    list: { photo: P.inkPots, ratio: "4:3", fit: "quarter", field: "wine", source: "extra", title: "Key features" },
    need: "Inks",
  },
  cylinders: {
    hero: P.engraver,
    about: { photo: P.cylindersClose, ratio: "4:3", fit: "side", field: "wash" },
    list: { photo: P.engraverWide, ratio: "1:1", fit: "quarter", field: "wine", source: "offerings", title: "Our offering" },
    need: "Cylinders",
  },
  polybags: {
    hero: P.polybagRoll,
    about: { photo: P.polybagRolls, ratio: "16:9", fit: "side", field: "wash" },
    list: { photo: P.polybagLine, ratio: "4:3", fit: "quarter", field: "wine", source: "extra", title: "Industries catered to" },
    need: "Laddi pack / polybag",
  },
};

/** The film lines' own photographs (Films page). */
export const filmPhotos: Record<string, Photo[]> = {
  cpp: [P.laminatorUnwind],
  metallised: [{ ...P.slittingRolls, caption: "Metallised film being slit into narrow webs." }],
  blown: [
    {
      src: "/media/old/gallery/plant-blown-film-tower-stairs.webp",
      alt: "Blown film extrusion tower with blue and cream stairways and a plastic curtain",
      caption: "A blown film tower at our plant, with its stairways.",
    },
    {
      src: "/media/old/home/plant-blown-film-tower-close.webp",
      alt: "Blown film tower seen from below, with blue handrails and a MAGNATE nameplate",
      caption: "A blown film tower seen from below, with its MAGNATE nameplate.",
    },
  ],
};
