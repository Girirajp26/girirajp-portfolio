import Image from "next/image";
import BulletList from "@/components/BulletList";
import { ArrowUpRight } from "@/components/icons";
import surfaces from "@/components/surfaces.module.css";
import { projectImages } from "@/content/project-images";
import type { Project } from "@/content/types";

interface ProjectCardProps {
  project: Project;
  /** Loads the picture at once, for the card at the top of the page. */
  first: boolean;
  /** Fills the row, for a text card with no neighbor. */
  wide: boolean;
}

function ProjectCard({ project, first, wide }: ProjectCardProps) {
  const image = projectImages[project.slug];
  return (
    <article
      className={`${surfaces.card} group grid min-w-0 overflow-hidden rounded-[18px] border border-edge transition-colors duration-200 hover:border-silver ${image ? "md:col-span-2 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : ""} ${wide ? "md:col-span-2" : ""}`}
    >
      {image && (
        <div
          className={`${surfaces.lit} relative aspect-[16/10] overflow-hidden border-b border-edge lg:aspect-auto lg:min-h-[30rem] lg:border-r lg:border-b-0`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            loading={first ? "eager" : "lazy"}
            sizes="(min-width: 1500px) 860px, (min-width: 1024px) 60vw, 100vw"
            className="object-contain p-4 transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="flex min-w-0 flex-col p-5 md:p-7 xl:p-9">
        <h2 className="wrap-anywhere text-[1.75rem] leading-tight xl:text-[2.25rem]">{project.name}</h2>
        <p className="mt-3 mb-5 text-lg text-silver">{project.tagline}</p>
        <BulletList items={project.highlights} />
        <div className="mt-auto pt-6">
          {project.technologies.length > 0 && (
            <ul aria-label="Technologies" className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li key={technology} className="rounded-full border border-edge px-3 py-1 text-sm text-silver">
                  {technology}
                </li>
              ))}
            </ul>
          )}
          {project.links && project.links.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-x-8 border-t border-edge pt-3">
              {project.links.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    // Names the project too, so links make sense out of context.
                    aria-label={`${label}: ${project.name}`}
                    className="inline-flex min-h-11 items-center gap-3 transition-colors duration-200 hover:text-silver"
                  >
                    {label}
                    <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}

/** Projects with pictures fill a row. The rest sit in pairs, and a last one left alone fills its row. */
export default function ProjectGallery({ projects }: { projects: readonly Project[] }) {
  const pictured = projects.filter(({ slug }) => projectImages[slug]);
  const textOnly = projects.filter(({ slug }) => !projectImages[slug]);
  return (
    <div className="grid gap-3 md:grid-cols-2 md:gap-4">
      {[...pictured, ...textOnly].map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          first={index === 0}
          wide={index === projects.length - 1 && textOnly.length % 2 === 1}
        />
      ))}
    </div>
  );
}
