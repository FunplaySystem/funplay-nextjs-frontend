import Img from "@/components/ui/Img";
import R, { type Rich } from "@/components/ui/Rich";
import { ageSpan, bySpace, modelFacts } from "@/lib/range";
import { SITE } from "@/lib/site";

export type RangeHeroProps = {
  crumbs: { label: string; href?: string }[];
  h1Text: Rich;
  introText: string;
  /** every product of the range: the facts beside the photo are worked out from them */
  models: string[];
  countText: string;
  /** a wide product photo is cropped to its product with zoom and x (see ProductHero); a scene photo fills the frame */
  photo: { src: string; alt: string; ratio: number; zoom?: number; x?: number; bg?: string; caption?: string; href?: string };
};

/** Top of a range page: photo on one side, name, facts and buttons on the other. */
export default function RangeHero(p: RangeHeroProps) {
  const models = bySpace(p.models.map(modelFacts));
  const sized = models.filter((m) => m.safe);
  const age = ageSpan(models);
  const f = p.photo;
  const facts = [
    { label: "To choose from", value: p.countText },
    ...(age ? [{ label: "Ages", value: age }] : []),
    // only when nearly every model has a size
    ...(sized.length > 1 && sized.length >= models.length * 0.6
      ? [{ label: "Smallest safe play area", value: sized[0].safeLabel! }, { label: "Largest safe play area", value: sized[sized.length - 1].safeLabel! }]
      : []),
  ];
  return (
    <section className="pp-hero">
      <div className="pp-wrap">
        <nav aria-label="Breadcrumb">
          <ol className="pp-crumbs">
            {p.crumbs.map((c) => (c.href ? <li key={c.label}><a href={c.href}>{c.label}</a></li> : <li key={c.label} aria-current="page">{c.label}</li>))}
          </ol>
        </nav>
        <div className="pp-hero-grid">
          <figure className="pr-photo">
            <div className="pp-stage">
              <div className="pp-view" style={{ "--ratio": f.ratio, background: f.bg } as React.CSSProperties}>
                <Img src={f.src} alt={f.alt} fetchPriority="high" sizes="(max-width: 820px) 100vw, 56vw" className={f.zoom ? undefined : "pr-scene"} style={f.zoom ? { width: `${f.zoom}%`, left: `${-(f.x ?? 0)}%` } : undefined} />
              </div>
            </div>
            {f.caption ? <figcaption>Pictured: {f.href ? <a href={f.href}>{f.caption}</a> : f.caption}</figcaption> : null}
          </figure>
          <div>
            <h1 className="alt-font"><R v={p.h1Text} /></h1>
            <p className="pp-intro">{p.introText}</p>
            <dl className="pp-facts">{facts.map((x) => <div key={x.label}><dt>{x.label}</dt><dd className="alt-font">{x.value}</dd></div>)}</dl>
            <div className="pp-acts">
              <a className="pp-btn" href="#quote">Get a quote</a>
              <a className="pp-btn pp-line" href={`tel:${SITE.phone.sales.tel}`}>Call +91 90283 02266</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
