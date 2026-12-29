import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactPopup from "@/components/ContactPopup";
import DownloadPopup from "@/components/DownloadPopupLazy";
import PageSchema from "@/components/PageSchema";
import type { PageMeta } from "@/lib/page";
import heroes from "@/content/hero-images.json";
import HeroPreload from "@/components/HeroPreload";
import RelatedGuides from "@/components/blog/RelatedGuides";

/** Header, main content, footer, enquiry popup and structured data around every site page.
 * A page with its own header or footer (the ad pages) passes them in; "popup={false}" leaves out the enquiry popup. */
export default function PageShell({ page, children, header, footer, popup = true }: { page: PageMeta; children: React.ReactNode; header?: React.ReactNode; footer?: React.ReactNode; popup?: boolean }) {
  // the page's banner (a CSS background, found by scripts/hero-images.mjs): see components/HeroPreload.tsx
  const hero = (heroes as Record<string, string>)[page.path];
  return (
    <>
      {hero ? <HeroPreload src={hero} /> : null}
      {(page.css ?? []).map((href) => (
        <link rel="stylesheet" href={href} precedence="page" key={href} />
      ))}
      {(page.styles ?? []).map((id) => (
        <link rel="stylesheet" href={`/css/pages/${id}.css`} precedence="page" key={id} />
      ))}
      {header ?? <Header variant={page.header} />}
      <main id="main">
        {children}
        {page.type === "product" || page.css?.includes("/css/product.css") ? null : <RelatedGuides path={page.path} type={page.type} />}
      </main>
      {footer ?? <Footer />}
      {popup ? <ContactPopup title={page.popupTitle} /> : null}
      {/* homepage and service pages (those with the quote form in the banner) */}
      {popup && (page.path === "/" || page.sections?.some((s) => s.component === "CityHeroForm")) ? <DownloadPopup /> : null}
      <PageSchema page={page} />
    </>
  );
}
