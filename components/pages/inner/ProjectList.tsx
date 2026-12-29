import Img from "@/components/ui/Img";
import type { Photo } from "@/components/templates/city/CityLanding";
import ProjectFilter from "./ProjectFilter";

/** All projects, with a filter by type of site. */
export default function ProjectList(p: { title: string; lead: string; types: string[]; projects: { name: string; place: string; type: string; text: string; photo: Photo & { position?: string }; href: string }[] }) {
  return (
    <section className="hm-section hm-tint">
      <div className="container">
        <h2 className="alt-font text-dark-gray">{p.title}</h2>
        <p className="fp-lead">{p.lead}</p>
        <ProjectFilter
          types={p.types}
          projects={p.projects.map((x) => ({
            type: x.type,
            key: x.href,
            card: (
              <a className="hm-card in-project" href={x.href}>
                <Img src={x.photo.src} alt={x.photo.alt} sizes="(max-width: 640px) 100vw, (max-width: 991px) 50vw, 400px" loading="lazy" style={x.photo.position ? { objectPosition: x.photo.position } : undefined} />
                <div className="hm-card-body"><h3 className="alt-font text-dark-gray">{x.name}</h3><strong>{x.place}</strong><span>{x.text}</span></div>
              </a>
            ),
          }))}
        />
      </div>
    </section>
  );
}
