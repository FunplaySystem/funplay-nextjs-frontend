import Img from "@/components/ui/Img";
import { SITE } from "@/lib/site";

export type ProjectHeroProps = {
  crumbs: { label: string; href?: string }[];
  h1Text: string;
  introText: string;
  photo: { src: string; alt: string; position?: string };
  facts: { label: string; value: string }[];
  /** replaces "Get a quote" and the phone button */
  buttons?: { label: string; href: string }[];
};

/** Top of a project or company page: photo, name, introduction, facts and buttons. */
export default function ProjectHero(p: ProjectHeroProps) {
  const h1Class = p.h1Text.length > 45 ? "alt-font co-long" : "alt-font"; // company.css
  return (
    <section className="pp-hero">
      <div className="pp-wrap">
        <nav aria-label="Breadcrumb">
          <ol className="pp-crumbs">
            {p.crumbs.map((c) => (c.href ? <li key={c.label}><a href={c.href}>{c.label}</a></li> : <li key={c.label} aria-current="page">{c.label}</li>))}
          </ol>
        </nav>
        <div className="pp-hero-grid pr-project">
          <div className="pp-stage">
            <div className="pp-view" style={{ "--ratio": 1.4 } as React.CSSProperties}>
              <Img src={p.photo.src} alt={p.photo.alt} fetchPriority="high" sizes="(max-width: 820px) 100vw, 60vw" className="pr-scene" style={{ objectPosition: p.photo.position }} />
            </div>
          </div>
          <div>
            <h1 className={h1Class}>{p.h1Text}</h1>
            <p className="pp-intro">{p.introText}</p>
            <dl className="pp-facts">{p.facts.map((x) => <div key={x.label}><dt>{x.label}</dt><dd className="alt-font">{x.value}</dd></div>)}</dl>
            <div className="pp-acts">
              {(p.buttons ?? [{ label: "Get a quote", href: "#quote" }, { label: "Call +91 90283 02266", href: `tel:${SITE.phone.sales.tel}` }]).map((x, i) => <a className={`pp-btn${i ? " pp-line" : ""}`} href={x.href} key={x.href}>{x.label}</a>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
