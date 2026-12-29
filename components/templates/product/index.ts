import ProductCards from "./ProductCards";
import ProductDetails from "./ProductDetails";
import ProductFeatures from "./ProductFeatures";
import ProductGuides from "./ProductGuides";
import ProductHero from "./ProductHero";
import ProductQuote from "./ProductQuote";
import ProductSpace from "./ProductSpace";

/** Section components for product pages, keyed by the name stored in each page's JSON. */
export const sections = {
  ProductCards,
  ProductDetails,
  ProductFeatures,
  ProductGuides,
  ProductHero,
  ProductQuote,
  ProductSpace,
};

export type SectionName = keyof typeof sections;
