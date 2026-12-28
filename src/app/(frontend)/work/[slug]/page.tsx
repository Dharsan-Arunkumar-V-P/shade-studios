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
  return pageMetadata(project.title, project.description, `/work/${project.slug}`);
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getPortfolioProject(slug);
  if (!project) notFound();
  const tools = project.tools.length ? project.tools.join(", ") : null;
  const deliverables = project.deliverables.length ? project.deliverables.join(" · ") : null;
  const sections = [
    { heading: "Project overview", body: project.overview },
    { heading: "Problem or opportunity", body: project.objective },
    { heading: "Creative direction", body: project.creativeDirection },
    { heading: "Deliverables", body: deliverables },
    { heading: "Tools", body: tools },
    { heading: "Role & responsibilities", body: project.role },
  ].filter((section) => Boolean(section.body)) as { heading: string; body: string }[];

  return (
    <main id="main-content" className="page-main case-study-page">
      <Container>
        <Link className="text-link case-study-page__back" href="/work"><ArrowLeft aria-hidden="true" size={16} /> Back to selected work</Link>
        <CaseStudyTemplate project={{
          title: project.title,
          category: project.category,
          summary: project.description,
          year: project.year,
          role: project.role,
          sections,
          gallery: project.gallery,
          outcome: project.outcome,
        }} />
        {project.links?.map((link) => <a className="text-link" href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight aria-hidden="true" size={15} /></a>)}
      </Container>
    </main>
  );
}
