import { ArrowDown, ArrowUpRight } from "lucide-react";
import { homeCopy, siteConfig } from "@/data/site";
import { Container } from "@/components/shared/container";
import { ButtonLink } from "@/components/shared/button-link";
import { getHeroCopy, getWebsiteSettings } from "@/lib/payload-data";

export async function Hero() {
  const settings = await getWebsiteSettings();
  const hero = getHeroCopy(settings);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow"><span className="eyebrow-dot" /> SHADE STUDIOS <span className="eyebrow-divider">/</span> CREATIVE PRACTICE</p>
          <h1 id="hero-title" className="hero__statement">I overthink,<br /><em>so you don&apos;t</em><br />have to<span className="hero__full-stop">!</span></h1>
          <p className="hero__position">Graphic Design × Branding × Creative Strategy</p>
          <p className="hero__detail">{hero.body || homeCopy.introduction}</p>
          <div className="hero__actions">
            <ButtonLink href="/about" className="hero__primary">About me <ArrowUpRight aria-hidden="true" size={16} /></ButtonLink>
            <ButtonLink href="#work" className="hero__secondary">Explore my work <ArrowDown aria-hidden="true" size={16} /></ButtonLink>
          </div>
        </div>
        <div className="hero__visual" aria-label="Celestial artwork and portrait placeholder">
          <div className="hero__cosmic-field" aria-hidden="true">
            {Array.from({ length: 34 }, (_, index) => <i key={index} style={{ "--particle": index } as React.CSSProperties} />)}
          </div>
          <div className="hero__visual-note"><span>✦</span> Ideas, made tangible.</div>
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
