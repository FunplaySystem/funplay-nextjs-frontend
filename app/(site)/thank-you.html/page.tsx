import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { buildMetadata, section, type PageMeta } from "@/lib/page";
import meta from "@/content/pages/thank-you.json";
import ThankYou, { type ThankYouProps } from "@/components/pages/thank-you/ThankYou";

const page = meta as PageMeta;

export const metadata: Metadata = buildMetadata(page);

export default function Page() {
  return (
    <PageShell page={page}>
      <ThankYou {...section<ThankYouProps>(page, "ThankYou")} />
    </PageShell>
  );
}
