import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { homeCopy, siteConfig } from "@/data/site";
import { Container } from "@/components/shared/container";
import { ButtonLink } from "@/components/shared/button-link";
import { CrescentExperience } from "@/components/celestial/crescent-experience";
import { getHeroCopy, getWebsiteSettings } from "@/lib/payload-data";
import { getPublicResume } from "@/lib/payload-data";
import { ResumeCTA } from "@/components/shared/resume-cta";

export async function Hero() {
  const [settings, resume] = await Promise.all([getWebsiteSettings(), getPublicResume()]);
  const hero = getHeroCopy(settings);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow"><span className="eyebrow-dot" /> Dharsan Arunkumar V P <span className="eyebrow-divider">/</span> Shade</p>
          <h1 id="hero-title">{hero.heading.endsWith(".") ? hero.heading.slice(0, -1) : hero.heading}<span className="hero__full-stop">.</span></h1>
          <p className="hero__position">Creative Strategy <span>×</span> Product Design <span>×</span> Technology</p>
          <p className="hero__intro">{hero.introduction || homeCopy.statement}</p>
          <p className="hero__detail">{hero.body || homeCopy.introduction}</p>
          <div className="hero__actions">
            <ButtonLink href="#work" className="hero__primary">
              Explore selected work <ArrowDown aria-hidden="true" size={16} />
            </ButtonLink>
            <ResumeCTA document={resume} className="hero__resume" />
          </div>
        </div>

        <div className="hero__visual" aria-label="Celestial artwork and portrait placeholder">
          <div className="hero__orbit-label hero__orbit-label--top">A creative practice</div>
          <CrescentExperience />
          {hero.portrait?.url ? (
            <div className="hero__portrait-placeholder hero__portrait-placeholder--image">
              <Image src={hero.portrait.url} alt={hero.portrait.alt || "Portrait of Dharsan ‘Shade’"} fill sizes="(max-width: 560px) 68vw, 255px" className="hero__portrait-image" />
              <span className="hero__portrait-copy"><strong>Dharsan / Shade</strong><small>Creative practice</small></span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </div>
          ) : (
            <div className="hero__portrait-placeholder">
              <span className="hero__portrait-monogram">S</span>
              <span className="hero__portrait-copy"><strong>Portrait pending</strong><small>Personal image to be added</small></span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </div>
          )}
          <div className="hero__visual-note"><span>01</span> Ideas in orbit, brought into focus.</div>
        </div>
      </Container>
      <Container className="hero__footnote">
        <span>Independent creative practice</span>
        <a href="#work" aria-label="Scroll to selected work">Scroll to explore <span aria-hidden="true">↓</span></a>
        <span>{siteConfig.title}</span>
      </Container>
    </section>
  );
}
