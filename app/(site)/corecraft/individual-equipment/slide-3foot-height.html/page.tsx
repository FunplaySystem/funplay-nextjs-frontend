import type { Metadata } from "next";
import RangePage from "@/components/templates/range/RangePage";
import { buildMetadata, type PageMeta } from "@/lib/page";
import meta from "@/content/pages/corecraft-individual-equipment-slide-3foot-height.json";

const page = meta as unknown as PageMeta;

export const metadata: Metadata = buildMetadata(page);

export default function Page() {
  return <RangePage page={page} />;
}
