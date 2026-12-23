import { AudioLines } from "lucide-react";
import { Container } from "@/components/shared/container";
import { MusicPlayer } from "@/components/artist/music-player";
import { ArtworkCollection, ReleaseList, VideoCollection } from "@/components/artist/content-sections";
import { pageMetadata } from "@/lib/metadata";
import { getPlayableTracks, getPublishedArtwork, getPublishedReleases, getPublishedVideos, getWebsiteSettings } from "@/lib/payload-data";

export const metadata = pageMetadata(
  "The Artist",
  "Music, visual art and personal experiments from the creative universe of Dharsan ‘Shade’.",
  "/artist",
);

export default async function ArtistPage() {
  const [artworks, releases, videos, tracks, settings] = await Promise.all([
    getPublishedArtwork(),
    getPublishedReleases(),
    getPublishedVideos(),
    getPlayableTracks(),
    getWebsiteSettings(),
  ]);
  return (
    <main id="main-content" className="page-main artist-page">
      <Container>
        <header className="page-intro artist-page__intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> THE ARTIST <span className="eyebrow-divider">/</span> PERSONAL EXPRESSION</p>
          <h1>A space for sound,<br />image and <em>curiosity.</em></h1>
            <div className="page-intro__bottom"><p>{settings?.artist?.introduction || "Music, songwriting, digital artwork and visual experiments—an evolving collection of work made to explore ideas beyond a brief."}</p><span className="artist-page__signature"><AudioLines aria-hidden="true" size={18} /> An independent creative practice</span></div>
        </header>
        <section className="artist-gallery page-section" aria-labelledby="artist-gallery-title">
          <div className="section-heading"><div className="section-heading__copy"><p className="eyebrow">01 / COLLECTIONS</p><h2 id="artist-gallery-title">Images, in their own orbit.</h2><p className="section-heading__description">Artwork, experiments and visual notes from the studio.</p></div></div>
          <ArtworkCollection artworks={artworks} />
        </section>
        <section className="artist-music page-section" aria-labelledby="artist-music-title">
          <div className="artist-music__heading"><p className="eyebrow">02 / MUSIC & SONGWRITING</p><h2 id="artist-music-title">Made to be heard.</h2><p>Discography and locally hosted listening will appear here when approved releases and audio are available.</p></div>
          <div className="artist-music__content"><MusicPlayer tracks={tracks} /><ReleaseList releases={releases} /></div>
        </section>
        {videos.length ? <section className="artist-videos page-section" aria-labelledby="artist-videos-title"><p className="eyebrow">03 / MOVING IMAGE</p><h2 id="artist-videos-title">Stories in motion.</h2><VideoCollection videos={videos} /></section> : null}
        <section className="artist-philosophy page-section" aria-labelledby="artist-philosophy-title"><p className="eyebrow">04 / CREATIVE PHILOSOPHY</p><h2 id="artist-philosophy-title">Make room for what does not have a brief.</h2><p>{settings?.artist?.philosophy || "The Artist is a space for curiosity to move between sound, image and thought. Release notes, influences and personal stories will be added in Shade’s own words."}</p>{!settings?.artist?.philosophy ? <span className="artist-philosophy__note">Personal essays and influences pending editorial content.</span> : null}</section>
      </Container>
    </main>
  );
}
