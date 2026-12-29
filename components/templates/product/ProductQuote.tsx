import EnquiryForm from "./EnquiryForm";
import QuoteMessage from "./QuoteMessage";

export type ProductQuoteProps = {
  name: string;
  sku?: string;
  leadText: string;
  /** range page: the visitor has not chosen a product yet */
  range?: boolean;
  /** name of the form in the enquiry mail */
  source?: string;
  /** what the message box asks for, when it is not the name in the heading */
  forText?: string;
};

/** Quote form at the end of a product, range or project page. */
export default function ProductQuote(p: ProductQuoteProps) {
  return (
    <section className="pp-band" id="quote">
      <div className="pp-wrap">
        <h2 className="alt-font">Get a quote for {p.name}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <EnquiryForm source={p.source ?? (p.range ? "range-page" : "product-page")}>
          <QuoteMessage id="pq-comment" name={p.forText ?? (p.sku ? `${p.name} (${p.sku})` : p.name)} range={p.range} />
        </EnquiryForm>
      </div>
    </section>
  );
}
