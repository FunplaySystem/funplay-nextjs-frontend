import QuoteMessage from "@/components/templates/product/QuoteMessage";
import { STATES } from "@/lib/site";

export type LandingFormProps = {
  /** anchor of the form; "Get a quote" buttons on the page point to it */
  id: string;
  h2Text: string;
  leadText: string;
  /** name of the form in the enquiry mail */
  source: string;
  org?: { name: "companyname" | "institutionname"; label: string };
  role?: { name: "typeOfProject" | "customerType"; label: string; options: string[] };
  buttonText: string;
  noteText: string;
  /** sent by /js/play-lp.js, which also reports the enquiry to Google Tag Manager; otherwise by lib/behaviors.ts */
  play?: boolean;
};

/** Quote form of the landing pages: /api/contact, then /thank-you.html. */
export default function LandingForm(p: LandingFormProps) {
  const hook = p.play ? { "data-pl-enquiry": "" } : { "data-fp-form": "contact" };
  return (
    <div className="ld-form" id={p.id}>
      <h2 className="alt-font">{p.h2Text}</h2>
      <p>{p.leadText}</p>
      <form action="/api/contact" method="post" className="pp-quote" noValidate {...hook}>
        <div className="pp-field"><label htmlFor="en-name">Your name</label><input id="en-name" type="text" name="name" required minLength={2} maxLength={80} autoComplete="name" /></div>
        {p.org ? <div className="pp-field"><label htmlFor="en-org">{p.org.label}</label><input id="en-org" type="text" name={p.org.name} required minLength={2} maxLength={120} autoComplete="organization" /></div> : null}
        <div className="pp-field"><label htmlFor="en-phone">Your phone number</label><input id="en-phone" type="tel" name="phone" pattern="^[0-9]{10}$" inputMode="numeric" maxLength={10} title="Please enter a valid 10 digit phone number only." required autoComplete="tel-national" {...(p.play ? { "data-pl-digits": "" } : {})} /></div>
        <div className="pp-field"><label htmlFor="en-email">Your email address</label><input id="en-email" type="email" name="email" required maxLength={120} autoComplete="email" /></div>
        <div className="pp-field"><label htmlFor="en-city">Your city</label><input id="en-city" type="text" name="location" required minLength={2} maxLength={80} autoComplete="address-level2" /></div>
        <div className="pp-field"><label htmlFor="en-state">Your state</label><select id="en-state" name="state" required defaultValue=""><option value="">Select your state</option>{STATES.map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
        {p.role ? <div className={`pp-field${p.org ? " pp-wide" : ""}`}><label htmlFor="en-role">{p.role.label}</label><select id="en-role" name={p.role.name} required defaultValue=""><option value="">Please choose</option>{p.role.options.map((s) => <option key={s} value={s}>{s}</option>)}</select></div> : null}
        <div className="pp-field pp-wide"><label htmlFor="en-msg">Your message</label><QuoteMessage id="en-msg" name="a play area" range /></div>
        <input type="hidden" name="source" value={p.source} />
        <div className="fp-hp" aria-hidden="true"><input type="text" name="website" tabIndex={-1} autoComplete="off" aria-label="Leave this field empty" /></div>
        {p.play ? <p className="ld-error pp-wide" role="alert" data-pl-error="" /> : null}
        <div className="pp-send pp-wide"><button className="pp-btn" type="submit">{p.buttonText}</button><p>{p.noteText}</p></div>
        {p.play ? null : <div className="form-results pp-wide d-none" role="status" aria-live="polite" />}
      </form>
    </div>
  );
}
