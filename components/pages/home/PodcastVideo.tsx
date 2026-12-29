"use client";

import { useState } from "react";

export type PodcastVideoProps = {
  id: string;
  title: string;
  label: string;
  /** the thumbnail, rendered on the server */
  children: React.ReactNode;
  chapters: { label: string; time: string }[];
};

const seconds = (t: string) => t.split(":").reduce((n, x) => n * 60 + Number(x), 0);

/** YouTube video that loads only when someone presses play, so it does not slow the page down.
 * Each chapter starts the video at its own time. Without JavaScript the links open YouTube. */
export default function PodcastVideo({ id, title, label, children, chapters }: PodcastVideoProps) {
  const [start, setStart] = useState<number | null>(null);
  const play = (at: number) => (e: React.MouseEvent) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    setStart(at);
  };
  const watch = `https://www.youtube.com/watch?v=${id}`;
  return (
    <>
      <div className="hm-video" id="podcast-player">
        {start === null ? (
          <a href={watch} onClick={play(0)} aria-label={label}>
            {children}
            <svg aria-hidden="true" viewBox="0 0 96 96"><circle cx="48" cy="48" r="48" /><path d="M38 29v38l30-19z" /></svg>
          </a>
        ) : (
          <iframe key={start} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&start=${start}`} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        )}
      </div>
      <div className="hm-chapters">
        <h3 className="alt-font">In this episode</h3>
        <ol>
          {chapters.map((c) => (
            <li key={c.time}>
              <a href={`${watch}&t=${seconds(c.time)}s`} onClick={play(seconds(c.time))} aria-current={start === seconds(c.time) ? "true" : undefined}><span>{c.time}</span>{c.label}</a>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
