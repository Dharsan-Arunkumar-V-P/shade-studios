import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { WorkBrowser } from "@/components/portfolio/work-browser";
import { pageMetadata } from "@/lib/metadata";
import { getPortfolioProjects, getWebsiteSettings } from "@/lib/payload-data";

export const metadata = pageMetadata(
  "Selected Work",
  "Graphic design, branding, advertising campaigns, publications and digital experiences by Dharsan ‘Shade’.",
  "/work",
);

export default async function WorkPage() {
  const [projects, settings] = await Promise.all([getPortfolioProjects(), getWebsiteSettings()]);
  const priority = ["Graphic Design", "Branding", "Campaigns", "Rotaract Creative Work", "Editorial", "Digital Art", "UI/UX Design", "Product Design", "Creative Strategy", "Creative Technology", "Development", "Experiments"];
  const orderedProjects = [...projects].sort((a, b) => priority.indexOf(a.category) - priority.indexOf(b.category));
  return (
    <main id="main-content" className="page-main work-page">
      <Container>
        <header className="page-intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> SELECTED WORK <span className="eyebrow-divider">/</span> DESIGN & CREATIVE PRACTICE</p>
          <h1>{settings?.work?.pageHeadingLead?.trim() || "Ideas, given"}<br /><em>{settings?.work?.pageHeadingEmphasis?.trim() || "a visual language."}</em></h1>
          <div className="page-intro__bottom"><p>{settings?.work?.pageIntroduction?.trim() || "Brand identities, advertising creatives, campaigns, publications and digital products. Explore the thinking and craft behind each project."}</p><a className="text-link" href="#project-index">Browse the index <ArrowUpRight aria-hidden="true" size={16} /></a></div>
        </header>
        <section className="page-section" id="project-index" aria-labelledby="project-index-title">
          <h2 className="visually-hidden" id="project-index-title">Project index</h2><WorkBrowser initialProjects={orderedProjects} />
        </section>
      </Container>
    </main>
  );
}
