import Img from "@/components/ui/Img";
import type { Photo } from "@/components/templates/city/CityLanding";

/** Sections of the Products, Projects, Clientele, open-air gym and swing set pages
 * (styles: public/css/inner.css, on top of city-landing.css and home.css). Content is in each page's JSON. */
const H2 = "alt-font text-dark-gray";

/** Page banner: heading on the light ground, photo with a rounded edge on the right. */
export function PageHero(p: { crumb: string; title: string; text: string; photo: Photo }) {
  return (
    <div className="hm-hero in-hero">
      <div className="hm-hero-photo"><Img src={p.photo.src} alt={p.photo.alt} sizes="(max-width: 991px) 100vw, 56vw" fetchPriority="high" /></div>
      <div className="container">
        <div className="hm-hero-text">
          <nav aria-label="Breadcrumb"><ol className="in-crumbs"><li><a href="/">Home</a></li><li aria-current="page">{p.crumb}</li></ol></nav>
          <h1 className="alt-font">{p.title}</h1>
          <p>{p.text}</p>
          <div className="hm-buttons">
            <a className="hm-button popup-with-form" href="#contact-form">Get a Free Quote</a>
            <a className="hm-button hm-button-line" href="/files/Funplay-Originals.pdf">Download Catalogue</a>
          </div>
        </div>
      </div>
    </div>
  );
}

type Range = { id: string; title: string; text: string; href: string; items: { name: string; text: string; href: string; photo: Photo }[] };

/** Links that jump to each range further down the page. */
export function RangeLinks(p: { label: string; links: { label: string; href: string }[] }) {
  return (
    <nav className="in-jump" aria-label={p.label}>
      <div className="container"><ul>{p.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul></div>
    </nav>
  );
}

/** Every product group, range by range. */
export function RangeCatalogue(p: { ranges: Range[] }) {
  return (
    <>
      {p.ranges.map((r, i) => (
        <section className={`hm-section${i % 2 ? " hm-tint" : ""}`} id={r.id} key={r.id}>
          <div className="container">
            <h2 className={H2}>{r.title}</h2>
            <p className="fp-lead">{r.text}</p>
            <ul className="in-groups">
              {r.items.map((x) => (
                <li key={x.href}>
                  <a href={x.href}>
                    <Img src={x.photo.src} alt={x.photo.alt} sizes="(max-width: 640px) 50vw, (max-width: 991px) 33vw, 300px" loading="lazy" />
                    <h3 className={H2}>{x.name}</h3>
                    <span>{x.text}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="hm-more"><a href={r.href}>See the full {r.title} range</a></p>
          </div>
        </section>
      ))}
    </>
  );
}

/** Single products with their main figures. */
export function ProductGrid(p: { title: string; lead: string; items: { name: string; href: string; photo: Photo; specs: { label: string; value: string }[] }[]; more: { label: string; href: string } }) {
  return (
    <section className="hm-section">
      <div className="container">
        <h2 className={H2}>{p.title}</h2>
        <p className="fp-lead">{p.lead}</p>
        <ul className="hm-new in-products">
          {p.items.map((x) => (
            <li key={x.href}>
              <a href={x.href}>
                <Img src={x.photo.src} alt={x.photo.alt} sizes="(max-width: 640px) 75vw, (max-width: 991px) 33vw, 300px" loading="lazy" />
                <h3 className={H2}>{x.name}</h3>
                <dl>{x.specs.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>
              </a>
            </li>
          ))}
        </ul>
        <p className="hm-more"><a href={p.more.href}>{p.more.label}</a></p>
      </div>
    </section>
  );
}

/** Client logos in groups. */
export function ClientLogos(p: { title: string; lead: string; groups: { title: string; logos: Photo[] }[] }) {
  return (
    <section className="hm-section hm-tint">
      <div className="container">
        <h2 className={H2}>{p.title}</h2>
        <p className="fp-lead">{p.lead}</p>
        {p.groups.map((g) => (
          <div className="in-logos" key={g.title}>
            <h3 className={H2}>{g.title}</h3>
            <ul>{g.logos.map((l) => <li key={l.src}><Img src={l.src} alt={l.alt} sizes="180px" loading="lazy" /></li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
