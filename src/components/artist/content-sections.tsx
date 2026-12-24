import Image from "next/image";
import { ArrowUpRight, Disc3, Play } from "lucide-react";
import { getInstagramEmbedUrl, getYouTubeEmbedUrl } from "@/lib/safe-urls";
import type { CmsArtwork, CmsMedia, CmsRelease, CmsVideo } from "@/lib/payload-data";

function mediaPath(media: CmsMedia | number | null | undefined) {
  if (!media || typeof media !== "object" || !media.url) return null;
  try {
    return new URL(media.url, "https://shadestudios.me").pathname;
  } catch {
    return null;
  }
}

function ArtworkCard({ artwork }: { artwork: CmsArtwork }) {
  const image = mediaPath(artwork.image);
  const embed = artwork.instagramEmbed ? getInstagramEmbedUrl(artwork.instagramPostURL) : null;

  return (
    <article className="artist-art-card">
      <div className="artist-art-card__image">
        {image ? <Image src={image} alt={typeof artwork.image === "object" && artwork.image?.alt ? artwork.image.alt : artwork.title} fill sizes="(max-width: 700px) 100vw, 50vw" unoptimized /> : <div className="artist-art-card__fallback" aria-hidden="true"><span>A / {artwork.category}</span></div>}
      </div>
      <div className="artist-art-card__caption"><div><p className="eyebrow">{artwork.category}</p><h3>{artwork.title}</h3></div>{artwork.instagramPostURL ? <a href={artwork.instagramPostURL} target="_blank" rel="noreferrer" aria-label={`View ${artwork.title} on Instagram`}><ArrowUpRight size={16} /></a> : null}</div>
      {artwork.description ? <p className="artist-art-card__description">{artwork.description}</p> : null}
      {embed ? <details className="instagram-embed"><summary>View Instagram post</summary><iframe src={embed} title={`Instagram post: ${artwork.title}`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></details> : null}
      {artwork.instagramPostURL && artwork.instagramCaption ? <p className="artist-art-card__caption-fallback">{artwork.instagramCaption}</p> : null}
    </article>
  );
}

export function ArtworkCollection({ artworks }: { artworks: CmsArtwork[] }) {
  if (!artworks.length) {
    return <div className="artist-gallery__empty"><div className="artist-gallery__orbit" aria-hidden="true"><span /><i /><b /></div><div><p className="eyebrow">ARTWORK TO BE ADDED</p><h3>A collection is taking shape.</h3><p>Approved artwork and its context will appear here. No unverified releases or images are shown.</p></div></div>;
  }

  return <div className="artist-art-grid">{artworks.map((artwork) => <ArtworkCard key={artwork.id} artwork={artwork} />)}</div>;
}

export function ReleaseList({ releases }: { releases: CmsRelease[] }) {
  if (!releases.length) {
    return <div className="release-empty"><Disc3 size={24} strokeWidth={1} /><div><p className="eyebrow">NO RELEASES PUBLISHED</p><h3>Music will find its way here.</h3><p>Discography appears here when approved release information is ready.</p></div></div>;
  }

  return (
    <div className="release-list">
      {releases.map((release, index) => {
        const cover = mediaPath(release.coverArtwork);
        const links = [release.spotifyURL, release.appleMusicURL, release.youtubeURL, release.soundCloudURL].filter(Boolean) as string[];
        return (
          <article className="release-card" key={release.id}>
            <div className="release-card__cover">
              {cover ? <Image src={cover} alt={typeof release.coverArtwork === "object" && release.coverArtwork?.alt ? release.coverArtwork.alt : `Artwork for ${release.title}`} fill sizes="(max-width: 560px) 84px, 110px" unoptimized /> : <span aria-hidden="true"><Disc3 size={32} strokeWidth={0.75} /></span>}
            </div>
            <span className="release-card__index">{String(index + 1).padStart(2, "0")}</span>
            <div className="release-card__details"><p className="eyebrow">{release.releaseType}{release.releaseDate ? ` · ${new Date(release.releaseDate).getFullYear()}` : ""}</p><h3>{release.title}</h3>{release.description ? <p>{release.description}</p> : null}
              {release.tracks?.length ? <ol>{release.tracks.map((track, trackIndex) => <li key={track.id ?? `${release.id}-${trackIndex}`}>{track.title}{track.duration ? <span>{track.duration}</span> : null}</li>)}</ol> : null}
              {links.length ? <div className="release-card__links">{links.map((href) => <a href={href} key={href} target="_blank" rel="noreferrer">Listen <ArrowUpRight size={13} aria-hidden="true" /></a>)}</div> : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function VideoCollection({ videos }: { videos: CmsVideo[] }) {
  if (!videos.length) return null;
  return (
    <div className="video-grid">
      {videos.map((video) => {
        const embedURL = getYouTubeEmbedUrl(video.youtubeURL);
        const thumbnail = mediaPath(video.thumbnail);
        return (
          <article className="video-card" key={video.id}>
            <details>
              <summary aria-label={`Load video ${video.title}`}>
                <span className="video-card__thumbnail">
                  {thumbnail ? <Image src={thumbnail} alt={typeof video.thumbnail === "object" && video.thumbnail?.alt ? video.thumbnail.alt : `Thumbnail for ${video.title}`} fill sizes="(max-width: 700px) 100vw, 50vw" unoptimized /> : null}
                  <span className="video-card__play"><Play size={19} fill="currentColor" aria-hidden="true" /></span>
                </span>
                <span className="video-card__title"><span className="eyebrow">{video.category}</span><strong>{video.title}</strong></span>
              </summary>
              {embedURL ? <iframe src={embedURL} title={video.title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen /> : null}
            </details>
            {video.description ? <p>{video.description}</p> : null}
            <a className="text-link" href={video.youtubeURL} target="_blank" rel="noreferrer">Watch on YouTube <ArrowUpRight size={14} aria-hidden="true" /></a>
          </article>
        );
      })}
    </div>
  );
}
