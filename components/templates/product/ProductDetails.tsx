import Img from "@/components/ui/Img";
import shared from "@/content/shared-sections.json";

export type ProductDetailsProps = {
  spec: { label: string; value: string }[];
  drawing?: { imgSrc: string; imgAlt: string };
  careText?: string;
  /** warranty wording of this product; products with the full terms have none */
  warrantyText?: string;
  /** installation guide and full warranty terms (the same for all of them, content/shared-sections.json) */
  guide?: boolean;
};

/** Specifications, installation, care and warranty, one under the other. */
export default function ProductDetails(p: ProductDetailsProps) {
  const { installation, warranty } = shared.ProductDetails;
  return (
    <section className="pp-band">
      <div className="pp-wrap">
        <h2 className="alt-font">Product details</h2>
        <div className="pp-info">
          <details open>
            <summary className="alt-font">Specifications</summary>
            <div className="pp-body">
              <table className="pp-spec"><tbody>{p.spec.map((r) => <tr key={r.label}><th scope="row">{r.label}</th><td>{r.value}</td></tr>)}</tbody></table>
              {p.drawing ? <Img className="pp-drawing" src={p.drawing.imgSrc} alt={p.drawing.imgAlt} loading="lazy" sizes="(max-width: 940px) 100vw, 900px" /> : null}
            </div>
          </details>
          {p.guide ? (
            <details>
              <summary className="alt-font">Installation</summary>
              <div className="pp-body">
                <p>{installation.pText}</p>
                <div className="pp-how">
                  {installation.methods.map((m) => (
                    <div key={m.h3Text}><Img src={m.imgSrc} alt={m.imgAlt} loading="lazy" sizes="(max-width: 560px) 100vw, 440px" /><h3 className="alt-font">{m.h3Text}</h3><p>{m.pText}</p></div>
                  ))}
                </div>
                <h3 className="alt-font">{installation.listTitle.text}</h3>
                <ul>{installation.list.map((l) => <li key={l.text}>{l.text}</li>)}</ul>
              </div>
            </details>
          ) : null}
          {p.careText ? (
            <details open={!p.guide}>
              <summary className="alt-font">{p.guide ? "Materials and care" : "Installation and care"}</summary>
              <div className="pp-body"><p>{p.careText}</p></div>
            </details>
          ) : null}
          {p.guide || p.warrantyText ? (
            <details>
              <summary className="alt-font">Warranty</summary>
              <div className="pp-body">
                {p.guide ? (
                  <>
                    <table className="pp-spec"><tbody>{warranty.rows.map((r) => <tr key={r.label}><th scope="row">{r.label}</th><td>{r.value}</td></tr>)}</tbody></table>
                    {p.warrantyText ? <p>{p.warrantyText}</p> : null}
                    {warranty.terms.map((t) => <div key={t.h3Text}><h3 className="alt-font">{t.h3Text}</h3><p>{t.pText}</p></div>)}
                  </>
                ) : <p>{p.warrantyText}</p>}
              </div>
            </details>
          ) : null}
        </div>
      </div>
    </section>
  );
}
