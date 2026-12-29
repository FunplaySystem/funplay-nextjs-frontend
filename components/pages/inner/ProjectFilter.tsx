"use client";

import { useState } from "react";

/** Project cards with buttons that show one kind of site. The cards are rendered on the server and passed in. */
export default function ProjectFilter({ types, projects }: { types: string[]; projects: { type: string; key: string; card: React.ReactNode }[] }) {
  const [type, setType] = useState<string | null>(null);
  const shown = projects.filter((p) => !type || p.type === type);
  return (
    <>
      <div className="in-filter" role="group" aria-label="Show projects by type of site">
        {[null, ...types].map((t) => (
          <button type="button" key={t ?? "all"} aria-pressed={type === t} onClick={() => setType(t)}>{t ?? "All projects"}</button>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">{shown.length} projects shown</p>
      <div className="hm-grid hm-projects">{shown.map((p) => <div key={p.key}>{p.card}</div>)}</div>
    </>
  );
}
