import Img, { imageInfo } from "@/components/ui/Img";
import R, { type Rich } from "@/components/ui/Rich";
import Blocks, { type ListBlock } from "@/components/ui/Blocks";
import Faq, { type FaqItem } from "@/components/blocks/Faq";
import shared from "@/content/shared-sections.json";

/** Sections of the new city page design (styles: public/css/city-landing.css; the banner is CityHeroForm.tsx).
 * Local text, photos and links are in the page's JSON in content/city. What is the same on every page
 * (figures, client logos, GST number, team) is in content/shared-sections.json under "CityLanding". */
export type Photo = { src: string; alt: string };

const SHARED = shared.CityLanding;
const HEADING = "h3 alt-font text-dark-gray fw-600 ls-minus-1px";

export function CityStats() {
  const p = SHARED.stats;
  return (
    <section className="fp-stats" aria-label="FunPlay in numbers">
      <div className="container">
        <ul>{p.items.map((s) => <li key={s.label}><strong className="alt-font text-dark-gray">{s.value}</strong> {s.label}</li>)}</ul>
      </div>
    </section>
  );
}

/** Client logos in a moving row; the second list repeats the first so the row never ends.
 * Not lazy: the browser would leave logos blank until they have already moved into view. */
export function CityClients() {
  const p = SHARED.clients;
  const logos = p.logos.map((l) => <li className="fp-clients-logo" key={l.src}><Img src={l.src} alt={l.alt} sizes="200px" fetchPriority="low" /></li>);
  return (
    <section className="fp-clients">
      <div className="container"><h2 className={HEADING}>{p.title}</h2></div>
      <div className="fp-clients-window">
        <div className="fp-clients-track">
          <ul>{logos}</ul>
          <ul aria-hidden="true">{logos}</ul>
        </div>
      </div>
    </section>
  );
}

/** Photos that open in the site's lightbox (data-group, lib/behaviors.ts). */
export function CityGallery(p: { title: string; photos: Photo[] }) {
  return (
    <section className="fp-gallery">
      <div className="container">
        <h2 className={HEADING}>{p.title}</h2>
        <ul>{p.photos.map((x) => <li key={x.src}><a href={x.src} data-group="city-gallery"><Img src={x.src} alt={x.alt} sizes="(max-width: 640px) 50vw, 300px" loading="lazy" /></a></li>)}</ul>
        <a className="fp-highlights-button" href="/gallery.html">View Full Gallery</a>
      </div>
    </section>
  );
}

