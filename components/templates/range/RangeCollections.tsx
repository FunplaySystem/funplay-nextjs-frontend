import Img from "@/components/ui/Img";
import { ageSpan, bySpace, modelFacts } from "@/lib/range";

export type RangeCollectionsProps = {
  id: string;
  sky?: boolean;
  h2Text: string;
  leadText?: string;
  items: { h3Text: string; text: string; imgSrc: string; imgAlt: string; href: string; models?: string[]; countText?: string; links?: { label: string; href: string }[] }[];
};

/** Cards that lead to other range pages; with "models" they also show how many products there are and how much room they need. */
export default function RangeCollections(p: RangeCollectionsProps) {
  return (
    <section className={`pp-band${p.sky ? " pp-sky" : ""}`} id={p.id}>
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        {p.leadText ? <p className="pp-lead">{p.leadText}</p> : null}
        <ul className={`pp-more pr-sets${p.items.length % 4 === 0 || p.items.length === 7 ? " pp-four" : ""}`} data-n={p.items.length}>
          {p.items.map((i) => {
            const m = bySpace((i.models ?? []).map(modelFacts));
            const sized = m.filter((x) => x.safe);
            const age = ageSpan(m);
            return (
              <li key={i.href}>
                <Img src={i.imgSrc} alt={i.imgAlt} loading="lazy" sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 400px" />
                <div>
                  <h3 className="alt-font"><a className="pr-cover" href={i.href}>{i.h3Text}</a></h3>
                  <p>{i.text}</p>
                  {m.length ? (
                    <dl className="pr-facts">
                      <div><dt>To choose from</dt><dd>{i.countText}</dd></div>
                      {age ? <div><dt>Age</dt><dd>{age}</dd></div> : null}
                      {sized.length && sized.length >= m.length * 0.6 ? <div><dt>Space from</dt><dd>{sized[0].safeLabel}</dd></div> : null}
                    </dl>
                  ) : null}
                  {i.links ? <ul className="pr-links">{i.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul> : null}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
