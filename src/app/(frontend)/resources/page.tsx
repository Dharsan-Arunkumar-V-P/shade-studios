import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Creative Resources", "A curated collection of tools for design, creative strategy, digital products and music production.", "/resources");

const resources = [
  { category: "Design & prototyping", name: "Figma", description: "Interface design, prototyping and collaborative product workflows.", href: "https://www.figma.com/" },
  { category: "Visual creation", name: "Adobe Creative Cloud", description: "Professional tools for image editing, illustration, motion and creative production.", href: "https://www.adobe.com/in/creativecloud.html" },
  { category: "Quick creative workflows", name: "Canva", description: "Fast layouts, presentations and everyday visual communication.", href: "https://www.canva.com/" },
  { category: "Web & publishing", name: "Webflow", description: "Visual website building and publishing for design-led web experiences.", href: "https://webflow.com/" },
  { category: "Development", name: "GitHub", description: "Version control, collaboration and shipping software projects.", href: "https://github.com/" },
  { category: "Deployment", name: "Vercel", description: "Deploying modern web applications and previews.", href: "https://vercel.com/" },
];

export default function ResourcesPage() {
  return (
    <main id="main-content" className="page-main resources-page">
      <Container>
        <header className="page-intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> THE CREATIVE TOOLKIT / RESOURCES</p>
          <h1>Tools for<br /><em>making things matter.</em></h1>
          <div className="page-intro__bottom"><p>A growing, curated list of tools across design, strategy, development and creative production. Recommendations will evolve as the studio grows.</p></div>
        </header>
        <section className="page-section resource-grid" aria-label="Recommended creative tools">
          {resources.map((resource, index) => (
            <article className="resource-card" key={resource.name}>
              <span className="eyebrow">{String(index + 1).padStart(2, "0")} / {resource.category}</span>
              <h2>{resource.name}</h2>
              <p>{resource.description}</p>
              <a href={resource.href} target="_blank" rel="noopener noreferrer">{resource.name} website <ArrowUpRight size={15} aria-hidden="true" /></a>
            </article>
          ))}
        </section>
        <p className="resource-note">These are regular links, not affiliate links. If a recommendation becomes part of an affiliate programme, it will be clearly labelled beside the link. Read the <a href="/affiliate-disclosure">Affiliate Disclosure</a>.</p>
      </Container>
    </main>
  );
}
