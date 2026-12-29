import { WhatsAppIcon } from "@/components/landing/play/icons";
import Img from "@/components/ui/Img";
import R, { type Rich } from "@/components/ui/Rich";
import { srcFor } from "@/lib/image-seo";
import { modelFacts } from "@/lib/range";
import LandingForm, { type LandingFormProps } from "./LandingForm";

type Photo = { src: string; alt: string; position?: string };
export type Action = { label: string; href: string; kind?: "download" | "catalogue" | "whatsapp" };

/** Buttons under a text. "catalogue" opens the catalogue form (/js/play-lp.js), "whatsapp" is counted by it. */
export function Actions({ items }: { items: Action[] }) {
  return (
    <div className="pp-acts">
      {items.map((x, i) => (
        <a
          key={x.label}
          href={x.href}
          className={`pp-btn${i ? " pp-line" : ""}`}
          {...(x.kind === "download" ? { download: true } : {})}
          {...(x.kind === "catalogue" ? { "data-pl-catalogue": "" } : {})}
          {...(x.kind === "whatsapp" ? { target: "_blank", rel: "noopener", "data-pl-wa": "" } : {})}
        >
          {x.kind === "whatsapp" ? <WhatsAppIcon /> : null}{x.label}
        </a>
      ))}
    </div>
  );
}