export function CityIntro(p: { title: string; paragraphs: Rich[]; photo: Photo }) {
  return (
    <section className="fp-intro" id="down-section">
      <div className="container">
        <h2 className="text-dark-gray alt-font">{p.title}</h2>
        <div className="fp-intro-grid">
          <div className="fp-intro-text">{p.paragraphs.map((x, i) => <p key={i}><R v={x} /></p>)}</div>
          <Img src={p.photo.src} alt={p.photo.alt} sizes="(max-width: 991px) 100vw, 520px" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

/** Product groups: one card per group with a photo and a link to every product in it. */
export function CityMachines(p: { /** square photos with their own background colours */ square?: boolean; title: string; lead: string; groups: { title: string; text: string; photo: Photo; links: { label: string; href: string }[] }[] }) {
  return (
    <section className={`fp-machines${p.square ? " fp-machines-square" : ""}`}>
      <div className="container">
        <h2 className="alt-font text-dark-gray">{p.title}</h2>
        <p className="fp-lead">{p.lead}</p>
        <div className="fp-machines-grid">
          {p.groups.map((g) => (
            <article key={g.title}>
              <Img src={g.photo.src} alt={g.photo.alt} sizes="(max-width: 640px) 100vw, (max-width: 991px) 50vw, 380px" loading="lazy" />
              <h3 className="alt-font text-dark-gray fw-700">{g.title}</h3>
              <p>{g.text}</p>
              <ul>{g.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CityTopics(p: { topics: { title: string; paragraphs: (Rich | ListBlock)[]; photo: Photo }[] }) {
  return (
    <section className="fp-topics">
      <div className="container">
        {p.topics.map((t) => (
          <div className="fp-topic" key={t.title}>
            <div className="fp-topic-text fp-rich-text">
              <h2 className="alt-font fw-600 text-dark-gray">{t.title}</h2>
              {t.paragraphs.map((x, i) => (typeof x === "string" || Array.isArray(x) ? <p key={i}><R v={x} /></p> : <Blocks key={i} content={[x]} />))}
            </div>
            <Img src={t.photo.src} alt={t.photo.alt} sizes="(max-width: 991px) 100vw, 560px" loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
}

/** The playground cards by default; a page can pass its own cards and the words after "Products in". */
export function CityRelatedProducts({ noun = "Outdoor Playground Equipment", cards = SHARED.relatedProducts.cards }: { noun?: string; cards?: { title: string; text: string; photo: Photo; /** left out when the product has no page of its own */ href?: string }[] }) {
  return (
    <section className="fp-related">
      <div className="container">
        <h2 className={HEADING}>Related <span className="text-base-color">Products in</span> {noun}</h2>
        <div className="fp-related-grid">
          {(cards as { title: string; text: string; photo: Photo; href?: string }[]).map((c) => (
            <article className="fp-related-card" key={c.title}>
              <Img src={c.photo.src} alt={c.photo.alt} sizes="(max-width: 640px) 100vw, (max-width: 991px) 50vw, 380px" loading="lazy" />
              <div className="fp-related-body">
                <h3 className="alt-font text-dark-gray fw-700">{c.title}</h3>
                <p>{c.text}</p>
                <div className="fp-related-actions">
                  <a href="#contact-form" className="fp-related-quote popup-with-form" aria-label={`Get best quote for ${c.title}`}>Get Best Quote</a>
                  {c.href ? <a href={c.href} className="fp-related-more" aria-label={`Read more about ${c.title}`}>Read More <i className="bi bi-arrow-right-short" aria-hidden="true"></i></a> : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CitySteps({ lead = SHARED.steps.lead as Rich, lists = SHARED.steps.lists, ...p }: { title: string; steps: { title: string; text: string }[]; lead?: Rich; lists?: { title: string; items: string[] }[] }) {
  return (
    <section className="fp-steps">
      <div className="container">
        <h2 className="alt-font text-dark-gray">{p.title}</h2>
        <p className="fp-lead"><R v={lead} /></p>
        <ol>{p.steps.map((s) => <li key={s.title}><h3 className="alt-font text-dark-gray fw-700">{s.title}</h3><p>{s.text}</p></li>)}</ol>
        <div className="fp-steps-lists">
          {lists.map((l) => (
            <div key={l.title}>
              <h3 className="alt-font text-dark-gray fw-700">{l.title}</h3>
              <ul className="fp-ticks">{l.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const ICONS = {
  award: "M450-42v-75q-137-14-228-105T117-450H42v-60h75q14-137 105-228t228-105v-75h60v75q137 14 228 105t105 228h75v60h-75q-14 137-105 228T510-117v75h-60Zm30-134q125 0 214.5-89.5T784-480q0-125-89.5-214.5T480-784q-125 0-214.5 89.5T176-480q0 125 89.5 214.5T480-176Zm0-154q-63 0-106.5-43.5T330-480q0-63 43.5-106.5T480-630q63 0 106.5 43.5T630-480q0 63-43.5 106.5T480-330Zm0-60q38 0 64-26t26-64q0-38-26-64t-64-26q-38 0-64 26t-26 64q0 38 26 64t64 26Zm0-90Z",
  factory: "M80-80v-481l280-119v80l200-81v121h320v480H80Zm60-60h680v-359.8H500V-592l-200 80v-79l-160 71v380Zm310-100h60v-160h-60v160Zm-160 0h60v-160h-60v160Zm320 0h60v-160h-60v160Zm270-320H700l40-320h100l40 320ZM140-140h680-680Z",
  team: "M480-481q-63 0-106.5-43.5T330-631q0-63 43.5-106.5T480-781q63 0 106.5 43.5T630-631q0 63-43.5 106.5T480-481ZM160-160v-94q0-35 18-63.5t50-42.5q60-27 123.18-43.5Q414.37-420 480-420q66 0 128.5 17T731-360q32 14 50.5 42.5T800-254v94H160Zm320-381q38 0 64-26t26-64q0-38-26-64t-64-26q-38 0-64 26t-26 64q0 38 26 64t64 26Zm160 208v113h100v-34q0-16.69-9-30.34Q722-298 707-306q-17-8-33.5-14.5T640-333Zm-260-17.44V-290h200v-60q-25-5-49.5-7.5T480-360q-26 0-50.5 2.5t-49.5 7.06ZM220-220h100v-114q-17 6-34 13t-34 15q-15 8-23.5 21.66Q220-270.69 220-254v34Zm420 0H320h320ZM480-631Z",
  clock: "M140-180v-480 480-21.75V-180Zm0 60q-24 0-42-18t-18-42v-480q0-24 18-42t42-18h180v-100q0-23 18-41.5t42-18.5h200q24 0 42 18.5t18 41.5v100h180q24 0 42 18t18 42v225q-14-11-28.5-20T820-472v-188H140v480h334q4 16 10 31t14 29H140Zm240-600h200v-100H380v100ZM720-47q-79 0-136-57t-57-136q0-79 57-136t136-57q79 0 136 57t57 136q0 79-57 136T720-47Zm17-195v-124h-42v135.78L794-139l27-27-84-76Z",
  custom: "M520-590v-60h130v-190h60v190h130v60H520Zm130 470v-410h60v410h-60Zm-400 0v-180H120v-60h320v60H310v180h-60Zm0-300v-420h60v420h-60Z",
  delivery: "M224.12-161q-49.12 0-83.62-34.42Q106-229.83 106-279H40v-461q0-24 18-42t42-18h579v167h105l136 181v173h-71q0 49.17-34.38 83.58Q780.24-161 731.12-161t-83.62-34.42Q613-229.83 613-279H342q0 49-34.38 83.5t-83.5 34.5Zm-.12-60q24 0 41-17t17-41q0-24-17-41t-41-17q-24 0-41 17t-17 41q0 24 17 41t41 17ZM100-339h22q17-27 43.04-43t58-16q31.96 0 58.46 16.5T325-339h294v-401H100v401Zm631 118q24 0 41-17t17-41q0-24-17-41t-41-17q-24 0-41 17t-17 41q0 24 17 41t41 17Zm-52-204h186L754-573h-75v148ZM360-529Z",
  iso: "m436-347 228-228-42-41-183 183-101-101-44 44 142 143Zm44 266q-140-35-230-162.5T160-523v-238l320-120 320 120v238q0 152-90 279.5T480-81Zm0-62q115-38 187.5-143.5T740-523v-196l-260-98-260 98v196q0 131 72.5 236.5T480-143Zm0-337Z",
  safety: "M480-80q-140-35-230-162.5T160-522v-238l320-120 320 120v238q0 152-90 279.5T480-80Zm0-62q106-35 175.5-128.5T737-480H480v-335l-260 97v196q0 12 .5 20.5T223-480h257v338Z",
};

export function CityHighlights() {
  const p = SHARED.highlights;
  return (
    <section className="fp-highlights">
      <div className="container">
        <h2 className={HEADING}>{p.title}</h2>
        <ul>{p.items.map((x) => <li key={x.text}><svg aria-hidden="true" viewBox="0 -960 960 960"><path d={ICONS[x.icon as keyof typeof ICONS]} /></svg>{x.text}</li>)}</ul>
        <dl className="fp-highlights-details">{p.details.map((x) => <div key={x.label}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}</dl>
        <a className="fp-highlights-button" href="/files/Funplay-Originals.pdf">Download Catalogue</a>
      </div>
    </section>
  );
}

/** Upright YouTube videos (YouTube ids). */
export function CityVideos() {
  const p = SHARED.videos;
  return (
    <div className="fp-city-content">
      <section className="fp-shorts pt-0" id="testimonials">
        <div className="container">
          <h2 className="alt-font fw-600 text-dark-gray">{p.title}</h2>
          <div className="fp-shorts-row">
            {p.videos.map((v, i) => (
              <iframe key={v} src={`https://www.youtube.com/embed/${v}`} title={`FunPlay video ${i + 1}`} loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/** Written client reviews. */
export function CityReviews(p: { title: string; reviews: { quote: string; name: string; logo: Photo }[] }) {
  return (
    <section className="fp-reviews">
      <div className="container">
        <h2 className="alt-font text-dark-gray">{p.title}</h2>
        <ul>
          {p.reviews.map((r) => (
            <li key={r.name}>
              <Img src={r.logo.src} alt={r.logo.alt} sizes="180px" loading="lazy" />
              <blockquote>{r.quote}</blockquote>
              <p className="fp-reviews-name">{r.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Team photos in one row of equal height: each takes a width in proportion to its shape. */
export function CityTeam() {
  const p = SHARED.team;
  return (
    <section className="fp-team">
      <div className="container">
        <h2 className="alt-font text-dark-gray">{p.title}</h2>
        <p className="fp-lead">{p.lead}</p>
        <div className="fp-team-row">
          {p.photos.map((x) => {
            const i = imageInfo(x.src);
            return <div key={x.src} style={{ flexGrow: i ? i.w / i.h : 1 }}><Img src={x.src} alt={x.alt} sizes="(max-width: 640px) 100vw, 520px" loading="lazy" /></div>;
          })}
        </div>
      </div>
    </section>
  );
}

export function CityFaq(p: { items: FaqItem[]; heading: string; id: string }) {
  return <div className="fp-city-content"><Faq {...p} /></div>;
}

export function CityNearby(p: { title: string; lead: string; links: { label: string; href: string }[] }) {
  return (
    <section className="fp-nearby">
      <div className="container">
        <h2 className="alt-font text-dark-gray">{p.title}</h2>
        <p className="fp-lead">{p.lead}</p>
        <ul>{p.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
      </div>
    </section>
  );
}
