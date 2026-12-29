import { CUSTOMER_TYPES, STATES } from "@/lib/site";

/** The site's enquiry form (sent by lib/behaviors.ts to /api/contact, then /thank-you.html). `children` is the message box. */
export default function EnquiryForm({ source, children }: { source: string; children: React.ReactNode }) {
  return (
    <form action="/api/contact" method="post" className="pp-quote" data-fp-form="contact" noValidate>
      <div className="pp-field"><label htmlFor="pq-name">Your name</label><input id="pq-name" type="text" name="name" required minLength={2} maxLength={80} autoComplete="name" /></div>
      <div className="pp-field"><label htmlFor="pq-phone">Your phone number</label><input id="pq-phone" type="tel" name="phone" pattern="^[0-9]{10}$" inputMode="numeric" maxLength={10} title="Please enter a valid 10 digit phone number only." required autoComplete="tel-national" /></div>
      <div className="pp-field"><label htmlFor="pq-email">Your email address</label><input id="pq-email" type="email" name="email" required maxLength={120} autoComplete="email" /></div>
      <div className="pp-field"><label htmlFor="pq-location">Your location</label><input id="pq-location" type="text" name="location" required minLength={2} maxLength={80} autoComplete="address-level2" /></div>
      <div className="pp-field"><label htmlFor="pq-state">Your state</label><select id="pq-state" name="state" required defaultValue=""><option value="">Select your state</option>{STATES.map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
      <div className="pp-field"><label htmlFor="pq-type">Your category</label><select id="pq-type" name="customerType" required defaultValue=""><option value="">Select your category</option>{CUSTOMER_TYPES.map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
      <div className="pp-field pp-wide"><label htmlFor="pq-comment">Your message</label>{children}</div>
      <input type="hidden" name="source" value={source} />
      <div className="fp-hp" aria-hidden="true"><input type="text" name="website" tabIndex={-1} autoComplete="off" aria-label="Leave this field empty" /></div>
      <div className="pp-send pp-wide">
        <button className="pp-btn" type="submit">Send enquiry</button>
        <p>We are committed to protecting your privacy. We will never collect information about you without your explicit consent.</p>
      </div>
      <div className="form-results pp-wide d-none" role="status" aria-live="polite" />
    </form>
  );
}
