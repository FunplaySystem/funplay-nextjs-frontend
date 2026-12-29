import EnquiryForm from "@/components/templates/product/EnquiryForm";
import { SITE } from "@/lib/site";

/** Phone numbers and mail addresses. */
function ContactDetails() {
  return (
    <ul className="co-contacts">
      <li><h2 className="alt-font">Sales and quotes</h2><a href={`tel:${SITE.phone.sales.tel}`}>+91 90283 02266</a><a href={`mailto:${SITE.email.sales}`}>{SITE.email.sales}</a></li>
      <li><h2 className="alt-font">Repairs and after-sales</h2><a href={`tel:${SITE.phone.afterSales.tel}`}>+91 73853 00921</a><a href={`mailto:${SITE.email.afterSales}`}>{SITE.email.afterSales}</a></li>
      <li><h2 className="alt-font">Jobs</h2><a href="/careers.html">See open positions</a><a href="mailto:hr@funplaysystems.com">hr@funplaysystems.com</a></li>
    </ul>
  );
}

/** Contact page: how to reach us beside the enquiry form. */
export function ContactMain(p: { crumbs: { label: string; href?: string }[]; h1Text: string; introText: string; formText: string }) {
  return (
    <section className="pp-hero co-contact">
      <div className="pp-wrap">
        <nav aria-label="Breadcrumb">
          <ol className="pp-crumbs">{p.crumbs.map((c) => (c.href ? <li key={c.label}><a href={c.href}>{c.label}</a></li> : <li key={c.label} aria-current="page">{c.label}</li>))}</ol>
        </nav>
        <div className="co-contact-grid">
          <div>
            <h1 className="alt-font">{p.h1Text}</h1>
            <p className="pp-intro">{p.introText}</p>
            <ContactDetails />
          </div>
          <div className="co-apply" id="quote">
            <h2 className="alt-font">{p.formText}</h2>
            <EnquiryForm source="contact-page">
              <textarea id="pq-comment" name="comment" rows={4} maxLength={300} minLength={5} required placeholder="What would you like to build, and how big is the space?" />
            </EnquiryForm>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Factory address and map. */
export function ContactVisit(p: { h2Text: string; nameText: string; addressText: string; noteText: string; map: string }) {
  return (
    <section className="pp-band" id="location">
      <div className="pp-wrap co-visit">
        <div>
          <h2 className="alt-font">{p.h2Text}</h2>
          <address><b>{p.nameText}</b>{p.addressText}</address>
          <p>{p.noteText}</p>
          <a className="pp-btn pp-line" href={SITE.googleBusinessProfile} target="_blank" rel="noopener">Get directions</a>
        </div>
        <iframe src={p.map} title="FunPlay Systems location on Google Maps" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </section>
  );
}

/** Links to the pages that answer most questions. */
export function HelpLinks(p: { h2Text: string; items: { h3Text: string; text: string; href: string }[] }) {
  return (
    <section className="pp-band pp-sky">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <ul className="co-help">{p.items.map((x) => <li key={x.href}><a href={x.href}><h3 className="alt-font">{x.h3Text}</h3><span>{x.text}</span></a></li>)}</ul>
      </div>
    </section>
  );
}
