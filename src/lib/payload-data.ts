import "server-only";
import { getPayload } from "payload";
import type { CollectionSlug, Where } from "payload";
import config from "@payload-config";
import type { Project } from "@/data/projects";
import type { LocalTrack } from "@/data/music";
import { siteConfig } from "@/data/site";

export type CmsMedia = {
  id: number | string;
  url?: string | null;
  alt?: string | null;
  caption?: string | null;
  filename?: string | null;
  isPublic?: boolean | null;
  _status?: "draft" | "published" | null;
};

export type CmsPortfolio = {
  id: number | string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription?: string | null;
  problem?: string | null;
  researchAndDiscovery?: string | null;
  designProcess?: string | null;
  keyDecisions?: string | null;
  finalSolution?: string | null;
  outcomes?: string | null;
  learnings?: string | null;
  category: string;
  world?: string | null;
  coverImage?: CmsMedia | number | null;
  gallery?: (CmsMedia | number)[] | null;
  role?: string | null;
  year?: number | null;
  relatedYouTubeURL?: string | null;
  relatedInstagramURL?: string | null;
  featured?: boolean | null;
  displayOrder?: number | null;
  _status?: "draft" | "published" | null;
  archived?: boolean | null;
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
    heroIntroduction?: string | null;
    heroBody?: string | null;
    ventureIntroduction?: string | null;
    artistIntroduction?: string | null;
    profileImage?: CmsMedia | number | null;
    resumeDocument?: CmsDocument | number | null;
  } | null;
  contact?: {
    email?: string | null;
    whatsappNumber?: string | null;
    socialLinks?: { label: string; url: string }[] | null;
    instagramURL?: string | null;
    youtubeChannelURL?: string | null;
    spotifyArtistURL?: string | null;
  } | null;
  featured?: {
    portfolioProjects?: (CmsPortfolio | number)[] | null;
    musicReleases?: (CmsRelease | number)[] | null;
    artwork?: (CmsArtwork | number)[] | null;
    videos?: (CmsVideo | number)[] | null;
  } | null;
  about?: { biography?: string | null; homepageTeaser?: string | null; creativePhilosophy?: string | null; resumeDocument?: CmsDocument | number | null } | null;
  venture?: {
    shadeStudiosPositioning?: string | null;
    shadeStudiosDescription?: string | null;
    capabilities?: { title: string; description?: string | null }[] | null;
    caretakerDescription?: string | null;
    caretakerStatus?: string | null;
    caretakerURL?: string | null;
    futureVenturesNote?: string | null;
  } | null;
  artist?: { introduction?: string | null; philosophy?: string | null } | null;
  footerContent?: string | null;
};

export type CmsServices = {
  email: string;
  whatsappNumber: string;
  socials: { label: string; href: string }[];
};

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
  } catch {
    // The editorial shell remains available while local PostgreSQL is not configured.
    return [];
  }
}

export async function getWebsiteSettings(): Promise<CmsWebsiteSettings | null> {
  if (!hasDatabase()) return null;
  try {
    const payload = await getPayload({ config });
    return await payload.findGlobal({ slug: "website-settings", depth: 2, overrideAccess: false }) as unknown as CmsWebsiteSettings;
  } catch {
    return null;
  }
}

export async function getFeaturedProjects(limit = 3): Promise<CmsPortfolio[]> {
  const settings = await getWebsiteSettings();
  const selected = (settings?.featured?.portfolioProjects ?? [])
    .filter((project): project is CmsPortfolio => typeof project === "object" && project !== null)
    .filter((project) => project._status === "published" && project.archived !== true);
  if (selected.length) return selected.slice(0, limit);

  return findPublicDocs<CmsPortfolio>("portfolio", {
    and: [{ featured: { equals: true } }, { _status: { equals: "published" } }, { archived: { not_equals: true } }],
  }, limit);
}

export async function getFeaturedArtwork(): Promise<CmsArtwork[]> {
  const settings = await getWebsiteSettings();
  const selected = (settings?.featured?.artwork ?? [])
    .filter((entry): entry is CmsArtwork => typeof entry === "object" && entry !== null)
    .filter((entry) => entry._status === "published" && entry.archived !== true);
  if (selected.length) return selected.slice(0, 3);
  return findPublicDocs<CmsArtwork>("artwork", { and: [{ featured: { equals: true } }, { _status: { equals: "published" } }, { archived: { not_equals: true } }] }, 3);
}

