import Img from "@/components/ui/Img";
import R, { type Rich } from "@/components/ui/Rich";

export type ProductCardsProps = { id: string; sky?: boolean; h2Text: string; leadText: Rich; items: { name: string; text: string; imgSrc: string; imgAlt: string; href: string }[] };

/** "Related products" and "Goes well with": product cards; "Get a quote" adds the product to the enquiry message. */
export default function ProductCards(p: ProductCardsProps) {
  return (
    <section className={`pp-band${p.sky ? " pp-sky" : ""}`} id={p.id}>
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead"><R v={p.leadText} /></p>
        <ul className={`pp-more${p.items.length > 3 ? " pp-four" : ""}`}>
          {p.items.map((i) => (
            <li key={i.href}>
              <Img src={i.imgSrc} alt={i.imgAlt} loading="lazy" sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 400px" />
              <div>
                <h3 className="alt-font">{i.name}</h3>
                <p>{i.text}</p>
                <span className="pp-pair">
                  <a className="pp-btn" href="#quote" data-q={i.name} aria-label={`Get a quote for ${i.name}`}>Get a quote</a>
                  <a className="pp-btn pp-line" href={i.href} aria-label={`View ${i.name}`}>View product</a>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
