import type { ComponentType } from "react";
import PageShell from "@/components/PageShell";
import ProductFeatures from "@/components/templates/product/ProductFeatures";
import ProductGuides from "@/components/templates/product/ProductGuides";
import ProductQuote from "@/components/templates/product/ProductQuote";
import type { PageMeta } from "@/lib/page";
import ProjectHero from "./ProjectHero";
import ProjectPhotos from "./ProjectPhotos";
import RangeCollections from "./RangeCollections";
import RangeHero from "./RangeHero";
import RangeModels from "./RangeModels";
import RangeSpace from "./RangeSpace";

const sections: Record<string, ComponentType<any>> = { ProjectHero, ProjectPhotos, ProductFeatures, ProductGuides, ProductQuote, RangeCollections, RangeHero, RangeModels, RangeSpace }; // eslint-disable-line @typescript-eslint/no-explicit-any

/** CoreCraft, FunPlay Originals and NexLev range pages, and project pages: the page's JSON lists the sections (styles: product.css, range.css). */
export default function RangePage({ page }: { page: PageMeta }) {
  return (
    <PageShell page={page}>
      {(page.sections ?? []).map((s, i) => {
        const C = sections[s.component];
        if (!C) throw new Error(`Unknown section ${s.component} on ${page.path}`);
        return <C key={i} {...s.props} />;
      })}
    </PageShell>
  );
}
