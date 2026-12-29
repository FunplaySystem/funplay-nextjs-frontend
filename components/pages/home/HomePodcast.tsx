import Img from "@/components/ui/Img";
import type { Photo } from "@/components/templates/city/CityLanding";
import { SITE } from "@/lib/site";
import PodcastVideo from "./PodcastVideo";

/** FunPlay's own podcast, Playgyaan (video details for search engines: schema.video in content/pages/home.json). */
export default function HomePodcast(p: { title: string; lead: string; videoId: string; videoTitle: string; photo: Photo; chapters: { label: string; time: string }[] }) {
  return (
    <section className="hm-section hm-podcast" id="podcast">
      <div className="container">
        <h2 className="alt-font">{p.title}</h2>
        <p className="fp-lead">{p.lead}</p>
        <div className="hm-podcast-grid">
          <PodcastVideo id={p.videoId} title={p.videoTitle} label={`Play video: ${p.videoTitle}`} chapters={p.chapters}>
            <Img src={p.photo.src} alt={p.photo.alt} sizes="(max-width: 991px) 100vw, 820px" loading="lazy" />
          </PodcastVideo>
        </div>
        <p className="hm-more"><a href={SITE.social.youtube} target="_blank" rel="noopener">Watch more on our YouTube channel</a></p>
      </div>
    </section>
  );
}
