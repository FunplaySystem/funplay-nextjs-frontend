import Img from "@/components/ui/Img";
import R, { type Rich } from "@/components/ui/Rich";
import type { Photo } from "@/components/templates/city/CityLanding";

/** Homepage sections (styles: public/css/home.css). Text, photos and links are in content/pages/home.json.
 * The homepage also uses the shared sections of components/templates/city (figures, clients, reviews, FAQ...). */
type Card = { title: string; text: string; photo: Photo; href: string };

const H2 = "alt-font text-dark-gray";
const Arrow = () => <svg className="hm-arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;

export function HomeHero(p: { award: string; title: string; tagline: string; text: string; photo: Photo }) {
  return (
    <div className="hm-hero">
      <div className="hm-hero-photo"><Img src={p.photo.src} alt={p.photo.alt} sizes="(max-width: 991px) 100vw, 62vw" fetchPriority="high" /></div>
      <div className="container">
        <div className="hm-hero-text">
          <p className="hm-hero-award">{p.award}</p>
          <h1 className="alt-font">{p.title}</h1>
          <p className="hm-hero-tagline alt-font">{p.tagline}</p>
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

/** Company story with team photos (first photo wide, the next two below it) and milestones. */
export function HomeAbout(p: { title: string; paragraphs: Rich[]; points: string[]; photos: Photo[]; milestones: { year: string; text: string }[] }) {
  return (
    <section className="hm-section hm-about">
      <div className="container">
        <h2 className={H2}>{p.title}</h2>
        <div className="hm-about-grid">
          <div className="hm-about-text">
            {p.paragraphs.map((x, i) => <p key={i}><R v={x} /></p>)}
            <ul className="fp-ticks">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            <a className="hm-button" href="/about-us.html">Read more about us</a>
          </div>
          <div className="hm-about-photos">
            {p.photos.map((x) => <Img key={x.src} src={x.src} alt={x.alt} sizes="(max-width: 991px) 100vw, 560px" loading="lazy" />)}
          </div>
        </div>
        <ol className="hm-milestones">{p.milestones.map((m) => <li key={m.year}><strong className="alt-font">{m.year}</strong>{m.text}</li>)}</ol>
      </div>
    </section>
  );
}

/** The three product ranges. */
export function HomeRanges(p: { title: string; lead: string; cards: Card[] }) {
  return (
    <section className="hm-section hm-tint">
      <div className="container">
        <h2 className={H2}>{p.title}</h2>
        <p className="fp-lead">{p.lead}</p>
        <div className="hm-grid hm-ranges">
          {p.cards.map((c) => (
            <a className="hm-card" href={c.href} key={c.href}>
              <Img src={c.photo.src} alt={c.photo.alt} sizes="(max-width: 991px) 100vw, 400px" loading="lazy" />
              <div className="hm-card-body"><h3 className={H2}>{c.title}<Arrow /></h3><span>{c.text}</span></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Product types: photo cards with the name on the photo. */
export function HomeProducts(p: { title: string; lead: string; cards: Card[] }) {
  return (
    <section className="hm-section">
      <div className="container">
        <h2 className={H2}>{p.title}</h2>
        <p className="fp-lead">{p.lead}</p>
        <div className="hm-grid">
          {p.cards.map((c) => (
            <a className="hm-tile" href={c.href} key={c.href}>
              <Img src={c.photo.src} alt={c.photo.alt} sizes="(max-width: 640px) 100vw, (max-width: 991px) 50vw, 400px" loading="lazy" />
              <div className="hm-tile-text"><h3 className="alt-font">{c.title}<Arrow /></h3><span>{c.text}</span></div>
            </a>
          ))}
        </div>
        <p className="hm-more"><a href="/Products.html">See all products</a></p>
      </div>
    </section>
  );
}

/** Newest products with age group, area and number of users. */
export function HomeNew(p: { title: string; lead: string; items: { name: string; href: string; photo: Photo; age: string; area: string; users: string }[] }) {
  return (
    <section className="hm-section hm-tint">
      <div className="container">
        <h2 className={H2}>{p.title}</h2>
        <p className="fp-lead">{p.lead}</p>
        <ul className="hm-new">
          {p.items.map((x) => (
            <li key={x.href}>
              <a href={x.href}>
                <Img src={x.photo.src} alt={x.photo.alt} sizes="(max-width: 640px) 75vw, (max-width: 991px) 50vw, 300px" loading="lazy" />
                <h3 className={H2}>{x.name}</h3>
                <dl>
                  <div><dt>Age</dt><dd>{x.age}</dd></div>
                  <div><dt>Area</dt><dd>{x.area} m<sup>2</sup></dd></div>
                  <div><dt>Users</dt><dd>{x.users}</dd></div>
                </dl>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HomeAward(p: { title: string; paragraphs: Rich[]; photo: Photo }) {
  return (
    <section className="hm-section hm-award">
      <div className="container">
        <Img src={p.photo.src} alt={p.photo.alt} sizes="(max-width: 991px) 180vw, 1000px" loading="lazy" />
        <div>
          <h2 className={H2}>{p.title}</h2>
          {p.paragraphs.map((x, i) => <p key={i}><R v={x} /></p>)}
        </div>
      </div>
    </section>
  );
}

export function HomeIndustries(p: { title: string; lead: string; cards: Card[] }) {
  return (
    <section className="hm-section hm-tint">
      <div className="container">
        <h2 className={H2}>{p.title}</h2>
        <p className="fp-lead">{p.lead}</p>
        <div className="hm-industries">
          {p.cards.map((c) => (
            <a className="hm-card" href={c.href} key={c.href}>
              <Img src={c.photo.src} alt={c.photo.alt} sizes="(max-width: 640px) 100vw, 260px" loading="lazy" />
              <div className="hm-card-body"><h3 className={H2}>{c.title}</h3><span>{c.text}</span></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeProjects(p: { title: string; lead: string; projects: { name: string; place: string; photo: Photo; href: string }[] }) {
  return (
    <section className="hm-section">
      <div className="container">
        <h2 className={H2}>{p.title}</h2>
        <p className="fp-lead">{p.lead}</p>
        <div className="hm-grid hm-projects">
          {p.projects.map((x) => (
            <a href={x.href} key={x.href}>
              <div className="hm-projects-photo"><Img src={x.photo.src} alt={x.photo.alt} sizes="(max-width: 640px) 100vw, (max-width: 991px) 50vw, 400px" loading="lazy" /></div>
              <h3 className={H2}>{x.name}</h3>
              <span>{x.place}</span>
            </a>
          ))}
        </div>
        <p className="hm-more"><a href="/Projects.html">See all projects</a></p>
      </div>
    </section>
  );
}

export function HomeGuides(p: { title: string; lead: string; cards: Card[] }) {
  return (
    <section className="hm-section hm-tint">
      <div className="container">
        <h2 className={H2}>{p.title}</h2>
        <p className="fp-lead">{p.lead}</p>
        <div className="hm-grid">
          {p.cards.map((c) => (
            <a className="hm-card" href={c.href} key={c.href}>
              <Img src={c.photo.src} alt={c.photo.alt} sizes="(max-width: 640px) 100vw, (max-width: 991px) 50vw, 400px" loading="lazy" />
              <div className="hm-card-body"><h3 className={H2}>{c.title}</h3><span>{c.text}</span></div>
            </a>
          ))}
        </div>
        <p className="hm-more"><a href="/blog.html">Read more guides</a></p>
      </div>
    </section>
  );
}
