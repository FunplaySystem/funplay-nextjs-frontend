import type { ComponentType } from "react";
import PageShell from "@/components/PageShell";
import type { PageMeta } from "@/lib/page";
import { innerSections, type InnerSectionName } from "./index";

/** Renders a page's sections in the order of its JSON. */
export default function InnerPage({ page }: { page: PageMeta }) {
  return (
    <PageShell page={page}>
      {(page.sections ?? []).map((s) => {
        const C = innerSections[s.component as InnerSectionName] as ComponentType<Record<string, unknown>>;
        return <C key={s.component} {...s.props} />;
      })}
    </PageShell>
  );
}
