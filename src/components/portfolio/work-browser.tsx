"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Orbit } from "lucide-react";
import { projectCategories, projects } from "@/data/projects";
import { ProjectCard } from "@/components/portfolio/project-card";
import type { Project } from "@/data/projects";

export function WorkBrowser({ initialProjects = projects }: { initialProjects?: Project[] }) {
  const [activeCategory, setActiveCategory] = useState<(typeof projectCategories)[number]>("All work");
  const visibleProjects = useMemo(() => {
    const published = initialProjects.filter((project) => project.status === "published");
    return activeCategory === "All work"
      ? published
      : published.filter((project) => project.category === activeCategory);
  }, [activeCategory, initialProjects]);

  return (
    <>
      <div className="work-filters" role="group" aria-label="Filter case studies by discipline">
        {projectCategories.map((category) => (
          <button
            aria-pressed={activeCategory === category}
            className={`work-filter${activeCategory === category ? " is-active" : ""}`}
            key={category}
            onClick={() => setActiveCategory(category)}
            type="button"
          >
            {category}
          </button>
        ))}
      </div>
      {visibleProjects.length ? (
        <div className="project-grid">
          {visibleProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} preload={index === 0} />)}
        </div>
      ) : (
        <div className="work-pending" aria-live="polite">
          <div className="work-pending__art" aria-hidden="true"><Orbit size={76} strokeWidth={0.75} /><span>Selected<br />work</span></div>
          <div className="work-pending__copy">
            <p className="eyebrow">{activeCategory === "All work" ? "EDITORIAL IN PROGRESS" : activeCategory.toUpperCase()}</p>
            <h2>Good work deserves its full story.</h2>
            <p>Case studies are being prepared from verified project material. No unconfirmed client work, outcomes or metrics are published here.</p>
            <a className="text-link" href="/contact">Discuss a project <ArrowUpRight aria-hidden="true" size={15} /></a>
          </div>
        </div>
      )}
    </>
  );
}
