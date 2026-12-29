import type { Metadata } from "next";
import CompanyPage from "@/components/templates/company/CompanyPage";
import { buildMetadata, type PageMeta } from "@/lib/page";
import meta from "@/content/pages/careers-business-development-executive.json";

const page = meta as unknown as PageMeta;

export const metadata: Metadata = buildMetadata(page);

export default function Page() {
  return <CompanyPage page={page} />;
}
