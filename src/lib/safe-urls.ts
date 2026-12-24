const instagramHosts = new Set(["instagram.com", "www.instagram.com"]);
const youtubeHosts = new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"]);
const youtubeID = /^[A-Za-z0-9_-]{11}$/;

function isHostUrl(value: unknown, hosts: Set<string>): value is string {
  if (!isHttpsUrl(value)) return false;
  try {
    return hosts.has(new URL(value).hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function isHttpsUrl(value: unknown): value is string {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

export function isInstagramPostUrl(value: unknown): value is string {
  if (!isHttpsUrl(value)) return false;
  try {
    const parsed = new URL(value);
    return instagramHosts.has(parsed.hostname.toLowerCase())
      && /^\/(p|reel|reels|tv)\/[A-Za-z0-9_-]+\/?$/.test(parsed.pathname);
  } catch {
    return false;
  }
}

export function isInstagramUrl(value: unknown): value is string {
  if (!isHostUrl(value, instagramHosts)) return false;
  try {
    return /^\/(?:[A-Za-z0-9._]+)?\/?$/.test(new URL(value).pathname);
  } catch {
    return false;
  }
}

export function isYouTubeChannelUrl(value: unknown): value is string {
  return isHostUrl(value, youtubeHosts);
}

export function isSpotifyUrl(value: unknown): value is string {
  return isHostUrl(value, new Set(["spotify.com", "www.spotify.com", "open.spotify.com"]));
}

export function getYouTubeVideoId(value: unknown): string | null {
  if (!isHttpsUrl(value)) return null;
  try {
    const parsed = new URL(value);
    if (!youtubeHosts.has(parsed.hostname.toLowerCase())) return null;

    const segments = parsed.pathname.split("/").filter(Boolean);
    const id = parsed.hostname === "youtu.be"
      ? segments[0]
      : parsed.pathname === "/watch"
        ? parsed.searchParams.get("v")
        : ["embed", "shorts", "live"].includes(segments[0] ?? "")
          ? segments[1]
          : null;

    return id && youtubeID.test(id) ? id : null;
  } catch {
    return null;
  }
}

export function getYouTubeEmbedUrl(value: unknown): string | null {
  const id = getYouTubeVideoId(value);
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}

export function getInstagramEmbedUrl(value: unknown): string | null {
  if (!isInstagramPostUrl(value)) return null;
  try {
    const parsed = new URL(value);
    return `https://www.instagram.com${parsed.pathname.replace(/\/$/, "")}/embed/`;
  } catch {
    return null;
  }
}
