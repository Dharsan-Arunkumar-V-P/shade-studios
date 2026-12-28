import Image from "next/image";
import { Compass, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { ResumeCTA } from "@/components/shared/resume-cta";
import { pageMetadata } from "@/lib/metadata";
import { getCmsContact, getPublicMediaSrc, getPublicResume, getWebsiteSettings } from "@/lib/payload-data";

export const metadata = pageMetadata(
  "About Dharsan ‘Shade’",
  "Meet Dharsan Arunkumar V P — graphic designer, digital artist and creative strategist.",
  "/about",
);

const method = [
  ["S", "Study", "Understand the people, context and systems around an idea."],
  ["H", "Hypothesize", "Find the meaningful problem and the opportunity within it."],
  ["A", "Architect", "Give information, experience and solutions a clear structure."],
  ["D", "Design & Develop", "Shape and build the work with intention."],
  ["E", "Evaluate", "Reflect on what works and what can be made better."],
] as const;

export default async function AboutPage() {
  const [settings, resume] = await Promise.all([getWebsiteSettings(), getPublicResume()]);
  const biography = settings?.about?.biography?.trim();
  const philosophy = settings?.about?.creativePhilosophy?.trim();
  const portrait = typeof settings?.homepage?.profileImage === "object"
    && settings.homepage.profileImage !== null
    && settings.homepage.profileImage.isPublic === true
    && settings.homepage.profileImage._status === "published"
    ? settings.homepage.profileImage
    : null;
  const socials = getCmsContact(settings).socials;
  return (
    <main id="main-content" className="page-main about-page">
      <Container>
        <header className="page-intro about-page__intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> ABOUT THE CREATIVE <span className="eyebrow-divider">/</span> SHADE</p>
          <h1>{settings?.about?.pageHeadingLead?.trim() || "Design is how"}<br /><em>{settings?.about?.pageHeadingEmphasis?.trim() || "ideas become visible."}</em></h1>
          <div className="page-intro__bottom">
            <p>{biography || "I’m Dharsan Arunkumar V P, known professionally as Shade — a graphic designer, digital artist and creative strategist. My work spans visual identity, advertising creatives, campaigns, publications and digital experiences, with a parallel practice in music and original artwork."}</p>
            {portrait?.url ? (
              <div className="about-page__portrait about-page__portrait--image">
                <Image src={getPublicMediaSrc(portrait.url) ?? portrait.url} alt={portrait.alt || "Portrait of Dharsan ‘Shade’"} fill sizes="(max-width: 700px) 48vw, 280px" unoptimized />
              </div>
            ) : (
              <div className="about-page__portrait" aria-label="Portrait pending; add a public profile image in Website Settings"><span>S</span><small>Portrait to be added</small></div>
            )}
          </div>
        </header>
        <section className="about-story page-section" aria-labelledby="about-story-title">
          <div className="about-story__mark" aria-hidden="true"><Compass size={30} strokeWidth={0.8} /></div>
          <div>
            <p className="eyebrow">A CREATIVE POINT OF VIEW</p>
            <h2 id="about-story-title">Concept, craft and communication.</h2>
            <p>{philosophy || "I’m interested in the point where a clear idea meets a strong visual language. Whether it is a brand identity, a campaign, an editorial piece or a digital product, the work should communicate with intention and feel considered in every detail."}</p>
            <p>Alongside independent work through Shade Studios, I have contributed to creative teams and publications through Rotaract, including district-level creative work and club communications.</p>
            <div className="about-social-links">{socials.map((social) => <a className="text-link" href={social.href} key={social.href} target="_blank" rel="noreferrer">{social.label} <ArrowUpRight size={14} aria-hidden="true" /></a>)}</div>
          </div>
        </section>
        <section className="method-section page-section" aria-labelledby="method-title">
          <div className="method-section__heading"><p className="eyebrow">A WAY OF WORKING</p><h2 id="method-title">The S.H.A.D.E. method</h2><p>A simple framework for moving from questions to considered work.</p></div>
          <ol className="method-list">{method.map(([letter, title, description]) => <li key={letter}><span>{letter}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
        </section>
        <section className="about-resume" aria-labelledby="about-resume-title">
          <div><p className="eyebrow">PROFESSIONAL PROFILE</p><h2 id="about-resume-title">Experience & credentials.</h2><p>Explore selected work here, or download the résumé for a concise overview of experience and education.</p></div>
          <ResumeCTA document={resume} />
        </section>
      </Container>
    </main>
  );
}
