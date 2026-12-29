import type { Metadata } from "next";
import Script from "next/script";
import { AdFooter, AdHeader } from "@/components/templates/landing/AdShell";
import CompanyPage from "@/components/templates/company/CompanyPage";
import { buildMetadata, type PageMeta } from "@/lib/page";
import meta from "@/content/pages/playground-for-builders-and-societies.json";

const page = meta as unknown as PageMeta;

export const metadata: Metadata = buildMetadata(page);

/** Paid-ads page: its own short header and footer. */
export default function Page() {
  return (
    <>
      <CompanyPage page={page} header={<AdHeader formId="enquiry" />} footer={<AdFooter />} popup={false} />
      <Script src="/js/play-lp.js" strategy="afterInteractive" />
    </>
  );
}
