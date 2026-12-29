import type { ComponentType } from "react";
import PageShell from "@/components/PageShell";
import ProductFeatures from "@/components/templates/product/ProductFeatures";
import ProductQuote from "@/components/templates/product/ProductQuote";
import ProjectHero from "@/components/templates/range/ProjectHero";
import ProjectPhotos from "@/components/templates/range/ProjectPhotos";
import RangeCollections from "@/components/templates/range/RangeCollections";
import type { PageMeta } from "@/lib/page";
import { DirectorQuote, PhotoBand, Story, Values, VideoStory } from "./AboutSections";
import { Job, Roles } from "./CareerSections";
import { ContactMain, ContactVisit, HelpLinks } from "./ContactSections";
import GalleryPhotos from "./GalleryPhotos";
import * as Landing from "@/components/templates/landing/LandingSections";
import * as Play from "@/components/templates/landing/PlaySections";

const sections: Record<string, ComponentType<any>> = { ...Landing, ...Play, ContactMain, ContactVisit, DirectorQuote, GalleryPhotos, HelpLinks, Job, PhotoBand, ProductFeatures, ProductQuote, ProjectHero, ProjectPhotos, RangeCollections, Roles, Story, Values, VideoStory }; // eslint-disable-line @typescript-eslint/no-explicit-any

/** Company, industry, text and landing pages: the page's JSON lists the sections (styles: product.css, range.css, company.css, landing.css). */
export default function CompanyPage({ page, ...shell }: { page: PageMeta; header?: React.ReactNode; footer?: React.ReactNode; popup?: boolean }) {
  return (
    <PageShell page={page} {...shell}>
      {(page.sections ?? []).map((s, i) => {
        const C = sections[s.component];
        if (!C) throw new Error(`Unknown section ${s.component} on ${page.path}`);
        return <C key={i} {...s.props} />;
      })}
    </PageShell>
  );
}
