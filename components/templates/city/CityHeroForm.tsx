import Img from "@/components/ui/Img";
import { CUSTOMER_TYPES, SITE, STATES } from "@/lib/site";
import shared from "@/content/shared-sections.json";
import type { Photo } from "./CityLanding";

export type CityHeroFormProps = {
  crumbs: { label: string; href?: string }[];
  title: string;
  points: string[];
  /** line under the heading; the shared one if left out */
  tagline?: string;
  photo: Photo;
  formTitle: string;
  /** form name shown in the lead email */
  source?: string;
};

/** Banner of the new city page design: heading, Google rating and a short enquiry form (posts to /api/contact, lib/behaviors.ts). */
export default function CityHeroForm(p: CityHeroFormProps) {
  const { badge, tagline, googleRating } = shared.CityLanding.hero;
  return (
    <section className="fp-hero">
      <Img src={p.photo.src} alt={p.photo.alt} className="fp-hero-photo" sizes="100vw" fetchPriority="high" />
      <div className="container fp-hero-grid">
        <div className="fp-hero-text">
          <nav aria-label="Breadcrumb">
            <ol className="fp-hero-crumbs">
              {p.crumbs.map((c) => (c.href ? <li key={c.label}><a href={c.href}>{c.label}</a></li> : <li key={c.label} aria-current="page">{c.label}</li>))}
            </ol>
          </nav>
          <p className="fp-hero-badge">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 1.5 21 5v6.5c0 5.2-3.7 9.6-9 11-5.3-1.4-9-5.8-9-11V5z" /><path d="m7.8 12 3 3 5.4-6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {badge}
          </p>
          <h1 className="alt-font">{p.title}</h1>
          <p className="fp-hero-tagline alt-font">{p.tagline ?? tagline}</p>
          <ul className="fp-ticks">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="fp-hero-links">
            <a href="#testimonials">
              <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" /><path d="m10 8 6 4-6 4z" fill="#fff" /></svg>
              Watch customer testimonials
            </a>
            <a href="/files/Funplay-Originals.pdf">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 1h10l5 5v17H5z" /><path d="M8.5 10h8M8.5 14h8M8.5 18h5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" /></svg>
              Download catalogue
            </a>
          </div>
          <div>
            <a className="fp-hero-rating" href={SITE.googleBusinessProfile} target="_blank" rel="noopener" aria-label={`Google Reviews: rated ${googleRating} out of 5`}>
              <svg aria-hidden="true" viewBox="0 0 48 48">
                <path fill="#ea4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285f4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#fbbc05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34a853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              <span className="fp-hero-rating-text">
                <span className="fp-hero-rating-label">Google Reviews</span>
                <strong>{googleRating}/5</strong>
                <span className="fp-hero-stars" aria-hidden="true"><span style={{ width: `${googleRating * 20}%` }}>★★★★★</span>★★★★★</span>
              </span>
            </a>
          </div>
        </div>
        <div className="fp-hero-card">
          <h2 className="alt-font">{p.formTitle}</h2>
          <form action="/api/contact" method="post" data-fp-form="contact" noValidate>
            <div>
              <label htmlFor="hero-name" className="visually-hidden">Your name</label>
              <input id="hero-name" type="text" name="name" placeholder="Your name*" required minLength={2} maxLength={80} autoComplete="name" />
            </div>
            <div>
              <label htmlFor="hero-email" className="visually-hidden">Email address</label>
              <input id="hero-email" type="email" name="email" placeholder="Email address*" required maxLength={120} autoComplete="email" />
            </div>
            <div>
              <label htmlFor="hero-phone" className="visually-hidden">Mobile number</label>
              <input id="hero-phone" type="tel" name="phone" placeholder="Mobile number*" pattern="^[0-9]{10}$" title="Please enter a valid 10 digit phone number" inputMode="numeric" maxLength={10} required autoComplete="tel-national" data-fp-digits="" />
            </div>
            <div>
              <label htmlFor="hero-location" className="visually-hidden">Project location</label>
              <input id="hero-location" type="text" name="location" placeholder="Project location*" required minLength={2} maxLength={80} autoComplete="address-level2" />
            </div>
            <div>
              <label htmlFor="hero-state" className="visually-hidden">State</label>
              <select id="hero-state" name="state" required defaultValue="" autoComplete="address-level1">
                <option value="">Select state*</option>
                {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="hero-category" className="visually-hidden">Your category</label>
              <select id="hero-category" name="customerType" required defaultValue="">
                <option value="">Select your category*</option>
                {CUSTOMER_TYPES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="hero-message" className="visually-hidden">Message</label>
              <textarea id="hero-message" name="comment" rows={3} placeholder="Message*" required minLength={2} maxLength={300}></textarea>
            </div>
            <input type="hidden" name="source" value={p.source ?? "city-hero"} />
            <div className="fp-hp" aria-hidden="true"><input type="text" name="website" tabIndex={-1} autoComplete="off" aria-label="Leave this field empty" /></div>
            <button type="submit">Get a Free Quote</button>
            <div className="form-results d-none" role="status" aria-live="polite"></div>
          </form>
        </div>
      </div>
    </section>
  );
}
