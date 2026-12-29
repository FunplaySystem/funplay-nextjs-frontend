"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

export type View = { src: string; srcSet?: string; alt: string; w: number; h: number; zoom: number; x: number; bg: string };
export type ViewColour = { name: string; swatch: string; views: View[] };

/** Product photos: slide them by hand, with the arrow keys or with the small pictures; colour buttons change the set. */
export default function ProductViews({ name, ratio, colours }: { name: string; ratio: number; colours: ViewColour[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [colour, setColour] = useState(0);
  const [now, setNow] = useState(0);
  const views = colours[colour].views;

  const show = (i: number, jump = false) => {
    const t = track.current;
    if (!t) return;
    const still = jump || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollTo({ left: i * t.clientWidth, behavior: still ? "auto" : "smooth" });
  };
  const onScroll = () => {
    const t = track.current;
    if (t) setNow(Math.round(t.scrollLeft / t.clientWidth));
  };
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    show(Math.max(0, Math.min(views.length - 1, now + d)));
  };
  const place = (v: View): CSSProperties => ({ width: `${v.zoom}%`, left: `${-v.x}%` });
  const letterbox = (v: View) => (v.zoom / 100 / (v.w / v.h) < 1 / ratio - 0.005 ? "pp-fade" : undefined);
  const many = views.length > 1;

  return (
    <div className="pp-gallery" style={{ "--ratio": ratio } as CSSProperties}>
      <div className="pp-stage">
        <div className="pp-track" ref={track} onScroll={onScroll} onKeyDown={onKey} tabIndex={many ? 0 : undefined} role="group" aria-label={`${name} photos`}>
          {views.map((v, i) => (
            <div className="pp-view" key={v.src + i} style={{ background: v.bg }}>
              <img
                src={v.src}
                srcSet={v.srcSet}
                sizes={`(max-width: 820px) ${Math.round(v.zoom)}vw, ${Math.round(v.zoom * 6.4)}px`}
                width={v.w}
                height={v.h}
                alt={v.alt}
                style={place(v)}
                className={letterbox(v)}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 && colour === 0 ? "high" : undefined}
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
      {many ? (
        <div className="pp-views">
          {views.map((v, i) => (
            <button type="button" key={v.src + i} aria-pressed={i === now} aria-label={`Show photo ${i + 1} of ${views.length}`} onClick={() => show(i)}>
              <span className="pp-view" style={{ background: v.bg }}>
                <img src={v.src} srcSet={v.srcSet} sizes="240px" width={v.w} height={v.h} alt="" style={place(v)} loading="lazy" decoding="async" />
              </span>
            </button>
          ))}
        </div>
      ) : null}
      {colours.length > 1 ? (
        <div className="pp-colours" role="group" aria-label="Colour choices">
          {colours.map((c, i) => (
            <button type="button" key={c.name} aria-pressed={i === colour} onClick={() => { setColour(i); setNow(0); show(0, true); }}>
              <span className="pp-swatch" style={{ background: c.swatch }} />
              {c.name}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
