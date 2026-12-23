import Link from "next/link";
import { ArrowUpRight, Orbit } from "lucide-react";
import { projects } from "@/data/projects";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/portfolio/project-card";
import { getFeaturedProjects, toProject } from "@/lib/payload-data";

export async function SelectedWork() {
  const fromCMS = await getFeaturedProjects();
  const featured = (fromCMS.length ? fromCMS.map(toProject) : projects.filter((project) => project.status === "published")).slice(0, 3);

  return (
    <section className="section selected-work" id="work" aria-labelledby="work-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="01 / SELECTED WORK"
            title="Thinking made tangible."
            description="A selection of work across strategy, product design and technology."
            action={<Link className="text-link" href="/work">Explore all work <ArrowUpRight aria-hidden="true" size={15} /></Link>}
          />
        </Reveal>
        {featured.length ? (
          <div className="project-grid project-grid--home">
            {featured.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
          </div>
        ) : (
          <Reveal>
            <div className="work-pending work-pending--home">
              <div className="work-pending__art" aria-hidden="true"><Orbit size={82} strokeWidth={0.7} /><span>Work<br />in orbit</span></div>
              <div className="work-pending__copy">
                <p className="eyebrow">PORTFOLIO / IN PREPARATION</p>
                <h3>Good work deserves its full story.</h3>
                <p>Selected case studies are being prepared from verified project material. Until then, explore the practice behind the work.</p>
                <Link className="text-link" href="/work">Visit the work index <ArrowUpRight aria-hidden="true" size={15} /></Link>
              </div>
              <div className="work-pending__index" aria-hidden="true">01—06</div>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