/** Top of a landing page: promise and proof on one side, the quote form on the other. */
export function LandingHero(p: { crumbs?: { label: string; href?: string }[]; forText?: string; h1Text: string; introText: string; photo: Photo; points: { text: string }[]; badges?: { src: string; alt: string; text: string }[]; form: LandingFormProps }) {
  return (
    <section className={`pp-hero ld-hero${p.crumbs ? "" : " ld-top"}`}>
      <div className="pp-wrap">
        {p.crumbs ? (
          <nav aria-label="Breadcrumb">
            <ol className="pp-crumbs">{p.crumbs.map((c) => (c.href ? <li key={c.label}><a href={c.href}>{c.label}</a></li> : <li key={c.label} aria-current="page">{c.label}</li>))}</ol>
          </nav>
        ) : null}
        <div className="ld-hero-grid">
          <div className="ld-say">
            {p.forText ? <p className="ld-for">{p.forText}</p> : null}
            <h1 className="alt-font">{p.h1Text}</h1>
            <p className="pp-intro">{p.introText}</p>
            <ul className="ld-points">{p.points.map((x) => <li key={x.text}>{x.text}</li>)}</ul>
          </div>
          <LandingForm {...p.form} />
          <div className="ld-see">
            <Img src={p.photo.src} alt={p.photo.alt} fetchPriority="high" sizes="(max-width: 960px) 100vw, 600px" style={{ objectPosition: p.photo.position }} />
            {p.badges ? <ul>{p.badges.map((b) => <li key={b.text}><Img src={b.src} alt={b.alt} />{b.text}</li>)}</ul> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Logos of clients in plain rows. */
export function ClientStrip(p: { h2Text: string; leadText: string; logos: { src: string; alt: string }[]; namesText?: string }) {
  return (
    <section className="pp-band">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <ul className="ld-logos">{p.logos.map((l) => <li key={l.src}><Img src={l.src} alt={l.alt} loading="lazy" /></li>)}</ul>
        {p.namesText ? <p className="pp-lead">{p.namesText}</p> : null}
      </div>
    </section>
  );
}

/** Kinds of places, each with a photo. */
export function UseCards(p: { id?: string; sky?: boolean; h2Text: string; leadText: string; items: { h3Text: string; text: string; photo: Photo }[] }) {
  return (
    <section className={`pp-band${p.sky ? " pp-sky" : ""}`} id={p.id}>
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <ul className={`pp-more ld-uses${p.items.length % 4 === 0 ? " pp-four" : ""}`}>
          {p.items.map((x) => (
            <li key={x.h3Text}>
              <Img src={x.photo.src} alt={x.photo.alt} loading="lazy" sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 400px" style={{ objectPosition: x.photo.position }} />
              <div><h3 className="alt-font">{x.h3Text}</h3><p>{x.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export type Card = { href: string; imgSrc: string; imgAlt: string; text: string };

/** Product cards; age and size come from the product pages. */
export function ProductCards({ items, formId, details }: { items: Card[]; formId: string; details?: boolean }) {
  return (
    <ul className="pp-more ld-products">
      {items.map((i) => {
        const m = modelFacts(i.href);
        return (
          <li key={i.href}>
            <Img src={i.imgSrc} alt={i.imgAlt} loading="lazy" sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 400px" />
            <div>
              <h3 className="alt-font pr-name">{m.name}</h3>
              <p>{i.text}</p>
              <dl className="pr-facts">
                {m.age ? <div><dt>Age</dt><dd>{m.age}</dd></div> : m.people ? <div><dt>Children at a time</dt><dd>{m.people}</dd></div> : null}
                {m.safeLabel ? <div><dt>Safe play area</dt><dd>{m.safeLabel}</dd></div> : null}
              </dl>
              <span className="pp-pair">
                <a className="pp-btn" href={`#${formId}`} data-q={m.name} aria-label={`Get a quote for ${m.name}`}>Get a quote</a>
                {details ? <a className="pp-btn pp-line" href={i.href} aria-label={`View ${m.name}`}>View product</a> : null}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function LandingProducts(p: { sky?: boolean; h2Text: string; leadText: string; items: Card[]; formId: string; details?: boolean }) {
  return (
    <section className={`pp-band${p.sky ? " pp-sky" : ""}`} id="products">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <ProductCards items={p.items} formId={p.formId} details={p.details} />
      </div>
    </section>
  );
}

/** What happens after the enquiry, in order. */
export function Steps(p: { sky?: boolean; h2Text: string; leadText?: string; items: { h3Text: string; text: string }[] }) {
  return (
    <section className={`pp-band${p.sky ? " pp-sky" : ""}`}>
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        {p.leadText ? <p className="pp-lead">{p.leadText}</p> : null}
        <ol className="ld-steps">{p.items.map((x) => <li key={x.h3Text}><h3 className="alt-font">{x.h3Text}</h3><p>{x.text}</p></li>)}</ol>
      </div>
    </section>
  );
}

/** Photos of finished sites; each opens in the site's lightbox (data-group, lib/behaviors.ts). */
export function SitePhotos(p: { sky?: boolean; h2Text: string; leadText: string; photos: Photo[] }) {
  return (
    <section className={`pp-band${p.sky ? " pp-sky" : ""}`} id="photos">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <ul className="ld-photos">
          {p.photos.map((x) => (
            <li key={x.src}><a href={srcFor(x.src)} data-group="site-photos" aria-label={`Open photo: ${x.alt}`}><Img src={x.src} alt={x.alt} loading="lazy" sizes="(max-width: 820px) 50vw, 300px" style={{ objectPosition: x.position }} /></a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Reviews(p: { h2Text: string; items: { quoteText: string; nameText: string; orgText?: string }[] }) {
  return (
    <section className="pp-band">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <ul className="ld-reviews" data-n={p.items.length}>
          {p.items.map((x) => <li key={x.nameText}><figure><blockquote>{x.quoteText}</blockquote><figcaption><b>{x.nameText}</b>{x.orgText}</figcaption></figure></li>)}
        </ul>
      </div>
    </section>
  );
}

type Question = { qText: string; answers: { text: Rich }[]; list?: { text: string }[] };

function Questions({ items, open }: { items: Question[]; open?: boolean }) {
  return (
    <div className="pp-info">
      {items.map((x, i) => (
        <details key={x.qText} open={open && i === 0}>
          <summary className="alt-font">{x.qText}</summary>
          <div className="pp-body">
            {x.answers.map((a, n) => <p key={n}><R v={a.text} /></p>)}
            {x.list ? <ul>{x.list.map((l) => <li key={l.text}>{l.text}</li>)}</ul> : null}
          </div>
        </details>
      ))}
    </div>
  );
}

export function Faq(p: { sky?: boolean; h2Text: string; items: Question[] }) {
  return (
    <section className={`pp-band${p.sky ? " pp-sky" : ""}`} id="faq">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <Questions items={p.items} open />
      </div>
    </section>
  );
}

/** Text page (FAQ, privacy, terms): heading, and links to its parts beside the text. */
export function TextPage(p: { crumbs: { label: string; href?: string }[]; h1Text: string; introText?: string; navText: string; parts: { id: string; h2Text: string; questions?: Question[]; paragraphs?: { text: Rich }[]; list?: { labelText?: string; text: string }[] }[]; endText?: string }) {
  return (
    <>
      <section className="pp-hero ld-title">
        <div className="pp-wrap">
          <nav aria-label="Breadcrumb">
            <ol className="pp-crumbs">{p.crumbs.map((c) => (c.href ? <li key={c.label}><a href={c.href}>{c.label}</a></li> : <li key={c.label} aria-current="page">{c.label}</li>))}</ol>
          </nav>
          <h1 className="alt-font">{p.h1Text}</h1>
          {p.introText ? <p className="pp-intro">{p.introText}</p> : null}
        </div>
      </section>
      <section className="pp-band">
        <div className="pp-wrap ld-text">
          <nav aria-label={p.navText}>
            <p className="alt-font">{p.navText}</p>
            <ol>{p.parts.map((x) => <li key={x.id}><a href={`#${x.id}`}>{x.h2Text}</a></li>)}</ol>
          </nav>
          <div>
            {p.parts.map((x) => (
              <div className="ld-part" id={x.id} key={x.id}>
                <h2 className="alt-font">{x.h2Text}</h2>
                {x.paragraphs?.map((t, i) => <p key={i}><R v={t.text} /></p>)}
                {x.list ? <ul>{x.list.map((l) => <li key={l.text}>{l.labelText ? <b>{l.labelText} </b> : null}{l.text}</li>)}</ul> : null}
                {x.questions ? <Questions items={x.questions} /> : null}
              </div>
            ))}
            {p.endText ? <p className="ld-end">{p.endText}</p> : null}
          </div>
        </div>
      </section>
    </>
  );
}

/** Last call before the footer. */
export function CtaBand(p: { h2Text: string; leadText: string; actions: Action[] }) {
  return (
    <section className="pp-band pp-sky ld-cta">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <Actions items={p.actions} />
      </div>
    </section>
  );
}
