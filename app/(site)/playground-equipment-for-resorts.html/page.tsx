import type { Metadata } from "next";
import type { ComponentType } from "react";
import PageShell from "@/components/PageShell";
import { sections, type SectionName } from "@/components/templates/city";
import { buildMetadata, type PageMeta } from "@/lib/page";
import meta from "@/content/pages/playground-equipment-for-resorts.json";

const page = meta as unknown as PageMeta;

export const metadata: Metadata = buildMetadata(page);

/** Same design and section components as the main outdoor playground equipment page. */
export default function Page() {
  return (
    <PageShell page={page}>
      {(page.sections ?? []).map((s) => {
        const C = sections[s.component as SectionName] as ComponentType<Record<string, unknown>>;
        return <C key={s.component} {...s.props} />;
      })}
    </PageShell>
  );
}
