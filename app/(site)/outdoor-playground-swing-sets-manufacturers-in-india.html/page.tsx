import type { Metadata } from "next";
import InnerPage from "@/components/pages/inner/InnerPage";
import { buildMetadata, type PageMeta } from "@/lib/page";
import meta from "@/content/pages/outdoor-playground-swing-sets-manufacturers-in-india.json";

const page = meta as unknown as PageMeta;

export const metadata: Metadata = buildMetadata(page);

export default function Page() {
  return <InnerPage page={page} />;
}
