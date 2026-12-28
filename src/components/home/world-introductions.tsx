import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { studioCapabilities, ventures } from "@/data/ventures";
import { getFeaturedArtwork, getFeaturedReleases, getFeaturedVideos, getPublicMediaSrc, getWebsiteSettings } from "@/lib/payload-data";
import { VideoCollection } from "@/components/artist/content-sections";

export async function VentureIntroduction() {
  const settings = await getWebsiteSettings();
  const capabilities = settings?.venture?.capabilities?.length ? settings.venture.capabilities : studioCapabilities;
  return (
    <section className="world-section world-section--venture" aria-labelledby="venture-heading">
      <Container className="world-section__inner">
        <Reveal className="world-section__copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> THE VENTURE <span className="eyebrow-divider">/</span> 03</p>
          <h2 id="venture-heading">Ideas made <em>useful.</em></h2>
          <p>{settings?.homepage?.ventureIntroduction || ventures.shadeStudios.description}</p>
          <Link className="text-link text-link--light" href="/venture">Explore The Venture <ArrowUpRight aria-hidden="true" size={16} /></Link>
        </Reveal>
        <div className="venture-intro__structure" aria-label="Three connected capabilities">
          {capabilities.map((capability, index) => (
            <Reveal key={"number" in capability ? capability.number : capability.title} delay={index * 0.08}>
              <div className="venture-intro__node">
                <span>{"number" in capability ? capability.number : String(index + 1).padStart(2, "0")}</span><strong>{capability.title}</strong>
              </div>
            </Reveal>
          ))}
          <span className="venture-intro__orbit venture-intro__orbit--one" aria-hidden="true" />
          <span className="venture-intro__orbit venture-intro__orbit--two" aria-hidden="true" />
        </div>
        <p className="world-section__note">Shade Studios <span>·</span> The Caretaker <span>·</span> Future ventures</p>
      </Container>
    </section>
  );
}

export async function ArtistIntroduction() {
  const [artworks, releases, videos, settings] = await Promise.all([getFeaturedArtwork(), getFeaturedReleases(), getFeaturedVideos(), getWebsiteSettings()]);
  const featuredArtwork = artworks[0];
  const featuredRelease = releases[0];
  const artworkImage = featuredArtwork && typeof featuredArtwork.image === "object" ? featuredArtwork.image : null;
  return (
    <section className="world-section world-section--artist" aria-labelledby="artist-heading">
      <Container className="world-section__inner">
        <Reveal className="artist-intro__art" aria-label={featuredArtwork ? `Featured artwork: ${featuredArtwork.title}` : undefined}>
          <div className="artist-intro__eclipse"><span /></div>
          {artworkImage?.url && artworkImage.isPublic && artworkImage._status === "published" ? <div className="artist-intro__artwork"><Image src={getPublicMediaSrc(artworkImage.url) ?? artworkImage.url} alt={artworkImage.alt || featuredArtwork.title} fill sizes="(max-width: 800px) 48vw, 230px" unoptimized /></div> : null}
          <span className="artist-intro__art-label">{featuredArtwork ? featuredArtwork.title : "A SPACE TO EXPLORE"}</span>
          <span className="artist-intro__art-index">S / 02</span>
          <span className="artist-intro__star artist-intro__star--one" />
          <span className="artist-intro__star artist-intro__star--two" />
        </Reveal>
        <Reveal className="world-section__copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> THE ARTIST <span className="eyebrow-divider">/</span> 04</p>
          <h2 id="artist-heading">A space for sound, image and <em>curiosity.</em></h2>
          <p>{settings?.homepage?.artistIntroduction || (featuredRelease ? `Music, visual collections and personal experiments — including “${featuredRelease.title}” — made to explore ideas beyond a brief.` : "Music, visual collections and personal experiments — creative work made to explore ideas beyond a brief.")}</p>
          <Link className="text-link" href="/artist">Enter The Artist <ArrowUpRight aria-hidden="true" size={16} /></Link>
          {videos[0] ? <div className="artist-intro__video"><VideoCollection videos={[videos[0]]} /></div> : null}
        </Reveal>
        <p className="world-section__note">Independent expression <span>·</span> Personal practice <span>·</span> Open exploration</p>
      </Container>
    </section>
  );
}
