import { postsLinkingTo } from "@/lib/blog";

/** "Guides for this product" (or range, or project): the blog posts that link to the page. */
export default function ProductGuides({ path, h2Text }: { path: string; h2Text?: string }) {
  const posts = postsLinkingTo(path).slice(0, 3);
  if (!posts.length) return null;
  return (
    <section className="pp-band pp-sky" id="guides">
      <div className="pp-wrap">
        <h2 className="alt-font">{h2Text ?? "Guides for this product"}</h2>
        <ul className="pp-guides">{posts.map((b) => <li key={b.path}><a href={b.path}>{b.title}</a></li>)}</ul>
      </div>
    </section>
  );
}
