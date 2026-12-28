import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index = 0, preload = false }: { project: Project; index?: number; preload?: boolean }) {
  return (
    <article className={`project-card${index === 0 ? " project-card--featured" : ""}`}>
      <Link className="project-card__link" href={project.href} aria-label={`Read the ${project.title} case study`}>
        <div className="project-card__media">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={project.coverAlt ?? ""}
              fill
              sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 760px"
              className="project-card__image"
              unoptimized={project.coverImage.startsWith("http")}
              preload={preload}
            />
          ) : (
            <div className="project-card__art" aria-hidden="true"><span>{project.title.slice(0, 1)}</span></div>
          )}
          <span className="project-card__number">{String(index + 1).padStart(2, "0")}</span>
          <span className="project-card__arrow"><ArrowUpRight aria-hidden="true" size={18} /></span>
        </div>
        <div className="project-card__details">
          <div><p className="eyebrow">{project.category}{project.year ? ` · ${project.year}` : ""}</p><h3>{project.title}</h3></div>
          <p>{project.description}</p>
        </div>
        {project.disciplines?.length ? <ul className="project-card__disciplines">{project.disciplines.map((item) => <li key={item}>{item}</li>)}</ul> : null}
      </Link>
    </article>
  );
}
