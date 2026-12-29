import { bySpace, modelFacts } from "@/lib/range";
import RangeFit from "./RangeFit";

export type RangeSpaceProps = { h2Text: string; leadText: string; models: { href: string; ageText?: string }[] };

/** Table of the space every model needs, with a check against the visitor's own site. */
export default function RangeSpace(p: RangeSpaceProps) {
  const rows = bySpace(p.models.map((m) => ({ ...modelFacts(m.href), href: m.href, ageText: m.ageText })));
  return (
    <section className="pp-band pp-sky" id="space">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <RangeFit rows={rows.map((r) => ({ href: r.href, name: r.name, age: r.age ?? r.ageText, people: r.people, safe: r.safe, safeLabel: r.safeLabel }))} />
      </div>
    </section>
  );
}
