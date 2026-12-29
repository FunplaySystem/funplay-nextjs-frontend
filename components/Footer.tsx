import { NAV, SITE } from "@/lib/site";

/** One 1440px stretch of the playground skyline. It repeats, so the track can scroll without a visible seam. */
function Scene() {
  return (
    <svg className="fp-scene" viewBox="0 0 1440 170" preserveAspectRatio="xMidYMax slice">
      <g fill="none" stroke="#15171c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M196 172L224 62L252 172M396 172L424 62L452 172M224 62H424" />
        <path strokeWidth="3" d="M270 62V132M298 62V132M340 62L322 128M368 62L350 134" />
        <path d="M266 134H302M318 128L354 137" />
        <path d="M640 172V44M742 172V44M640 96H742M640 72H742" />
        <path strokeWidth="4" d="M657 72V96M674 72V96M691 72V96M708 72V96M725 72V96" />
        <path d="M640 98L600 172M625 126H640M612 150H640" strokeWidth="5" />
        <path d="M1000 172A96 96 0 0 1 1192 172M1048 172A48 96 0 0 1 1144 172M1096 172V76M1010 132H1182M1034 100H1158" strokeWidth="5" />
        <path d="M1262 124L1402 154M1276 126V108M1388 150V132" />
        <path d="M530 172C516 166 544 160 530 154C516 148 544 142 530 136" strokeWidth="5" />
      </g>
      <g fill="#15171c">
        <path d="M622 48L691 4L760 48Z" />
        <path d="M1318 172L1332 136L1346 172Z" />
        <path d="M496 118C496 106 508 104 514 112C522 120 536 118 542 106C546 96 562 96 566 106C568 112 564 116 558 116C558 130 546 138 530 138C510 138 498 132 496 118Z" />
        <path d="M88 172V120H98V172Z" />
        <circle cx="93" cy="92" r="38" />
        <circle cx="62" cy="112" r="22" />
        <circle cx="124" cy="110" r="24" />
        <path d="M940 172V136H947V172Z" />
        <circle cx="943" cy="118" r="25" />
      </g>
      <path d="M744 92C790 94 800 154 852 156H878" fill="none" stroke="#d74951" strokeWidth="15" strokeLinecap="round" />
    </svg>
  );
}

function SocialLink({ href, label, size = 22, children }: { href: string; label: string; size?: number; children: React.ReactNode }) {
  return (
    <a className="fp-icon" href={href} aria-label={label} target="_blank" rel="noopener">
      <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </a>
  );
}

/** Site footer. Styles: styles/footer.css. Link columns: NAV.footer in lib/site.ts. */
export default function Footer() {
  const year = Math.max(2027, new Date().getFullYear()); // 2027 now, then moves on by itself each year
  return (
    <footer className="fp-footer">
      <div className="fp-skyline" aria-hidden="true">
        <div className="fp-skyline-track">
          {[0, 1, 2, 3].map((i) => <Scene key={i} />)}
        </div>
      </div>
      <div className="fp-ground">
        <div className="fp-wrap">
          <div className="fp-contact">
            <div className="fp-pitch">
              <h2 className="fp-title">Planning a play area? Let’s talk.</h2>
              {/* opens the enquiry popup that PageShell puts on every page */}
              <a className="fp-button popup-with-form" href="#contact-form">Get a quote</a>
            </div>
            <div className="fp-details">
              <div className="fp-detail">
                <h3 className="fp-label">Sales and quotes</h3>
                <a className="fp-phone" href={`tel:${SITE.phone.sales.tel}`}>+91 90283 02266</a>
                <a className="fp-mail" href={`mailto:${SITE.email.sales}`}>{SITE.email.sales}</a>
              </div>
              <div className="fp-detail">
                <h3 className="fp-label">Repairs and after-sales</h3>
                <a className="fp-phone" href={`tel:${SITE.phone.afterSales.tel}`}>+91 73853 00921</a>
                <a className="fp-mail" href={`mailto:${SITE.email.afterSales}`}>{SITE.email.afterSales}</a>
              </div>
              <div className="fp-detail">
                <h3 className="fp-label">Visit us</h3>
                <address className="fp-address">Unit No. 5, S. Nanda Business Park, opposite Anupam Stationery, Sagpada, Kaman Bhiwandi Road, Vasai East, Maharashtra 401208</address>
                <p className="fp-hours">Mon to Sat, 9:30 am to 5:30 pm</p>
                <a className="fp-map" href="https://www.google.com/maps?cid=5346922967195141912" target="_blank" rel="noopener">Get directions</a>
              </div>
            </div>
          </div>
          <div className="fp-links">
            <div className="fp-brand">
              <a className="fp-logo" href="/">
                <img className="fp-logoimg" src="/images/logo-white.png" alt="FunPlay Systems home" width={216} height={92} loading="lazy" />
              </a>
              <p className="fp-about">Designer, manufacturer and supplier of outdoor play equipment. Making playgrounds since 2002, with 15,000+ installations across India.</p>
              <div className="fp-social">
                <SocialLink href={SITE.social.facebook} label="Facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></SocialLink>
                <SocialLink href={SITE.social.linkedin} label="LinkedIn"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></SocialLink>
                <SocialLink href={SITE.social.youtube} label="YouTube" size={24}><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9l5 3-5 3z" /></SocialLink>
                <SocialLink href={SITE.social.instagram} label="Instagram"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></SocialLink>
              </div>
            </div>
            <nav className="fp-nav" aria-label="Footer">
              {NAV.footer.map((group) => (
                <div className="fp-group" key={group.title}>
                  <h3 className="fp-heading">{group.title}</h3>
                  {group.links.map((l) => (
                    <a className={l.strong ? "fp-link fp-strong" : "fp-link"} href={l.href} key={l.href}>{l.label}</a>
                  ))}
                </div>
              ))}
            </nav>
          </div>
          <div className="fp-legal">
            <span className="fp-copy">© {year} Fun Play Systems Pvt. Ltd.</span>
            <a className="fp-small" href="/privacy-policy.html">Privacy policy</a>
            <a className="fp-small" href="/terms-of-service.html">Terms of service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
