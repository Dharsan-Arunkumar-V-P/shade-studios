import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { WorkBrowser } from "@/components/portfolio/work-browser";
import { pageMetadata } from "@/lib/metadata";
import { getPortfolioProjects, toProject } from "@/lib/payload-data";

export const metadata = pageMetadata(
  "Selected Work",
  "A considered selection of work across creative strategy, product design and technology by Dharsan ‘Shade’.",
  "/work",
);

export default async function WorkPage() {
  const projects = (await getPortfolioProjects()).map(toProject);
  return (
    <main id="main-content" className="page-main work-page">
      <Container>
        <header className="page-intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> THE PRACTICE <span className="eyebrow-divider">/</span> 01</p>
          <h1>Work, shaped<br /><em>with intent.</em></h1>
          <div className="page-intro__bottom"><p>A considered portfolio across creative strategy, product design and technology. Each project will be presented with its context, role and real evidence.</p><a className="text-link" href="#project-index">Browse the index <ArrowUpRight aria-hidden="true" size={16} /></a></div>
        </header>
        <section className="page-section" id="project-index" aria-labelledby="project-index-title">
          <h2 className="visually-hidden" id="project-index-title">Project index</h2><WorkBrowser initialProjects={projects} />
        </section>
      </Container>
    </main>
  );
}
