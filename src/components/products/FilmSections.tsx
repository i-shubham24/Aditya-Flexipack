import type { FilmLine } from "@/content/products";
import { PhotoFrame } from "@/components/system/PhotoFrame";
import { SectionHeader } from "@/components/system/SectionHeader";
import { NumberedList } from "@/components/system/NumberedList";
import { Panel } from "./ProductBlocks";
import { filmPhotos } from "./sheet";

function FilmBody({ film }: { film: FilmLine }) {
  const photos = filmPhotos[film.id] ?? [];
  const lines = film.brief ?? film.intro;
  return (
    <>
      <div className="page-grid gap-y-[var(--stack)]">
        <div className={photos.length ? "span-text" : "span-lead"}>
          <h3 id={`${film.id}-title`} className="display text-d2 text-ink">
            {film.name}
          </h3>
          <div className="mt-8 grid max-w-measure gap-3 text-lead text-ink-soft">
            {lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
        </div>
        {photos.length === 1 && (
          <PhotoFrame
            className="span-quarter w-full max-w-[27rem] lg:max-w-none"
            src={photos[0].src}
            alt={photos[0].alt}
            caption={photos[0].caption}
            ratio="1:1"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 27rem, 92vw"
          />
        )}
        {photos.length > 1 && (
          <div className="span-side grid grid-cols-2 content-start gap-4">
            {photos.map((ph) => (
              <PhotoFrame key={ph.src} src={ph.src} alt={ph.alt} caption={ph.caption} ratio="4:5" sizes="(min-width: 1024px) 19vw, 46vw" />
            ))}
          </div>
        )}
      </div>

      <div className="page-grid mt-[var(--stack)] gap-y-[var(--stack)]">
        <div className={film.features ? "span-half-l" : "span-full"}>
          <h4 className="display text-d3 text-ink">Our offerings</h4>
          <NumberedList className="mt-8" cols={film.features ? 1 : 2} items={film.offerings.map((title) => ({ title }))} />
        </div>
        {film.features && (
          <div className="span-half-r">
            <h4 className="display text-d3 text-ink">{film.featuresTitle ?? "Features"}</h4>
            <NumberedList className="mt-8" items={film.features.map((title) => ({ title }))} />
          </div>
        )}
      </div>
    </>
  );
}

/**
 * The three film lines in full, together on one wash panel after the white Three Dies, so the page changes colour
 * once for the lines rather than once per line. Each line keeps its own anchor for the Three Dies windows.
 */
export function FilmSections({ films }: { films: FilmLine[] }) {
  return (
    <Panel field="wash" labelledBy="lines-title">
      <SectionHeader id="lines-title" title="Our three film lines" standfirst="CPP, metallised and blown films, each made on our own lines." />
      <div className="grid gap-[calc(var(--section-y)*1.1)]">
        {films.map((f) => (
          <div key={f.id} id={f.id} className="scroll-mt-28">
            <FilmBody film={f} />
          </div>
        ))}
      </div>
    </Panel>
  );
}

const lower = (name: string) => name.replace(/ film$/i, "").replace(/^(?!CPP)\w/, (c) => c.toLowerCase());

/**
 * "The film advantage". The old page repeated it under each line, nearly word for word; it is set once here,
 * with the lines each advantage belongs to, so no claim is lost and nothing is said three times.
 */
export function FilmAdvantages({ films }: { films: FilmLine[] }) {
  const merged = new Map<string, { body?: string; lines: string[] }>();
  films.forEach((f) =>
    f.advantages.forEach((a) => {
      const row = merged.get(a.title) ?? { body: a.body, lines: [] };
      row.lines.push(lower(f.name));
      merged.set(a.title, row);
    }),
  );
  const rows = [...merged.entries()];
  const list = new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" });

  return (
    <Panel field="wine" labelledBy="advantage-title">
        <SectionHeader id="advantage-title" title="The film advantage" dark />
        <ul className="grid gap-x-[clamp(1.25rem,1.8vw,1.5rem)] gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {rows.map(([title, r]) => (
            <li key={title}>
              <h3 className="display text-d4 text-white">{title}</h3>
              {r.body && <p className="mt-3 max-w-measure text-white/85">{r.body}</p>}
              <p className="mt-4 text-small font-semibold text-blush">
                {r.lines.length === films.length ? "All three lines" : `${list.format(r.lines)} film`}
              </p>
            </li>
          ))}
        </ul>
    </Panel>
  );
}
