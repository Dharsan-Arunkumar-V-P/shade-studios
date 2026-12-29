import "server-only";
import { getPayload } from "payload";
import type { CollectionSlug, Where } from "payload";
import { cache } from "react";
import config from "@payload-config";
import { projects as localProjects, type Project } from "@/data/projects";
import type { LocalTrack } from "@/data/music";
import { contactConfig, siteConfig } from "@/data/site";
import { isHttpsUrl } from "@/lib/safe-urls";

export type CmsMedia = {
  id: number | string;
  url?: string | null;
  alt?: string | null;
  caption?: string | null;
  filename?: string | null;
  assetKey?: string | null;
  isPublic?: boolean | null;
  width?: number | null;
  height?: number | null;
  _status?: "draft" | "published" | null;
};

export type CmsTrack = {
  id?: string | null;
  title: string;
  audioURL?: string | null;
  audioFile?: CmsMedia | number | null;
  duration?: string | null;
};

export type CmsRelease = {
  id: number | string;
  title: string;
  slug: string;
  releaseType: string;
  coverArtwork?: CmsMedia | number | null;
  releaseDate?: string | null;
  description?: string | null;
  tracks?: CmsTrack[] | null;
  spotifyURL?: string | null;
  appleMusicURL?: string | null;
  youtubeURL?: string | null;
  soundCloudURL?: string | null;
  featured?: boolean | null;
  displayOrder?: number | null;
  _status?: "draft" | "published" | null;
  archived?: boolean | null;
};

export type CmsArtwork = {
  id: number | string;
  title: string;
  slug: string;
  image?: CmsMedia | number | null;
  gallery?: (CmsMedia | number)[] | null;
  description?: string | null;
  category: string;
  creationDate?: string | null;
  instagramPostURL?: string | null;
  instagramEmbed?: boolean | null;
  instagramCaption?: string | null;
  externalPortfolioURL?: string | null;
  featured?: boolean | null;
  displayOrder?: number | null;
  _status?: "draft" | "published" | null;
  archived?: boolean | null;
};

export type CmsVideo = {
  id: number | string;
  title: string;
  description?: string | null;
  youtubeURL: string;
  thumbnail?: CmsMedia | number | null;
  category: string;
  featured?: boolean | null;
  displayOrder?: number | null;
  _status?: "draft" | "published" | null;
  archived?: boolean | null;
};

export type CmsDocument = {
  id: number | string;
  title: string;
  category: string;
  url?: string | null;
  filename?: string | null;
  publicDownload?: boolean | null;
  currentVersion?: boolean | null;
  _status?: "draft" | "published" | null;
};

export type CmsWebsiteSettings = {
  homepage?: {
    heroHeading?: string | null;
    heroPosition?: string | null;
    heroIntroduction?: string | null;
    heroBody?: string | null;
    selectedWorkHeading?: string | null;
    selectedWorkDescription?: string | null;
    ventureIntroduction?: string | null;
    artistIntroduction?: string | null;
    profileImage?: CmsMedia | number | null;
    resumeDocument?: CmsDocument | number | null;
  } | null;
  contact?: {
    pageHeadingLead?: string | null;
    pageHeadingEmphasis?: string | null;
    pageIntroduction?: string | null;
    privacyNote?: string | null;
    email?: string | null;
    whatsappNumber?: string | null;
    socialLinks?: { label: string; url: string }[] | null;
    instagramURL?: string | null;
    youtubeChannelURL?: string | null;
    spotifyArtistURL?: string | null;
  } | null;
  about?: {
    pageHeadingLead?: string | null;
    pageHeadingEmphasis?: string | null;
    biography?: string | null;
    homepageTeaser?: string | null;
    creativePhilosophy?: string | null;
    resumeDocument?: CmsDocument | number | null;
  } | null;
  work?: { pageHeadingLead?: string | null; pageHeadingEmphasis?: string | null; pageIntroduction?: string | null } | null;
  venture?: {
    pageHeadingLead?: string | null;
    pageHeadingEmphasis?: string | null;
    pageIntroduction?: string | null;
    shadeStudiosPositioning?: string | null;
    shadeStudiosDescription?: string | null;
    capabilities?: { title: string; description?: string | null }[] | null;
    caretakerDescription?: string | null;
    caretakerStatus?: string | null;
    caretakerURL?: string | null;
    futureVenturesNote?: string | null;
  } | null;
  artist?: {
    pageHeadingFirstLine?: string | null;
    pageHeadingSecondLine?: string | null;
    pageHeadingEmphasis?: string | null;
    introduction?: string | null;
    philosophy?: string | null;
  } | null;
  seo?: {
    siteName?: string | null;
    siteTitle?: string | null;
    siteDescription?: string | null;
    socialImage?: CmsMedia | number | null;
  } | null;
  footerContent?: string | null;
};

