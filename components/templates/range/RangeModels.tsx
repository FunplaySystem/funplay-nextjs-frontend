import Img from "@/components/ui/Img";
import R, { type Rich } from "@/components/ui/Rich";
import { modelFacts } from "@/lib/range";

type Model = { text: string; ageText?: string; imgSrc: string; imgAlt: string; href: string };
export type RangeModelsProps = { sky?: boolean; h2Text: string; leadText: Rich; groups: { id?: string; h3Text?: string; items: Model[] }[] };

/** Every product of the range as cards, in groups when the range is a large one. */
export default function RangeModels(p: RangeModelsProps) {
  const grouped = p.groups.length > 1;
  const Name = grouped ? "h4" : "h3";
  return (
    <section className={`pp-band${p.sky ? " pp-sky" : ""}`} id="models">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead"><R v={p.leadText} /></p>
        {grouped ? (
          <nav className="pr-jump" aria-label={p.h2Text}>
            <ul>{p.groups.map((g) => <li key={g.id}><a href={`#${g.id}`}>{g.h3Text} <span>{g.items.length}</span></a></li>)}</ul>
          </nav>
        ) : null}
        {p.groups.map((g) => (
          <div className="pr-group" id={g.id} key={g.id ?? "all"}>
            {grouped ? <h3 className="alt-font">{g.h3Text}</h3> : null}
            <ul className={`pp-more pr-models${g.items.length > 8 || g.items.length === 4 || grouped ? " pp-four" : ""}`} data-n={g.items.length}>
              {g.items.map((i) => {
                const m = modelFacts(i.href);
                const age = m.age ?? i.ageText;
                return (
                  <li key={i.href}>
                    <a href={i.href} tabIndex={-1} aria-hidden="true"><Img src={i.imgSrc} alt={i.imgAlt} loading="lazy" sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 400px" /></a>
                    <div>
                      <Name className="alt-font pr-name">{m.name}</Name>
                      <p>{i.text}</p>
                      {age || m.safeLabel || m.swatches.length > 1 ? (
                        <dl className="pr-facts">
                          {age ? <div><dt>Age</dt><dd>{age}</dd></div> : null}
                          {m.safeLabel ? <div><dt>Safe play area</dt><dd>{m.safeLabel}</dd></div> : null}
                          {m.swatches.length > 1 ? <div><dt>Colours</dt><dd aria-label={`${m.swatches.length} choices`}>{m.swatches.map((s) => <span className="pp-swatch" key={s} style={{ background: s }} />)}</dd></div> : null}
                        </dl>
                      ) : null}
                      <span className="pp-pair">
                        <a className="pp-btn" href={i.href} aria-label={`View ${m.name}`}>View product</a>
                        <a className="pp-btn pp-line" href="#quote" data-q={m.name} aria-label={`Get a quote for ${m.name}`}>Get a quote</a>
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
