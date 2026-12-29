import Img from "@/components/ui/Img";
import { srcFor } from "@/lib/image-seo";

export type ProjectPhotosProps = { h2Text: string; leadText: string; name: string; photos: { src: string; alt: string }[] };

/** Photos of the site, uncropped; each opens in the site's lightbox (data-group, lib/behaviors.ts). */
export default function ProjectPhotos(p: ProjectPhotosProps) {
  return (
    <section className="pp-band" id="photos">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <ul className="pr-photos" data-n={Math.min(p.photos.length, 3)}>
          {p.photos.map((x) => (
            <li key={x.src}>
              <a href={srcFor(x.src)} data-group={`project-${p.name}`} title={x.alt} aria-label={`Open photo: ${x.alt}`}>
                <Img src={x.src} alt={x.alt} loading="lazy" sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 400px" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
