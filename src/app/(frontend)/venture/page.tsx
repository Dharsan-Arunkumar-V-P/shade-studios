import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { studioCapabilities, ventures } from "@/data/ventures";
import { pageMetadata } from "@/lib/metadata";
import { getPortfolioProjects, getWebsiteSettings } from "@/lib/payload-data";
import { ProjectCard } from "@/components/portfolio/project-card";

export const metadata = pageMetadata(
  "The Venture",
  "Professional work, Shade Studios, product ideas and ventures connecting creative strategy, design and technology.",
  "/venture",
);

export default async function VenturePage() {
  const [settings, projects] = await Promise.all([getWebsiteSettings(), getPortfolioProjects()]);
  const ventureSettings = settings?.venture;
  const capabilities = ventureSettings?.capabilities?.length ? ventureSettings.capabilities : studioCapabilities;
  const ventureProjects = projects.filter((project) => project.world === "venture");
  return (
    <main id="main-content" className="page-main venture-page">
      <Container>
        <header className="page-intro venture-page__intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> THE VENTURE <span className="eyebrow-divider">/</span> PROFESSIONAL CREATION</p>
          <h1>{ventureSettings?.pageHeadingLead?.trim() || "Make the complex"}<br /><em>{ventureSettings?.pageHeadingEmphasis?.trim() || "make sense."}</em></h1>
          <div className="page-intro__bottom"><p>{ventureSettings?.pageIntroduction?.trim() || "Professional practice, products and entrepreneurial ideas—shaped through creative strategy, product design and technology."}</p><a className="text-link" href="#shade-studios">Explore the ventures <ArrowUpRight aria-hidden="true" size={16} /></a></div>
        </header>
        <section className="venture-studio page-section" id="shade-studios" aria-labelledby="studio-title">
          <div className="venture-studio__intro"><p className="eyebrow">01 / SHADE STUDIOS</p><h2 id="studio-title">{ventureSettings?.shadeStudiosPositioning || ventures.shadeStudios.positioning}</h2><p>{ventureSettings?.shadeStudiosDescription || ventures.shadeStudios.description}</p></div>
          <div className="venture-capabilities">{capabilities.map((capability, index) => <article key={"number" in capability ? capability.number : capability.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{capability.title}</h3><p>{capability.description}</p></div><span className="venture-capabilities__orbit" aria-hidden="true" /></article>)}</div>
        </section>
        {ventureProjects.length ? <section className="venture-projects page-section" aria-labelledby="venture-projects-title"><p className="eyebrow">PROFESSIONAL WORK</p><h2 id="venture-projects-title">Selected venture work</h2><div className="project-grid">{ventureProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div></section> : null}
        <section className="caretaker-section page-section" aria-labelledby="caretaker-title">
          <div className="caretaker-section__graphic" aria-hidden="true"><div className="caretaker-orbit caretaker-orbit--a" /><div className="caretaker-orbit caretaker-orbit--b" /><span>C</span><i /><b /></div>
          <div className="caretaker-section__copy"><p className="eyebrow">02 / {ventures.caretaker.type.toUpperCase()}</p><h2 id="caretaker-title">{ventures.caretaker.name}</h2><p>{ventureSettings?.caretakerDescription || ventures.caretaker.description}</p><span className="status-chip"><i /> {ventureSettings?.caretakerStatus || "Live / local navigation guide"}</span>{ventureSettings?.caretakerURL ? <a className="text-link" href={ventureSettings.caretakerURL} target="_blank" rel="noreferrer">Visit The Caretaker <ArrowUpRight aria-hidden="true" size={15} /></a> : <p className="caretaker-section__note">Open the floating Caretaker guide from any public page to explore the site.</p>}</div>
        </section>
        <section className="future-ventures page-section" aria-labelledby="future-ventures-title"><div><p className="eyebrow">03 / WHAT’S NEXT</p><h2 id="future-ventures-title">Room for what comes next.</h2></div><p>{ventureSettings?.futureVenturesNote || "Future products and entrepreneurial projects will be introduced here when they are ready to share. No speculative venture listings or partnerships."}</p></section>
        <section className="venture-contact"><div><p className="eyebrow">LET’S MAKE SOMETHING USEFUL</p><h2>Have a challenge<br />worth exploring?</h2></div><Link className="contact-callout__link" href="/contact">Start a conversation <MoveUpRight aria-hidden="true" size={18} /></Link></section>
      </Container>
    </main>
  );
}
