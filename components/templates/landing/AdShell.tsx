import { SITE } from "@/lib/site";

/** Header of the paid-ads pages: no menu, only the phone number and the way to the form. */
export function AdHeader({ formId }: { formId: string }) {
  return (
    <header className="ld-header">
      <div>
        <a href="/"><img src="/images/logo-black.png" alt="FunPlay Systems" width={216} height={92} /></a>
        <a className="ld-phone" href={`tel:${SITE.phone.sales.tel}`} aria-label="Call +91 90283 02266"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg><span>+91 90283 02266</span></a>
        <a className="ld-go" href={`#${formId}`}>Get a quote</a>
      </div>
    </header>
  );
}

export function AdFooter() {
  return (
    <footer className="ld-footer">
      <div>
        <address><b>Fun Play Systems Pvt. Ltd.</b>Unit No. 5, S. Nanda Business Park, Sagpada, Devdhal, Kaman Bhiwandi Road, Vasai East, District Palghar, Maharashtra 401208</address>
        <p><a href={`tel:${SITE.phone.sales.tel}`}>+91 90283 02266</a><a href={`mailto:${SITE.email.sales}`}>{SITE.email.sales}</a></p>
        <p><a href="/privacy-policy.html">Privacy policy</a><a href="/terms-of-service.html">Terms of service</a></p>
      </div>
    </footer>
  );
}
