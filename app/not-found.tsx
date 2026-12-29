import type { Metadata } from "next";

export const metadata: Metadata = { title: { absolute: "Page not found | FunPlay Systems" }, robots: { index: false, follow: true } };

/**
 * Any missing page sends the visitor to the homepage. The response keeps its 404 status, so search
 * engines drop removed pages instead of reporting them as soft 404s. Works without JavaScript.
 */
export default function NotFound() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/" />
      <main style={{ padding: "20vh 24px", textAlign: "center", fontFamily: "sans-serif" }}>
        <p>This page is no longer available. Taking you to the homepage…</p>
        <a href="/">Go to the homepage</a>
      </main>
    </>
  );
}
