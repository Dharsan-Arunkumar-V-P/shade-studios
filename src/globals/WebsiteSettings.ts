import type { GlobalConfig } from "payload";
import { ownerOnly } from "../access/owner";
import { isHttpsUrl, isInstagramUrl, isSpotifyUrl, isYouTubeChannelUrl } from "../lib/safe-urls";
import { revalidateGlobal } from "../hooks/revalidate-content";

export const WebsiteSettings: GlobalConfig = {
  slug: "website-settings",
  label: "Website Settings",
  admin: { group: "Site Settings" },
  access: {
    // This Global contains intentionally public presentation/contact data only. Never add secrets here.
    read: () => true,
    update: ownerOnly,
    readVersions: ownerOnly,
  },
  versions: { drafts: { autosave: false } },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Home",
          fields: [
            { name: "homepage", label: "Homepage content", type: "group", fields: [
              { name: "heroHeading", type: "text", defaultValue: "DHARSAN.", maxLength: 120 },
              { name: "heroPosition", type: "text", defaultValue: "Graphic Design × Branding × Creative Strategy", maxLength: 180 },
              { name: "heroIntroduction", type: "textarea", defaultValue: "I turn complex ideas into clear, meaningful digital experiences.", maxLength: 500 },
              { name: "heroBody", type: "textarea", defaultValue: "I’m Dharsan, known as Shade — a creative strategist and designer exploring the intersection of human experiences, design and technology.", maxLength: 800 },
              { name: "selectedWorkHeading", type: "text", defaultValue: "Thinking made tangible.", maxLength: 160 },
              { name: "selectedWorkDescription", type: "textarea", defaultValue: "A selection of work across strategy, product design and technology.", maxLength: 500 },
              { name: "ventureIntroduction", type: "textarea", maxLength: 800 },
              { name: "artistIntroduction", type: "textarea", maxLength: 800 },
              { name: "profileImage", type: "upload", relationTo: "media" },
              { name: "resumeDocument", type: "relationship", relationTo: "documents", admin: { hidden: true } },
            ] },
          ],
        },
        {
          label: "About",
          fields: [
            { name: "about", label: "About page content", type: "group", fields: [
              { name: "pageHeadingLead", type: "text", defaultValue: "Design is how", maxLength: 120 },
              { name: "pageHeadingEmphasis", type: "text", defaultValue: "ideas become visible.", maxLength: 160 },
              { name: "biography", type: "textarea", maxLength: 8000, admin: { description: "Use approved, first-person biography only. Do not add unverified qualifications or employment history." } },
              { name: "homepageTeaser", type: "textarea", maxLength: 500 },
              { name: "creativePhilosophy", type: "textarea", maxLength: 5000 },
              { name: "resumeDocument", type: "relationship", relationTo: "documents", admin: { hidden: true } },
            ] },
          ],
        },
        {
          label: "Work",
          fields: [
            { name: "work", label: "Work page introduction", type: "group", fields: [
              { name: "pageHeadingLead", type: "text", defaultValue: "Ideas, given", maxLength: 120 },
              { name: "pageHeadingEmphasis", type: "text", defaultValue: "a visual language.", maxLength: 160 },
              { name: "pageIntroduction", type: "textarea", defaultValue: "Brand identities, advertising creatives, campaigns, publications and digital products. Explore the thinking and craft behind each project.", maxLength: 600 },
            ] },
          ],
        },
        {
          label: "Venture",
          fields: [
            { name: "venture", label: "Venture page content", type: "group", fields: [
              { name: "pageHeadingLead", type: "text", defaultValue: "Make the complex", maxLength: 120 },
              { name: "pageHeadingEmphasis", type: "text", defaultValue: "make sense.", maxLength: 160 },
              { name: "pageIntroduction", type: "textarea", defaultValue: "Professional practice, products and entrepreneurial ideas—shaped through creative strategy, product design and technology.", maxLength: 600 },
              { name: "shadeStudiosPositioning", type: "text", defaultValue: "We make businesses make sense.", maxLength: 200 },
              { name: "shadeStudiosDescription", type: "textarea", defaultValue: "A strategy-led creative technology studio connecting strategy, information, experience and digital systems.", maxLength: 1800 },
              { name: "capabilities", type: "array", fields: [
                { name: "title", type: "text", required: true },
                { name: "description", type: "textarea", maxLength: 400 },
              ] },
              { name: "caretakerDescription", type: "textarea", defaultValue: "A small on-site guide that helps visitors find Shade’s work, music, services and background. Its navigation intelligence runs locally; an AI-powered extension remains a future possibility.", maxLength: 1800 },
              { name: "caretakerStatus", type: "text", defaultValue: "Live / local navigation guide", maxLength: 100 },
              { name: "caretakerURL", type: "text", validate: (value: unknown) => !value || isHttpsUrl(value) || "Enter a valid HTTPS URL." },
              { name: "futureVenturesNote", type: "textarea", maxLength: 1200 },
            ] },
          ],
        },
        {
          label: "Artist",
          fields: [
            { name: "artist", label: "Artist page content", type: "group", fields: [
              { name: "pageHeadingFirstLine", type: "text", defaultValue: "A space for sound,", maxLength: 120 },
              { name: "pageHeadingSecondLine", type: "text", defaultValue: "image and", maxLength: 120 },
              { name: "pageHeadingEmphasis", type: "text", defaultValue: "curiosity.", maxLength: 120 },
              { name: "introduction", type: "textarea", maxLength: 1200 },
              { name: "philosophy", type: "textarea", maxLength: 5000 },
            ] },
          ],
        },
        {
          label: "Contact & links",
          fields: [
            { name: "contact", label: "Contact details and social links", type: "group", fields: [
              { name: "pageHeadingLead", type: "text", defaultValue: "Have a brief?", maxLength: 120 },
              { name: "pageHeadingEmphasis", type: "text", defaultValue: "Let’s make it matter.", maxLength: 160 },
              { name: "pageIntroduction", type: "textarea", defaultValue: "For graphic design, branding, campaigns, creative direction or a collaboration, get in touch directly.", maxLength: 600 },
              { name: "privacyNote", type: "textarea", defaultValue: "Prefer a direct conversation? WhatsApp is available, alongside the professional design, digital art and music channels.", maxLength: 500 },
              { name: "email", type: "email" },
              { name: "whatsappNumber", type: "text", maxLength: 32, admin: { description: "International digits with optional +; this is displayed publicly." } },
              { name: "socialLinks", type: "array", admin: { description: "Links shown on the About, Artist, Contact and footer routes." }, fields: [
                { name: "label", type: "text", required: true },
                { name: "url", type: "text", required: true, validate: (value: unknown) => isHttpsUrl(value) || "Enter a valid HTTPS URL." },
              ] },
              { name: "instagramURL", type: "text", admin: { hidden: true }, validate: (value: unknown) => !value || isInstagramUrl(value) || "Enter a valid Instagram profile URL." },
              { name: "youtubeChannelURL", type: "text", validate: (value: unknown) => !value || isYouTubeChannelUrl(value) || "Enter a valid YouTube channel URL." },
              { name: "spotifyArtistURL", type: "text", admin: { hidden: true }, validate: (value: unknown) => !value || isSpotifyUrl(value) || "Enter a valid Spotify URL." },
            ] },
          ],
        },
        {
          label: "Site & SEO",
          fields: [
            { name: "seo", label: "Search and social previews", type: "group", fields: [
              { name: "siteName", type: "text", defaultValue: "Shade — Personal Portfolio & Creative Universe", maxLength: 120 },
              { name: "siteTitle", type: "text", defaultValue: "Dharsan ‘Shade’ — Creative Strategy × Product Design × Technology", maxLength: 120 },
              { name: "siteDescription", type: "textarea", defaultValue: "The portfolio of Dharsan ‘Shade’ — graphic designer, digital artist and creative strategist working across branding, campaigns, publications and digital experiences.", maxLength: 320 },
              { name: "socialImage", type: "upload", relationTo: "media", admin: { description: "Optional public image for social previews. The upload must be published and marked public in the Media Library." } },
            ] },
            { name: "footerContent", type: "textarea", label: "Footer description", defaultValue: "Creative Strategy × Product Design × Technology.", maxLength: 500 },
          ],
        },
      ],
    },
    { name: "featured", type: "group", admin: { hidden: true }, fields: [
      { name: "portfolioProjects", type: "relationship", relationTo: "portfolio", hasMany: true },
      { name: "musicReleases", type: "relationship", relationTo: "music", hasMany: true },
      { name: "artwork", type: "relationship", relationTo: "artwork", hasMany: true },
      { name: "videos", type: "relationship", relationTo: "videos", hasMany: true },
    ] },
  ],
};
