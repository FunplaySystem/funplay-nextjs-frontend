import Img from "@/components/ui/Img";
import R, { type Rich } from "@/components/ui/Rich";

export type ProductFeaturesProps = {
  id?: string;
  h2Text: string;
  leadText: Rich;
  items: { h3Text: string; pText: string }[];
  activities: { text: string; icon: string }[];
  skillsText?: string;
};

/** What the product offers, point by point, with its activities and skills. */
export default function ProductFeatures(p: ProductFeaturesProps) {
  return (
    <section className="pp-band" id={p.id}>
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead"><R v={p.leadText} /></p>
        <ul className="pp-parts" data-n={p.items.length}>
          {p.items.map((i) => <li key={i.h3Text}><h3 className="alt-font">{i.h3Text}</h3><p>{i.pText}</p></li>)}
        </ul>
        {p.activities.length ? (
          <ul className="pp-doing" aria-label="Activities">
            {p.activities.map((a) => <li key={a.text}><Img src={a.icon} alt="" width={34} height={34} loading="lazy" />{a.text}</li>)}
          </ul>
        ) : null}
        {p.skillsText ? <p className="pp-skills alt-font">{p.skillsText}</p> : null}
      </div>
    </section>
  );
}