export async function getFeaturedReleases(): Promise<CmsRelease[]> {
  const settings = await getWebsiteSettings();
  const selected = (settings?.featured?.musicReleases ?? [])
    .filter((entry): entry is CmsRelease => typeof entry === "object" && entry !== null)
    .filter((entry) => entry._status === "published" && entry.archived !== true);
  if (selected.length) return selected.slice(0, 3);
  return findPublicDocs<CmsRelease>("music", { and: [{ featured: { equals: true } }, { _status: { equals: "published" } }, { archived: { not_equals: true } }] }, 3);
}

export async function getFeaturedVideos(): Promise<CmsVideo[]> {
  const settings = await getWebsiteSettings();
  const selected = (settings?.featured?.videos ?? [])
    .filter((entry): entry is CmsVideo => typeof entry === "object" && entry !== null)
    .filter((entry) => entry._status === "published" && entry.archived !== true);
  if (selected.length) return selected.slice(0, 3);
  return findPublicDocs<CmsVideo>("videos", { and: [{ featured: { equals: true } }, { _status: { equals: "published" } }, { archived: { not_equals: true } }] }, 3);
}

export async function getPortfolioProjects(category?: string): Promise<CmsPortfolio[]> {
  return findPublicDocs<CmsPortfolio>("portfolio", {
    and: [
      { _status: { equals: "published" } },
      { archived: { not_equals: true } },
      ...(category && category !== "All work" ? [{ category: { equals: category } }] : []),
    ],
  }, 100);
}

export async function getPortfolioProject(slug: string): Promise<CmsPortfolio | null> {
  if (!slug || slug.length > 160) return null;
  const projects = await findPublicDocs<CmsPortfolio>("portfolio", {
    and: [
      { slug: { equals: slug } },
      { _status: { equals: "published" } },
      { archived: { not_equals: true } },
    ],
  }, 1);
  return projects[0] ?? null;
}

export async function getPublishedReleases(): Promise<CmsRelease[]> {
  return findPublicDocs<CmsRelease>("music", { and: [{ _status: { equals: "published" } }, { archived: { not_equals: true } }] }, 50);
}

export async function getPublishedArtwork(): Promise<CmsArtwork[]> {
  return findPublicDocs<CmsArtwork>("artwork", { and: [{ _status: { equals: "published" } }, { archived: { not_equals: true } }] }, 100);
}

export async function getPublishedVideos(): Promise<CmsVideo[]> {
  return findPublicDocs<CmsVideo>("videos", { and: [{ _status: { equals: "published" } }, { archived: { not_equals: true } }] }, 50);
}

export async function getPlayableTracks(): Promise<LocalTrack[]> {
  const releases = await getPublishedReleases();
  return releases.flatMap((release) => (release.tracks ?? []).flatMap((track, index) => {
    const file = typeof track.audioFile === "object" && track.audioFile?.isPublic ? track.audioFile : null;
    const source = file?.url ?? track.audioURL ?? null;
    return source ? [{ id: `${release.slug}-${track.id ?? index}`, title: track.title, artist: siteConfig.shortName, src: source }] : [];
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

export function toProject(entry: CmsPortfolio): Project {
  const cover = typeof entry.coverImage === "object" && entry.coverImage ? entry.coverImage : null;
  return {
    slug: entry.slug,
    title: entry.title,
    category: entry.category as Project["category"],
    description: entry.shortDescription,
    year: entry.year ? String(entry.year) : undefined,
    coverImage: cover?.url ?? undefined,
    coverAlt: cover?.alt ?? entry.title,
    href: `/work/${entry.slug}`,
    status: "published",
  };
}

export function getCmsContact(settings: CmsWebsiteSettings | null): CmsServices {
  const contact = settings?.contact;
  return {
    email: contact?.email?.trim() ?? "",
    whatsappNumber: contact?.whatsappNumber?.trim() ?? "",
    socials: (contact?.socialLinks ?? []).filter((item) => item.label && item.url).map((item) => ({ label: item.label, href: item.url })),
  };
}

export function getHeroCopy(settings: CmsWebsiteSettings | null) {
  return {
    heading: settings?.homepage?.heroHeading?.trim() || "DHARSAN.",
    introduction: settings?.homepage?.heroIntroduction?.trim() || "I turn complex ideas into clear, meaningful digital experiences.",
    body: settings?.homepage?.heroBody?.trim() || "I’m Dharsan, known as Shade — a creative strategist and designer exploring the intersection of human experiences, design and technology.",
    portrait: typeof settings?.homepage?.profileImage === "object" ? settings.homepage.profileImage : null,
    resumePath: siteConfig.resumePath,
  };
}
