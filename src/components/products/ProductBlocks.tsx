import { TONES } from "@/components/system/tones";
import { PhotoFrame } from "@/components/system/PhotoFrame";
import { SectionHeader } from "@/components/system/SectionHeader";
import { NumberedList } from "@/components/system/NumberedList";
import type { PhotoSlot } from "./sheet";
import type { Tone } from "@/components/system/tones";
import type { ReactNode } from "react";
import { Count } from "./Count";

const FIT: Record<PhotoSlot["fit"], { cls: string; sizes: string }> = {
  // 648 px plant photos: never wider than four columns (or 27rem when the grid stacks).
  quarter: { cls: "span-quarter w-full max-w-[27rem] lg:max-w-none", sizes: "(min-width: 1024px) 30vw, (min-width: 640px) 27rem, 92vw" },
  side: { cls: "span-side", sizes: "(min-width: 1024px) 38vw, 92vw" },
  wide: { cls: "span-full", sizes: "(min-width: 1472px) 1376px, 92vw" },
};

function Photo({ slot, dark }: { slot: PhotoSlot; dark: boolean }) {
  const f = FIT[slot.fit];
  return (
    <PhotoFrame
      className={f.cls}
      src={slot.photo.src}
      alt={slot.photo.alt}
      caption={slot.photo.caption}
      ratio={slot.ratio}
      cutout={slot.photo.cutout}
      sizes={f.sizes}
      dark={dark}
    />
  );
}

/** Soft tonal contours, one shade off the panel's own field, as on the homepage panels. */
/** A colour panel, inset by the frame seam; its content keeps the page's left line through `.panel .shell`. */
export function Panel({
  field,
  labelledBy,
  id,
  children,
}: {
  field: Tone;
  labelledBy: string;
  id?: string;
  contour?: number;
  children: ReactNode;
}) {
  const t = TONES[field];
  return (
    <section id={id} aria-labelledby={labelledBy} className="scroll-mt-24 pt-[var(--frame)]">
      <div className={`panel py-[var(--section-y)] ${t.bg}`}>
        <div className="shell relative">{children}</div>
      </div>
    </section>
  );
}

/** Section 2 of every product page: the old headline as H2, the copy as short lines, and one photo on the panel. */
export function ProductAbout({ title, lines, slot }: { title: string; lines: string[]; slot: PhotoSlot & { field: Tone } }) {
  const t = TONES[slot.field];
  return (
    <Panel field={slot.field} labelledBy="about-title" contour={0}>
      <div className="page-grid gap-y-[var(--stack)]">
        <div className="span-text">
          <h2 id="about-title" className={`display text-d2 ${t.ink}`}>
            {title}
          </h2>
          <div className={`mt-8 grid max-w-measure gap-3 text-lead ${t.sub}`}>
            {lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
        </div>
        <Photo slot={slot} dark={t.dark} />
      </div>
    </Panel>
  );
}

/** The product's other list after its centrepiece: numbered rows in Lead, a photo in 9-12. */
export function ProductList({ title, items, slot }: { title: string; items: string[]; slot: PhotoSlot & { field: Tone } }) {
  const t = TONES[slot.field];
  return (
    <Panel field={slot.field} labelledBy="list-title" contour={1}>
      <SectionHeader id="list-title" title={title} dark={t.dark} />
      <div className="page-grid gap-y-[var(--stack)]">
        <NumberedList className="span-lead" items={items.map((title) => ({ title }))} dark={t.dark} />
        <Photo slot={slot} dark={t.dark} />
      </div>
    </Panel>
  );
}

/**
 * Laminates' closing panel, where the other lines carry their list: the plant's laminate capacity and the four key
 * facts, on the same wine field the other pages close on.
 */
export function CapacityPanel({ facts, action }: { facts: { value: string; label: string }[]; action: ReactNode }) {
  return (
    <Panel field="wine" labelledBy="capacity-title">
      <div className="page-grid items-end gap-y-[var(--stack)] text-white">
        <div className="span-lead">
          <h2 id="capacity-title" className="display text-d2">
            Laminates at scale
          </h2>
          <p className="mt-6 max-w-measure text-lead text-white/85">Ten structures, made and laminated on one campus, for India&apos;s leading brands.</p>
          <div className="mt-8">{action}</div>
        </div>
        <p className="span-side rounded-[var(--radius-xl)] bg-crimson p-7">
          <span className="block text-small text-white/85">Laminates production capacity</span>
          <span className="display mt-2 block text-d2">
            <Count value="4,000" /> MT
          </span>
          <span className="mt-1 block text-small text-white/85">every month</span>
        </p>
      </div>
      <dl className="page-grid mt-[var(--stack)] gap-y-6">
        {facts.map((f) => (
          <div key={f.label} className="col-span-2 sm:col-span-4 lg:col-span-3">
            <dt className="sr-only">{f.label}</dt>
            <dd>
              <span className="display block text-d4 text-white">{f.value}</span>
              <span className="mt-1.5 block text-small leading-snug text-white/80">{f.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}
