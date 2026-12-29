import Img from "@/components/ui/Img";
import { SITE } from "@/lib/site";

export type ThankYouProps = {
  title: string;
  subtitle: string;
  message: string;
  buttonText: string;
  installations: string;
  googleRating: number;
  cardsTitle: string;
  cards: { title: string; text: string; href: string; imgSrc: string; colour: "lilac" | "mint" | "peach" }[];
  callTitle: string;
  callText: string;
};

const STAR = "M12 1.8l3.15 6.4 7.05 1.02-5.1 4.97 1.2 7.02L12 17.9l-6.3 3.31 1.2-7.02-5.1-4.97 7.05-1.02z";

function Stars({ fill }: { fill: string }) {
  return (
    <svg viewBox="0 0 120 24" fill={fill}>
      {[0, 24, 48, 72, 96].map((x) => <path key={x} d={STAR} transform={`translate(${x} 0)`} />)}
    </svg>
  );
}

function StatIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="ty-stat-icon">
      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
    </span>
  );
}

/** /thank-you.html: message, key figures with the Google rating, product cards and call strip (styles: public/css/pages/thank-you.css). */
export default function ThankYou(p: ThankYouProps) {
  // worked out when the site is built
  const years = new Date().getFullYear() - SITE.foundingYear;
  return (
    <div className="ty">
      <section className="ty-hero">
        <Img src="/images/archies-product-catalogue.webp" alt="" sizes="390px" className="ty-art ty-art-left" />
        <Img src="/images/barrel-barrel-product-catalogue.jpg" alt="" sizes="390px" className="ty-art ty-art-right" />
        <div className="container">
          <h1>{p.title}</h1>
          <p className="ty-sub">{p.subtitle}</p>
          <p className="ty-msg">{p.message}</p>
          <a className="ty-btn ty-btn-red" href="/">{p.buttonText}</a>
        </div>
      </section>

      <section className="ty-proof" aria-label="FunPlay at a glance">
        <div className="container ty-proof-row">
          <div className="ty-stat">
            <StatIcon><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8M12 6.5v5M9.5 9h5" /></StatIcon>
            <span><strong>{years}+</strong><span className="ty-label">Years of Expertise</span></span>
          </div>
          <div className="ty-stat">
            <StatIcon><path d="M4 21V5a2 2 0 0 1 4 0v16M4 10h4M4 15h4M8 6c6 0 5 12 13 12" /><path d="M8 11c4 1 4 10 13 10" /></StatIcon>
            <span><strong>{p.installations}</strong><span className="ty-label">Installations</span></span>
          </div>
          <a className="ty-google" href={SITE.googleBusinessProfile} target="_blank" rel="noopener" aria-label={`Google Reviews: rated ${p.googleRating} out of 5`}>
            <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
              <path fill="#ea4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
              <path fill="#4285f4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
              <path fill="#fbbc05" d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56z" />
              <path fill="#34a853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
            </svg>
            <span>
              <span className="ty-google-title">Google Reviews</span>
              <span className="ty-google-score">
                <strong>{p.googleRating}/5</strong>
                <span className="ty-stars" aria-hidden="true">
                  <Stars fill="#d9dee4" />
                  <span style={{ width: `${p.googleRating * 20}%` }}><Stars fill="#fbbc04" /></span>
                </span>
              </span>
            </span>
          </a>
        </div>
      </section>

      <section className="ty-services">
        <div className="container">
          <h2>{p.cardsTitle}</h2>
          <ul>
            {p.cards.map((c) => (
              <li key={c.title}>
                <a className={`ty-card ty-${c.colour}`} href={c.href}>
                  <span className="ty-card-pic"><Img src={c.imgSrc} alt="" sizes="180px" /></span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ty-talk">
        <div className="container ty-talk-row">
          <div>
            <h2>{p.callTitle}</h2>
            <p>{p.callText}</p>
          </div>
          <div className="ty-talk-actions">
            <a className="ty-btn ty-btn-dark" href={`tel:${SITE.phone.sales.tel}`}>Call us now</a>
            <a className="ty-btn ty-btn-line" href={`https://wa.me/${SITE.phone.sales.tel.slice(1)}`} target="_blank" rel="noopener">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    </div>
  );
}
