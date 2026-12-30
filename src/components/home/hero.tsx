import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/shared/container";
import { ButtonLink } from "@/components/shared/button-link";
import { getWebsiteSettings } from "@/lib/payload-data";
import { HeroRotator } from "@/components/home/hero-rotator";

export async function Hero() {
  const settings = await getWebsiteSettings();
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow"><span className="eyebrow-dot" /> SHADE STUDIOS <span className="eyebrow-divider">/</span> CREATIVE PRACTICE</p>
          <h1 id="hero-title" className="hero__statement"><span>I overthink,</span><span>so you don&apos;t have to<span className="hero__full-stop">!</span></span></h1>
          <HeroRotator />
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
