import { HomeAward, HomeGuides } from "@/components/pages/home/HomeSections";
import { sections } from "@/components/templates/city";
import { ClientLogos, PageHero, ProductGrid, RangeCatalogue, RangeLinks } from "./InnerSections";
import ProjectList from "./ProjectList";

/** Section components of the inner pages, keyed by the name stored in each page's JSON. */
export const innerSections = { ...sections, HomeAward, HomeGuides, ClientLogos, PageHero, ProductGrid, ProjectList, RangeCatalogue, RangeLinks };

export type InnerSectionName = keyof typeof innerSections;
