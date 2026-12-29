import PodcastVideo from "@/components/pages/home/PodcastVideo";
import Img from "@/components/ui/Img";
import PersonSocial from "@/components/ui/PersonSocial";
import authors from "@/content/blog-authors.json";
import R, { type Rich } from "@/components/ui/Rich";
import { SITE } from "@/lib/site";

export type Photo = { src: string; alt: string };

/** The director's words beside his portrait. */
export function DirectorQuote(p: { photo: Photo; quoteText: string; nameText: string; roleText: string }) {
  return (
    <section className="pp-band">
      <div className="pp-wrap co-quote">
        <Img src={p.photo.src} alt={p.photo.alt} loading="lazy" sizes="(max-width: 820px) 260px, 380px" />
        <figure>
          <blockquote className="alt-font">{p.quoteText}</blockquote>
          <figcaption><b>{p.nameText}</b>{p.roleText}</figcaption>
          <PersonSocial name={p.nameText} links={authors.find((x) => x.name === p.nameText)?.links} />
        </figure>
      </div>
    </section>
  );
}

/** Company history, one step per year. */
export function Story(p: { h2Text: string; leadText: string; items: { yearText: string; h3Text: string; paragraphs: { text: string }[]; photo?: Photo; captionText?: string }[] }) {
  return (
    <section className="pp-band pp-sky" id="story">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <ol className="co-story">
          {p.items.map((x) => (
            <li key={x.yearText}>
              <span className="co-year alt-font">{x.yearText}</span>
              <div>
                <h3 className="alt-font">{x.h3Text}</h3>
                {x.paragraphs.map((t) => <p key={t.text}>{t.text}</p>)}
              </div>
              {x.photo ? (
                <figure>
                  <Img src={x.photo.src} alt={x.photo.alt} loading="lazy" sizes="(max-width: 820px) 100vw, 400px" />
                  {x.captionText ? <figcaption>{x.captionText}</figcaption> : null}
                </figure>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** What the company believes in, each with its drawing. */
export function Values(p: { h2Text: string; leadText: string; items: { text: string; photo: Photo }[] }) {
  return (
    <section className="pp-band">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <ul className="co-values">
          {p.items.map((x) => <li key={x.text}><Img src={x.photo.src} alt={x.photo.alt} loading="lazy" sizes="180px" /><p className="alt-font">{x.text}</p></li>)}
        </ul>
      </div>
    </section>
  );
}

/** Wide photo beside a short text and a link. */
export function PhotoBand(p: { sky?: boolean; flip?: boolean; h2Text: string; paragraphs: { text: Rich }[]; photo: Photo; link?: { label: string; href: string }; more?: { label: string; href: string } }) {
  return (
    <section className={`pp-band${p.sky ? " pp-sky" : ""}`}>
      <div className={`pp-wrap co-band${p.flip ? " co-flip" : ""}`}>
        <Img src={p.photo.src} alt={p.photo.alt} loading="lazy" sizes="(max-width: 820px) 100vw, 680px" />
        <div>
          <h2 className="alt-font">{p.h2Text}</h2>
          {p.paragraphs.map((x, i) => <p key={i}><R v={x.text} /></p>)}
          {p.link ? <a className="pp-btn pp-line" href={p.link.href}>{p.link.label}</a> : null}
          {p.more ? <a className="co-more" href={p.more.href}>{p.more.label}</a> : null}
        </div>
      </div>
    </section>
  );
}

/** The company podcast; the YouTube player loads only after a click (schema.video in the page's JSON). */
export function VideoStory(p: { h2Text: string; leadText: string; videoId: string; videoTitle: string; photo: Photo; chapters: { label: string; time: string }[] }) {
  return (
    <section className="pp-band co-dark" id="video">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <div className="co-watch">
          <PodcastVideo id={p.videoId} title={p.videoTitle} label={`Play video: ${p.videoTitle}`} chapters={p.chapters}>
            <Img src={p.photo.src} alt={p.photo.alt} loading="lazy" sizes="(max-width: 960px) 100vw, 800px" />
          </PodcastVideo>
        </div>
        <p className="co-channel"><a href={SITE.social.youtube} target="_blank" rel="noopener">Watch more on our YouTube channel</a></p>
      </div>
    </section>
  );
}
