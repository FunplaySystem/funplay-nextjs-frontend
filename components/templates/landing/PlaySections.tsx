import { STATES } from "@/lib/site";
import { ProductCards, type Card } from "./LandingSections";

/*
  Sections of the two ad pages for builders & societies and for schools. The data-pl-* attributes are
  read by /js/play-lp.js: tabs, video, catalogue form, and the events it sends to Google Tag Manager.
*/

/** Products of the three ranges, one tab each. */
export function RangeTabs(p: { h2Text: string; leadText: string; formId: string; tabs: { id: string; label: string; text: string; items: Card[] }[] }) {
  return (
    <section className="pp-band pp-sky" id="products" data-pl-tabs="">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <div role="tablist" aria-label="Product ranges" className="ld-tabs">
          {p.tabs.map((t, i) => <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-controls={`panel-${t.id}`} aria-selected={i === 0} tabIndex={i ? -1 : 0} data-pl-tab={t.id}>{t.label}</button>)}
        </div>
        {p.tabs.map((t, i) => (
          <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={i !== 0} data-pl-panel={t.id}>
            <p className="pp-lead">{t.text}</p>
            <ProductCards items={t.items} formId={p.formId} />
          </div>
        ))}
        <p className="ld-all"><a href="#catalogue" data-pl-catalogue="" className="pp-btn">Get the full catalogue</a></p>
      </div>
    </section>
  );
}

/** Video that plays without sound while it is on screen. */
export function PlayVideo(p: { h2Text: string; leadText: string; src: string; poster: string; captionText: string }) {
  return (
    <section className="pp-band">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <div className="ld-player" data-pl-player="">
          <video muted playsInline preload="none" poster={p.poster} aria-label={p.captionText}><source src={p.src} type="video/mp4" /></video>
          <button type="button" className="ld-sound" data-pl-v="mute" aria-pressed="false"><span data-pl-sound-label="">Tap for sound</span></button>
          <div className="ld-controls">
            <button type="button" data-pl-v="play" aria-label="Play">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="#fff" data-pl-icon="play"><path d="M7 4v16l13-8z" /></svg>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="#fff" data-pl-icon="pause" style={{ display: "none" }}><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
            </button>
            <input type="range" min={0} max={1000} defaultValue={0} step={1} aria-label="Position in the video" data-pl-v="seek" />
            <span data-pl-time="">0:00</span>
            <button type="button" data-pl-v="fs" aria-label="Full screen"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" /></svg></button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Names of clients without a logo. */
export function NameList(p: { h2Text: string; leadText: string; names: { text: string }[] }) {
  return (
    <section className="pp-band">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <ul className="ld-names">{p.names.map((n) => <li key={n.text}>{n.text}</li>)}</ul>
      </div>
    </section>
  );
}

/** Catalogue request (/api/download): the thank-you page then starts the download. */
export function CatalogueForm(p: { audience: "builders" | "schools"; h2Text: string; leadText: string; types: string[]; typeDefault?: string; buttonText: string }) {
  return (
    // the script reads the audience from these two class names
    <div className={`pl-page pl-${p.audience}`}>
      <dialog id="pl-catalogue" className="pl-dialog pp-wrap ld-dialog" aria-labelledby="cat-title" data-audience={p.audience}>
        <div className="ld-form">
          <button type="button" className="ld-close" data-pl-close="" aria-label="Close"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
          <h2 id="cat-title" className="alt-font">{p.h2Text}</h2>
          <p>{p.leadText}</p>
          <form className="pp-quote" data-pl-cat-request="" action="/api/download" method="post" noValidate>
            <div className="pp-field"><label htmlFor="cat-name">Your name</label><input id="cat-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={80} /></div>
            <div className="pp-field"><label htmlFor="cat-phone">Your phone number</label><input id="cat-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" required data-pl-digits="" maxLength={10} /></div>
            <div className="pp-field"><label htmlFor="cat-email">Your email address</label><input id="cat-email" name="email" type="email" autoComplete="email" required maxLength={120} /></div>
            <div className="pp-field"><label htmlFor="cat-city">Your city</label><input id="cat-city" name="location" type="text" autoComplete="address-level2" required minLength={2} maxLength={80} /></div>
            <div className="pp-field"><label htmlFor="cat-state">Your state</label><select id="cat-state" name="state" required defaultValue=""><option value="">Select your state</option>{STATES.map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
            <div className="pp-field"><label htmlFor="cat-type">I am a</label><select id="cat-type" name="customerType" required defaultValue={p.typeDefault ?? ""}><option value="">Please choose</option>{p.types.map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
            <input type="hidden" name="comment" value={`Catalogue request from the ${p.audience} landing page`} />
            <div className="fp-hp" aria-hidden="true"><input type="text" name="website" tabIndex={-1} autoComplete="off" aria-label="Leave this field empty" /></div>
            <p className="ld-error pp-wide" role="alert" data-pl-error="" />
            <button type="submit" className="pp-btn pp-wide">{p.buttonText}</button>
          </form>
        </div>
      </dialog>
    </div>
  );
}
