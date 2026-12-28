import { AudioLines, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { ArtworkCollection, ReleaseList, VideoCollection } from "@/components/artist/content-sections";
import { CookieGatedEmbed } from "@/components/privacy/cookie-consent";
import { pageMetadata } from "@/lib/metadata";
import { getCmsContact, getPublishedArtwork, getPublishedReleases, getPublishedVideos, getWebsiteSettings } from "@/lib/payload-data";
import { getYouTubeEmbedUrl, getYouTubeVideoId } from "@/lib/safe-urls";

export const metadata = pageMetadata(
  "The Artist",
  "Music, visual art and personal experiments from the creative universe of Dharsan ‘Shade’.",
  "/artist",
);

const fallbackFeaturedVideos = [
  { title: "Soundtrack", category: "Original music", id: "7t2xpIFLCzA" },
  { title: "Remix 01", category: "Remixes", id: "Tjdp-59UzZ4" },
  { title: "Remix 02", category: "Remixes", id: "co6Nrrx8vhs" },
];

export default async function ArtistPage() {
  const [artworks, releases, videos, settings] = await Promise.all([
    getPublishedArtwork(),
    getPublishedReleases(),
    getPublishedVideos(),
    getWebsiteSettings(),
  ]);
  const featuredVideos = videos.filter((video) => video.featured).flatMap((video) => {
    const embedURL = getYouTubeEmbedUrl(video.youtubeURL);
    const id = getYouTubeVideoId(video.youtubeURL);
    return embedURL && id ? [{ title: video.title, category: video.category, id, embedURL }] : [];
  });
  const featuredVideoCards = featuredVideos.length
    ? featuredVideos
    : fallbackFeaturedVideos.map((video) => ({ ...video, embedURL: `https://www.youtube-nocookie.com/embed/${video.id}` }));
  const otherVideos = videos.filter((video) => !video.featured);
  const contact = getCmsContact(settings);
  const youtubeChannelURL = settings?.contact?.youtubeChannelURL?.trim() || "https://www.youtube.com/@shadestudios69";
  return (
    <main id="main-content" className="page-main artist-page">
      <Container>
        <header className="page-intro artist-page__intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> THE ARTIST <span className="eyebrow-divider">/</span> PERSONAL EXPRESSION</p>
          <h1>{settings?.artist?.pageHeadingFirstLine?.trim() || "A space for sound,"}<br />{settings?.artist?.pageHeadingSecondLine?.trim() || "image and"} <em>{settings?.artist?.pageHeadingEmphasis?.trim() || "curiosity."}</em></h1>
          <div className="page-intro__bottom"><p>{settings?.artist?.introduction || "Music, songwriting, digital artwork and visual experiments—an evolving collection of work made to explore ideas beyond a brief."}</p><span className="artist-page__signature"><AudioLines aria-hidden="true" size={18} /> An independent creative practice</span></div>
        </header>
        <section className="artist-gallery page-section" aria-labelledby="artist-gallery-title">
          <div className="section-heading"><div className="section-heading__copy"><p className="eyebrow">01 / COLLECTIONS</p><h2 id="artist-gallery-title">Images, in their own orbit.</h2><p className="section-heading__description">Artwork, experiments and visual notes from the studio.</p></div></div>
          <ArtworkCollection artworks={artworks} />
          {contact.socials.length ? <div className="artist-gallery__external">{contact.socials.map((social) => <a className="text-link" href={social.href} key={social.href} target="_blank" rel="noreferrer">{social.label} <ArrowUpRight aria-hidden="true" size={15} /></a>)}</div> : null}
        </section>
        <section className="artist-music page-section" aria-labelledby="artist-music-title">
          <div className="artist-music__heading"><p className="eyebrow">02 / MUSIC & SONGWRITING</p><h2 id="artist-music-title">Made to be heard.</h2><p>Original music, soundtracks and remixes by Shade.</p></div>
          <div className="artist-music__content"><ReleaseList releases={releases} /></div>
          <div className="artist-featured-videos">
            {featuredVideoCards.map((video) => (
              <article className="artist-featured-video" key={video.id}>
                <div className="artist-featured-video__frame">
                  <CookieGatedEmbed
                    src={video.embedURL}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  />
                </div>
                <p className="eyebrow">{video.category}</p>
                <h3>{video.title}</h3>
                <a className="text-link" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">Watch on YouTube <ArrowUpRight aria-hidden="true" size={14} /></a>
              </article>
            ))}
          </div>
          <p className="artist-music__channel"><a className="text-link" href={youtubeChannelURL} target="_blank" rel="noreferrer">Visit Shade Studios on YouTube <ArrowUpRight aria-hidden="true" size={15} /></a></p>
        </section>
        {otherVideos.length ? <section className="artist-videos page-section" aria-labelledby="artist-videos-title"><p className="eyebrow">03 / MORE MOVING IMAGE</p><h2 id="artist-videos-title">Stories in motion.</h2><VideoCollection videos={otherVideos} /></section> : null}
        <section className="artist-philosophy page-section" aria-labelledby="artist-philosophy-title"><p className="eyebrow">04 / CREATIVE PHILOSOPHY</p><h2 id="artist-philosophy-title">Make room for what does not have a brief.</h2><p>{settings?.artist?.philosophy || "The Artist is a space for curiosity to move between sound, image and thought. Release notes, influences and personal stories will be added in Shade’s own words."}</p>{!settings?.artist?.philosophy ? <span className="artist-philosophy__note">Personal essays and influences pending editorial content.</span> : null}</section>
      </Container>
    </main>
  );
}
