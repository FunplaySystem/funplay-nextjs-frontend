import type { Metadata } from "next";
import { AdFooter, AdHeader } from "@/components/templates/landing/AdShell";
import CompanyPage from "@/components/templates/company/CompanyPage";
import { buildMetadata, type PageMeta } from "@/lib/page";
import meta from "@/content/pages/campaign.json";

const page = meta as unknown as PageMeta;

export const metadata: Metadata = buildMetadata(page);

/** Paid-ads page: its own short header and footer. */
export default function Page() {
  return (
    <CompanyPage page={page} header={<AdHeader formId="quote-form" />} footer={<AdFooter />} popup={false} />
  );
}
