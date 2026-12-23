import type { CollectionConfig } from "payload";
import { ownerOnly, publishedAndNotArchived } from "../access/owner";
import { getYouTubeVideoId, isHttpsUrl } from "../lib/safe-urls";
import { revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate-content";

export const Music: CollectionConfig = {
  slug: "music",
  labels: { singular: "Release", plural: "Music" },
  admin: {
    useAsTitle: "title",
    group: "The Artist",
    defaultColumns: ["title", "releaseType", "releaseDate", "featured", "_status"],
    listSearchableFields: ["title", "slug"],
  },
  access: {
    create: ownerOnly,
    read: publishedAndNotArchived,
    update: ownerOnly,
    delete: ownerOnly,
    readVersions: ownerOnly,
  },
  orderable: true,
  defaultSort: "displayOrder",
  trash: true,
  versions: { drafts: { autosave: false } },
  hooks: { afterChange: [revalidateCollection], afterDelete: [revalidateCollectionDelete] },
  fields: [
    { name: "title", type: "text", required: true, maxLength: 140 },
    { name: "slug", type: "text", required: true, unique: true, index: true, admin: { position: "sidebar" } },
    { name: "releaseType", type: "select", required: true, options: [{ label: "Single", value: "single" }, { label: "EP", value: "ep" }, { label: "Album", value: "album" }, { label: "Other", value: "other" }] },
    { name: "coverArtwork", type: "upload", relationTo: "media" },
    { name: "releaseDate", type: "date", admin: { date: { pickerAppearance: "dayOnly" } } },
    { name: "description", type: "textarea", maxLength: 4000 },
    {
      name: "tracks",
      type: "array",
      labels: { singular: "Track", plural: "Tracklist" },
      fields: [
        { name: "title", type: "text", required: true },
        { name: "audioFile", type: "upload", relationTo: "media", admin: { description: "Upload licensed audio to Media and mark it public before publishing." } },
        { name: "audioURL", type: "text", validate: (value: unknown) => !value || isHttpsUrl(value) || "Enter a valid HTTPS URL." },
        { name: "duration", type: "text", maxLength: 12 },
      ],
    },
    { name: "spotifyURL", type: "text", validate: (value: unknown) => !value || isHttpsUrl(value) || "Enter a valid HTTPS URL." },
    { name: "appleMusicURL", type: "text", validate: (value: unknown) => !value || isHttpsUrl(value) || "Enter a valid HTTPS URL." },
    { name: "youtubeURL", type: "text", validate: (value: unknown) => !value || Boolean(getYouTubeVideoId(value)) || "Enter a valid YouTube video URL." },
    { name: "soundCloudURL", type: "text", validate: (value: unknown) => !value || isHttpsUrl(value) || "Enter a valid HTTPS URL." },
    { name: "featured", type: "checkbox", defaultValue: false },
    { name: "displayOrder", type: "number", defaultValue: 0, min: 0, admin: { position: "sidebar" } },
    { name: "archived", type: "checkbox", defaultValue: false, admin: { position: "sidebar" } },
  ],
};
