import type { GlobalConfig } from "payload";
import { ownerOnly } from "../access/owner";
import { isHttpsUrl, isInstagramUrl, isSpotifyUrl, isYouTubeChannelUrl } from "../lib/safe-urls";
import { revalidateGlobal } from "../hooks/revalidate-content";

export const WebsiteSettings: GlobalConfig = {
  slug: "website-settings",
  label: "Website Settings",
  admin: { group: "Publishing" },
  access: {
    // This Global contains intentionally public presentation/contact data only. Never add secrets here.
    read: () => true,
    update: ownerOnly,
    readVersions: ownerOnly,
  },
  versions: { drafts: { autosave: false } },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: "homepage", type: "group", fields: [
      { name: "heroHeading", type: "text", defaultValue: "DHARSAN.", maxLength: 120 },
      { name: "heroIntroduction", type: "textarea", defaultValue: "I turn complex ideas into clear, meaningful digital experiences.", maxLength: 500 },
      { name: "heroBody", type: "textarea", defaultValue: "I’m Dharsan, known as Shade — a creative strategist and designer exploring the intersection of human experiences, design and technology.", maxLength: 800 },
      { name: "ventureIntroduction", type: "textarea", maxLength: 800 },
      { name: "artistIntroduction", type: "textarea", maxLength: 800 },
      { name: "profileImage", type: "upload", relationTo: "media" },
      { name: "resumeDocument", type: "relationship", relationTo: "documents", admin: { description: "The public résumé link appears only when its document is published and explicitly public." } },
    ] },
    { name: "contact", type: "group", fields: [
      { name: "email", type: "email" },
      { name: "whatsappNumber", type: "text", maxLength: 32, admin: { description: "International digits with optional +; this is displayed publicly." } },
      { name: "socialLinks", type: "array", fields: [
        { name: "label", type: "text", required: true },
        { name: "url", type: "text", required: true, validate: (value: unknown) => isHttpsUrl(value) || "Enter a valid HTTPS URL." },
      ] },
      { name: "instagramURL", type: "text", validate: (value: unknown) => !value || isInstagramUrl(value) || "Enter a valid Instagram profile URL." },
      { name: "youtubeChannelURL", type: "text", validate: (value: unknown) => !value || isYouTubeChannelUrl(value) || "Enter a valid YouTube channel URL." },
      { name: "spotifyArtistURL", type: "text", validate: (value: unknown) => !value || isSpotifyUrl(value) || "Enter a valid Spotify URL." },
    ] },
    { name: "featured", type: "group", fields: [
      { name: "portfolioProjects", type: "relationship", relationTo: "portfolio", hasMany: true },
      { name: "musicReleases", type: "relationship", relationTo: "music", hasMany: true },
      { name: "artwork", type: "relationship", relationTo: "artwork", hasMany: true },
      { name: "videos", type: "relationship", relationTo: "videos", hasMany: true },
    ] },
    { name: "about", type: "group", fields: [
      { name: "biography", type: "textarea", maxLength: 8000, admin: { description: "Use approved, first-person biography only. Do not add unverified qualifications or employment history." } },
      { name: "homepageTeaser", type: "textarea", maxLength: 500 },
      { name: "creativePhilosophy", type: "textarea", maxLength: 5000 },
      { name: "resumeDocument", type: "relationship", relationTo: "documents" },
    ] },
    { name: "venture", type: "group", fields: [
      { name: "shadeStudiosPositioning", type: "text", defaultValue: "We make businesses make sense.", maxLength: 200 },
      { name: "shadeStudiosDescription", type: "textarea", defaultValue: "A strategy-led creative technology studio connecting strategy, information, experience and digital systems.", maxLength: 1800 },
      { name: "capabilities", type: "array", fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea", maxLength: 400 },
      ] },
      { name: "caretakerDescription", type: "textarea", defaultValue: "A personal AI assistant concept designed to help people interact with and manage their computer workflows. The concept is in development; no unimplemented capabilities are implied.", maxLength: 1800 },
      { name: "caretakerStatus", type: "text", defaultValue: "Concept / in development", maxLength: 100 },
      { name: "caretakerURL", type: "text", validate: (value: unknown) => !value || isHttpsUrl(value) || "Enter a valid HTTPS URL." },
      { name: "futureVenturesNote", type: "textarea", maxLength: 1200 },
    ] },
    { name: "artist", type: "group", fields: [
      { name: "introduction", type: "textarea", maxLength: 1200 },
      { name: "philosophy", type: "textarea", maxLength: 5000 },
    ] },
    { name: "footerContent", type: "textarea", defaultValue: "Creative Strategy × Product Design × Technology.", maxLength: 500 },
  ],
};
