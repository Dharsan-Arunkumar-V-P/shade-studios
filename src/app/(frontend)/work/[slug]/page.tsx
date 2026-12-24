import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { CaseStudyTemplate } from "@/components/portfolio/case-study-template";
import { pageMetadata } from "@/lib/metadata";
import { getPortfolioProject } from "@/lib/payload-data";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getPortfolioProject(slug);
  if (!project) return pageMetadata("Case study", "Published case study from Shade's portfolio.", `/work/${slug}`);
  return pageMetadata(project.title, project.shortDescription, `/work/${project.slug}`);
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getPortfolioProject(slug);
  if (!project) notFound();
  const gallery = (project.gallery ?? []).flatMap((media) => {
    if (typeof media !== "object" || !media?.url) return [];
    return [{
      src: media.url,
      alt: media.alt || `${project.title} project image`,
      width: media.width ?? undefined,
      height: media.height ?? undefined,
    }];
  });
  const tools = project.toolList?.length ? project.toolList.join(", ") : null;
  const deliverables = project.deliverables?.length ? project.deliverables.join(" · ") : null;
  const sections = [
    { heading: "Project overview", body: project.fullDescription || "Editorial content pending verified project details." },
    { heading: "Problem or opportunity", body: project.problem },
    { heading: "Research & discovery", body: project.researchAndDiscovery },
    { heading: "Design process", body: project.designProcess },
    { heading: "Key decisions", body: project.keyDecisions },
    { heading: "Final solution", body: project.finalSolution },
    { heading: "Deliverables", body: deliverables },
    { heading: "Tools", body: tools },
    { heading: "Role & responsibilities", body: project.role },
    { heading: "Learnings", body: project.learnings },
  ].filter((section) => Boolean(section.body)) as { heading: string; body: string }[];

  return (
    <main id="main-content" className="page-main case-study-page">
      <Container>
        <Link className="text-link case-study-page__back" href="/work"><ArrowLeft aria-hidden="true" size={16} /> Back to selected work</Link>
        <CaseStudyTemplate project={{
          title: project.title,
          category: project.category,
          summary: project.shortDescription,
          year: project.yearLabel ?? (project.year ? String(project.year) : undefined),
          role: project.role ?? undefined,
          sections,
          gallery,
          outcome: project.outcomes || undefined,
        }} />
        {project.links?.map((link) => <a className="text-link" href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight aria-hidden="true" size={15} /></a>)}
        {project.relatedYouTubeURL ? <a className="text-link" href={project.relatedYouTubeURL} target="_blank" rel="noreferrer">Related video <ArrowUpRight aria-hidden="true" size={15} /></a> : null}
        {project.relatedInstagramURL ? <a className="text-link" href={project.relatedInstagramURL} target="_blank" rel="noreferrer">Related Instagram post <ArrowUpRight aria-hidden="true" size={15} /></a> : null}
      </Container>
    </main>
  );
}