export type CmsServices = {
  email: string;
  whatsappNumber: string;
  socials: { label: string; href: string }[];
};

export function getPublicMediaSrc(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url, siteConfig.url);
    const origin = new URL(siteConfig.url).origin;
    if (parsed.origin === origin) return `${parsed.pathname}${parsed.search}`;
    return parsed.protocol === "https:" && !parsed.username && !parsed.password ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function hasDatabase() {
  return Boolean(process.env.DATABASE_URL && process.env.PAYLOAD_SECRET);
}

export async function findPublicDocs<T>(collection: CollectionSlug, where: Where, limit = 20): Promise<T[]> {
  if (!hasDatabase()) return [];
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection,
      where,
      limit,
      depth: 2,
      sort: "displayOrder",
      draft: false,
      overrideAccess: false,
      pagination: false,
    });
    return result.docs as unknown as T[];
  } catch (error) {
    console.error(`[Payload] Public read failed for "${collection}".`, error);
    return [];
  }
}

export const getWebsiteSettings = cache(async (): Promise<CmsWebsiteSettings | null> => {
  if (!hasDatabase()) return null;
  try {
    const payload = await getPayload({ config });
    return await payload.findGlobal({ slug: "website-settings", depth: 2, overrideAccess: false }) as unknown as CmsWebsiteSettings;
  } catch (error) {
    console.error("[Payload] Public read failed for global \"website-settings\".", error);
    return null;
  }
});

export async function getFeaturedProjects(limit = 3): Promise<Project[]> {
  const selected = localProjects
    .filter((project) => project.featured && project.status === "published")
    .slice(0, limit);
  return applyPublicAssetOverrides(selected);
}

export async function getFeaturedArtwork(): Promise<CmsArtwork[]> {
  const artwork = await getPublishedArtwork();
  const featured = artwork.filter((entry) => entry.featured);
  return (featured.length ? featured : artwork).slice(0, 3);
}

export async function getFeaturedReleases(): Promise<CmsRelease[]> {
  return findPublicDocs<CmsRelease>("music", { and: [{ featured: { equals: true } }, { _status: { equals: "published" } }, { archived: { not_equals: true } }] }, 3);
}

export async function getFeaturedVideos(): Promise<CmsVideo[]> {
  return findPublicDocs<CmsVideo>("videos", { and: [{ featured: { equals: true } }, { _status: { equals: "published" } }, { archived: { not_equals: true } }] }, 3);
}

export async function getPortfolioProjects(category?: string): Promise<Project[]> {
  const selected = localProjects
    .filter((project) => project.status === "published")
    .filter((project) => !category || category === "All work" || project.category === category);
  return applyPublicAssetOverrides(selected);
}

export async function getPortfolioProject(slug: string): Promise<Project | null> {
  if (!slug || slug.length > 160) return null;
  const local = localProjects.find((project) => project.slug === slug && project.status === "published");
  if (!local) return null;
  return (await applyPublicAssetOverrides([local]))[0] ?? null;
}

function assetKey(path: string) {
  return path.replace(/^\/+/, "");
}

async function applyPublicAssetOverrides(entries: Project[]): Promise<Project[]> {
  const keys = [...new Set(entries.flatMap((project) => [
    ...(project.coverImage ? [assetKey(project.coverImage)] : []),
    ...project.gallery.map((image) => assetKey(image.src)),
  ]))];
  if (keys.length === 0) return entries;

  const media = await findPublicDocs<CmsMedia>("media", {
    and: [
      { assetKey: { in: keys } },
      { isPublic: { equals: true } },
      { _status: { equals: "published" } },
    ],
  }, keys.length);
  const overrides = new Map(media.flatMap((item) => item.assetKey && item.url ? [[item.assetKey, item] as const] : []));
  if (overrides.size === 0) return entries;

  return entries.map((project) => {
    const coverOverride = project.coverImage ? overrides.get(assetKey(project.coverImage)) : undefined;
    return {
      ...project,
      ...(coverOverride?.url ? {
        coverImage: getPublicMediaSrc(coverOverride.url) ?? project.coverImage,
        coverAlt: coverOverride.alt?.trim() || project.coverAlt || project.title,
      } : {}),
      gallery: project.gallery.map((image) => {
        const replacement = overrides.get(assetKey(image.src));
        return replacement?.url
          ? {
            ...image,
            src: getPublicMediaSrc(replacement.url) ?? image.src,
            alt: replacement.alt?.trim() || image.alt,
            width: replacement.width ?? image.width,
            height: replacement.height ?? image.height,
          }
          : image;
      }),
    };
  });
}

