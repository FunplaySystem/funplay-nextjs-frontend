import R, { type Rich } from "@/components/ui/Rich";

type Fact = { label: string; value: string };

/** Open positions. */
export function Roles(p: { h2Text: string; leadText: string; items: { h3Text: string; text: string; facts: Fact[]; href: string }[]; noteText: Rich }) {
  return (
    <section className="pp-band" id="roles">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <ul className="co-roles">
          {p.items.map((x) => (
            <li key={x.href}>
              <h3 className="alt-font">{x.h3Text}</h3>
              <p>{x.text}</p>
              <dl className="pr-facts">{x.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
              <a className="pp-btn" href={x.href} aria-label={`See the ${x.h3Text} job and apply`}>See job and apply</a>
            </li>
          ))}
        </ul>
        <p className="pp-lead"><R v={p.noteText} /></p>
      </div>
    </section>
  );
}

/** A whole job page: heading, facts and tasks on one side, the application form on the other. */
export function Job(p: {
  crumbs: { label: string; href?: string }[];
  h1Text: string;
  introText: string;
  facts: Fact[];
  groups: { h2Text: string; items: { text: string }[] }[];
  /** the position as it appears in the application mail */
  title: string;
}) {
  return (
    <section className="pp-hero co-job">
      <div className="pp-wrap">
        <nav aria-label="Breadcrumb">
          <ol className="pp-crumbs">{p.crumbs.map((c) => (c.href ? <li key={c.label}><a href={c.href}>{c.label}</a></li> : <li key={c.label} aria-current="page">{c.label}</li>))}</ol>
        </nav>
        <div className="co-job-grid">
          <div>
            <h1 className="alt-font">{p.h1Text}</h1>
            <p className="pp-intro">{p.introText}</p>
            <dl className="pp-facts">{p.facts.map((x) => <div key={x.label}><dt>{x.label}</dt><dd className="alt-font">{x.value}</dd></div>)}</dl>
            {p.groups.map((g) => (
              <div className="co-list" key={g.h2Text}>
                <h2 className="alt-font">{g.h2Text}</h2>
                <ul>{g.items.map((i) => <li key={i.text}>{i.text}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="co-apply" id="apply">
            <h2 className="alt-font">Apply for this job</h2>
            <p>Or email your CV to <a href="mailto:hr@funplaysystems.com">hr@funplaysystems.com</a>.</p>
            {/* sent by lib/behaviors.ts to /api/career */}
            <form action="/api/career" encType="multipart/form-data" id="careerForm" method="post" data-fp-form="career" noValidate>
              <div className="pp-field"><label htmlFor="cf-name">Your name</label><input id="cf-name" type="text" name="name" required minLength={2} maxLength={80} autoComplete="name" /></div>
              <div className="pp-field"><label htmlFor="cf-email">Your email address</label><input id="cf-email" type="email" name="email" required maxLength={120} autoComplete="email" /></div>
              <div className="pp-field"><label htmlFor="cf-phone">Your phone number</label><input id="cf-phone" type="tel" name="phone" required pattern="^[0-9]{10}$" inputMode="numeric" maxLength={10} title="Please enter a valid 10 digit phone number only." autoComplete="tel-national" /></div>
              <div className="pp-field"><label htmlFor="career-cv-resume-file">Your CV <small>(PDF, DOC or DOCX, under 5 MB)</small></label><input id="career-cv-resume-file" type="file" name="career-cv-resume-file" accept=".pdf,.doc,.docx" required /></div>
              <input name="title" type="hidden" value={p.title} />
              <button className="pp-btn" type="submit">Send application</button>
              <p className="co-small">We are committed to protecting your privacy. We will never collect information about you without your explicit consent.</p>
              <div className="form-results d-none" role="status" aria-live="polite" />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
