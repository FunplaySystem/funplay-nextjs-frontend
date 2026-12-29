import type { Metadata } from "next";
import type { ComponentType } from "react";
import PageShell from "@/components/PageShell";
import HomePodcast from "@/components/pages/home/HomePodcast";
import * as home from "@/components/pages/home/HomeSections";
import { sections } from "@/components/templates/city";
import { buildMetadata, type PageMeta } from "@/lib/page";
import meta from "@/content/pages/home.json";

const page = meta as unknown as PageMeta;
const components = { ...sections, ...home, HomePodcast };

export const metadata: Metadata = buildMetadata(page);

/** Homepage: its own sections (components/pages/home) and the shared ones of the city pages, in the order of home.json. */
export default function Page() {
  return (
    <PageShell page={page}>
      {(page.sections ?? []).map((s) => {
        const C = components[s.component as keyof typeof components] as ComponentType<Record<string, unknown>>;
        return <C key={s.component} {...s.props} />;
      })}
    </PageShell>
  );
}
