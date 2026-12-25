/** The seven page fields from the logo palette, with the text and accent pairings that pass contrast on each. */
export type Tone = "wine" | "foil" | "crimson" | "ink" | "blush" | "wash" | "deep";

export const TONES: Record<
  Tone,
  { bg: string; deeper: string; ink: string; sub: string; note: string; hex: string; contour: string; dark: boolean }
> = {
  wine: { bg: "bg-wine", deeper: "bg-wine-2", ink: "text-white", sub: "text-white/85", note: "text-blush", hex: "#4a0912", contour: "#580d17", dark: true },
  crimson: { bg: "bg-crimson", deeper: "bg-crimson-deep", ink: "text-white", sub: "text-white/90", note: "text-blush", hex: "#d0101b", contour: "#b80b15", dark: true },
  deep: { bg: "bg-crimson-deep", deeper: "bg-wine-2", ink: "text-white", sub: "text-white/90", note: "text-blush", hex: "#a50d15", contour: "#8e0b12", dark: true },
  ink: { bg: "bg-ink", deeper: "bg-press", ink: "text-white", sub: "text-white/80", note: "text-blush", hex: "#1c1517", contour: "#2a2124", dark: true },
  foil: { bg: "bg-foil", deeper: "bg-foil-2", ink: "text-ink", sub: "text-ink-soft", note: "text-crimson", hex: "#eceef1", contour: "#e2e5e9", dark: false },
  blush: { bg: "bg-blush", deeper: "bg-[#e8bcb5]", ink: "text-wine", sub: "text-wine", note: "text-crimson-deep", hex: "#ffd7d0", contour: "#ffbdb5", dark: false },
  wash: { bg: "bg-crimson-wash", deeper: "bg-blush", ink: "text-wine", sub: "text-ink-soft", note: "text-crimson", hex: "#fff1ee", contour: "#ffd6d0", dark: false },
};
