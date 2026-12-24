import type { ReactNode } from "react";
import Image from "next/image";

export type CaseStudySection = {
  heading: string;
  body: ReactNode;
};

export type CaseStudyContent = {
  title: string;
  category: string;
  summary: string;
  year?: string;
  role?: string;
  sections: CaseStudySection[];
  outcome?: string;
  gallery?: { src: string; alt: string; width?: number; height?: number }[];
};

/** Reusable evidence-led case study layout; only verified content should be supplied. */
export function CaseStudyTemplate({ project }: { project: CaseStudyContent }) {
  return (
    <article className="case-study-template">
      <header className="case-study-template__header">
        <p className="eyebrow">{project.category}{project.year ? ` · ${project.year}` : ""}</p>
        <h1>{project.title}</h1>
        <p className="case-study-template__summary">{project.summary}</p>
        {project.role ? <p className="case-study-template__role">Role · {project.role}</p> : null}
      </header>
      {project.sections.map((section) => (
        <section className="case-study-template__section" key={section.heading}>
          <h2>{section.heading}</h2><div>{section.body}</div>
        </section>
      ))}
      {project.gallery?.length ? <section className="case-study-template__gallery" aria-label="Project imagery">{project.gallery.map((image, index) => <figure key={`${image.src}-${index}`}><Image src={image.src} alt={image.alt} width={image.width ?? 1600} height={image.height ?? 1100} sizes="(max-width: 700px) 100vw, 80vw" unoptimized /></figure>)}</section> : null}
      {project.outcome ? <p className="case-study-template__outcome">{project.outcome}</p> : null}
    </article>
  );
}