export const getPublishedReleases = cache(async (): Promise<CmsRelease[]> => {
  return findPublicDocs<CmsRelease>("music", { and: [{ _status: { equals: "published" } }, { archived: { not_equals: true } }] }, 50);
});

export async function getPublishedArtwork(): Promise<CmsArtwork[]> {
  const [published, localArtwork] = await Promise.all([
    findPublicDocs<CmsArtwork>("artwork", { and: [{ _status: { equals: "published" } }, { archived: { not_equals: true } }] }, 100),
    applyPublicAssetOverrides(localProjects.filter((project) => project.world === "artist" && project.status === "published")),
  ]);
  const slugs = new Set(published.map((entry) => entry.slug));
  const localFallback = localArtwork.flatMap((project) => {
    if (!project.coverImage || slugs.has(project.slug)) return [];
    const image: CmsMedia = {
      id: project.coverImage,
      url: project.coverImage,
      alt: project.coverAlt ?? project.title,
      isPublic: true,
      _status: "published",
    };
    return [{
      id: project.slug,
      title: project.title,
      slug: project.slug,
      image,
      description: project.overview,
      category: project.category,
      featured: project.featured,
      displayOrder: 0,
      _status: "published" as const,
    }];
  });
  return [...published, ...localFallback];
}

export async function getPublishedVideos(): Promise<CmsVideo[]> {
  return findPublicDocs<CmsVideo>("videos", { and: [{ _status: { equals: "published" } }, { archived: { not_equals: true } }] }, 50);
}

export function getPlayableTracks(releases: CmsRelease[]): LocalTrack[] {
  return releases.flatMap((release) => (release.tracks ?? []).flatMap((track, index) => {
    const file = typeof track.audioFile === "object"
      && track.audioFile?.isPublic
      && track.audioFile._status === "published"
      ? track.audioFile
      : null;
    const source = (file?.url && file.isPublic && file._status === "published" ? getPublicMediaSrc(file.url) : null)
      ?? (isHttpsUrl(track.audioURL) ? track.audioURL : null);
    const cover = typeof release.coverArtwork === "object"
      && release.coverArtwork?.isPublic
      && release.coverArtwork._status === "published"
      ? getPublicMediaSrc(release.coverArtwork.url)
      : null;
    return source ? [{
      id: `${release.slug}-${track.id ?? index}`,
      title: track.title,
      artist: siteConfig.shortName,
      src: source,
      albumId: release.slug,
      albumTitle: release.title,
      ...(cover ? { artwork: cover } : {}),
    }] : [];
  }));
}

export async function getPublicResume(): Promise<CmsDocument | null> {
  const documents = await findPublicDocs<CmsDocument>("documents", {
    and: [
      { category: { equals: "resume" } },
      { currentVersion: { equals: true } },
      { publicDownload: { equals: true } },
      { _status: { equals: "published" } },
    ],
  }, 1);
  return documents[0] ?? null;
}

export function getCmsContact(settings: CmsWebsiteSettings | null): CmsServices {
  const contact = settings?.contact;
  const socials = (contact?.socialLinks ?? [])
    .filter((item) => item.label?.trim() && isHttpsUrl(item.url))
    .map((item) => ({ label: item.label.trim(), href: item.url }));
  return {
    email: contact?.email?.trim() || contactConfig.email,
    whatsappNumber: contact?.whatsappNumber?.trim() || contactConfig.whatsappNumber,
    socials: socials.length ? socials : [...contactConfig.socials],
  };
}

export function getHeroCopy(settings: CmsWebsiteSettings | null) {
  return {
    heading: settings?.homepage?.heroHeading?.trim() || "DHARSAN.",
    position: settings?.homepage?.heroPosition?.trim() || "Graphic Design × Branding × Creative Strategy",
    introduction: settings?.homepage?.heroIntroduction?.trim() || "I turn complex ideas into clear, meaningful digital experiences.",
    body: settings?.homepage?.heroBody?.trim() || "I’m Dharsan, known as Shade — a creative strategist and designer exploring the intersection of human experiences, design and technology.",
    selectedWorkHeading: settings?.homepage?.selectedWorkHeading?.trim() || "Thinking made tangible.",
    selectedWorkDescription: settings?.homepage?.selectedWorkDescription?.trim() || "A selection of work across strategy, product design and technology.",
    portrait: typeof settings?.homepage?.profileImage === "object"
      && settings.homepage.profileImage !== null
      && settings.homepage.profileImage.isPublic === true
      && settings.homepage.profileImage._status === "published"
      ? settings.homepage.profileImage
      : null,
    resumePath: siteConfig.resumePath,
  };
}
