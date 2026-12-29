"use client";

import { useState } from "react";

type Item = { key: string; type: string; open: string; label: string; video: boolean; picture: React.ReactNode; caption: React.ReactNode };

/** Hidden photos lose their data-group, so the arrows of the lightbox (lib/behaviors.ts) step through the shown ones only. */
export default function GalleryFilter({ types, photos }: { types: string[]; photos: Item[] }) {
  const [type, setType] = useState<string | null>(null);
  const on = (x: Item) => !type || x.type === type;
  return (
    <>
      <div className="co-filter" role="group" aria-label="Show photos by kind">
        {[null, ...types].map((t) => <button type="button" key={t ?? "all"} aria-pressed={type === t} onClick={() => setType(t)}>{t ?? "All photos"}</button>)}
      </div>
      <p className="visually-hidden" aria-live="polite">{photos.filter(on).length} photos shown</p>
      <ul className="pr-photos co-gallery">
        {photos.map((x) => (
          <li key={x.key} hidden={!on(x)}>
            <a href={x.open} data-group={on(x) ? "gallery" : undefined} aria-label={x.label} className={x.video ? "co-video" : undefined}>{x.picture}</a>
            <p>{x.caption}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
