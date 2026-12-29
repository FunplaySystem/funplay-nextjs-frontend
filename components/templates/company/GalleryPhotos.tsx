import Img from "@/components/ui/Img";
import { srcFor } from "@/lib/image-seo";
import GalleryFilter from "./GalleryFilter";

export type GalleryPhotosProps = {
  h2Text: string;
  leadText: string;
  types: string[];
  photos: { src: string; alt: string; captionText: string; type: string; video?: string; href?: string }[];
};

/** All photos, with buttons that show one kind. Pictures are rendered here; the filter only shows and hides them. */
export default function GalleryPhotos(p: GalleryPhotosProps) {
  return (
    <section className="pp-band" id="photos">
      <div className="pp-wrap">
        <h2 className="alt-font">{p.h2Text}</h2>
        <p className="pp-lead">{p.leadText}</p>
        <GalleryFilter
          types={p.types}
          photos={p.photos.map((x) => ({
            key: x.src,
            type: x.type,
            open: x.video ?? srcFor(x.src),
            label: `${x.video ? "Play video" : "Open photo"}: ${x.alt}`,
            video: !!x.video,
            picture: <Img src={x.src} alt={x.alt} loading="lazy" sizes="(max-width: 560px) 50vw, (max-width: 960px) 50vw, 400px" />,
            caption: x.href ? <a href={x.href}>{x.captionText}</a> : x.captionText,
          }))}
        />
      </div>
    </section>
  );
}
