import R, { type Rich } from "@/components/ui/Rich";
import { SITE } from "@/lib/site";
import { imageInfo, srcSetFor } from "@/components/ui/Img";
import { altFor, srcFor } from "@/lib/image-seo";
import ProductViews, { type ViewColour } from "./ProductViews";

export type ProductHeroProps = {
  crumbs: { label: string; href?: string }[];
  h1Text: Rich;
  introText: string;
  name: string;
  /** width / height of the photo frame, so that the widest view of the product fits */
  ratio: number;
  /** zoom: photo width as % of the frame; x: how far the photo is moved to the left, % of the frame; bg: ground colour of the photo */
  colours: { name: string; swatch: string; views: { src: string; alt: string; zoom: number; x: number; bg: string }[] }[];
  facts: { label: string; value: string }[];
};

/** Top of a product page: photos on one side, name, key facts and quote button on the other. */
export default function ProductHero(p: ProductHeroProps) {
  const colours: ViewColour[] = p.colours.map((c) => ({
    name: c.name,
    swatch: c.swatch,
    views: c.views.map((v) => {
      const src = srcFor(v.src);
      const info = imageInfo(src);
      return { ...v, src, alt: altFor(v.src, v.alt) || p.name, srcSet: srcSetFor(src), w: info?.w ?? 1920, h: info?.h ?? 759 };
    }),
  }));
  const one = p.colours.length === 1 ? p.colours[0] : null;
  return (
    <section className="pp-hero">
      <div className="pp-wrap">
        <nav aria-label="Breadcrumb">
          <ol className="pp-crumbs">
            {p.crumbs.map((c) => (c.href ? <li key={c.label}><a href={c.href}>{c.label}</a></li> : <li key={c.label} aria-current="page">{c.label}</li>))}
          </ol>
        </nav>
        <div className="pp-hero-grid">
          <ProductViews name={p.name} ratio={p.ratio} colours={colours} />
          <div>
            <h1 className="alt-font"><R v={p.h1Text} /></h1>
            <p className="pp-intro">{p.introText}</p>
            <dl className="pp-facts">
              {p.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd className="alt-font">{f.value}</dd></div>)}
              {one?.name ? <div><dt>Colour</dt><dd className="alt-font"><span className="pp-swatch" style={{ background: one.swatch }} />{one.name}</dd></div> : null}
            </dl>
            <div className="pp-acts">
              <a className="pp-btn" href="#quote">Get a quote</a>
              <a className="pp-btn pp-line" href={`tel:${SITE.phone.sales.tel}`}>Call +91 90283 02266</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
