import type { CollectionConfig } from "payload";
import { ownerOnly, publishedAndNotArchived } from "../access/owner";
import { getYouTubeVideoId } from "../lib/safe-urls";
import { revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate-content";

export const Videos: CollectionConfig = {
  slug: "videos",
  labels: { singular: "Video", plural: "Videos" },
  admin: {
    useAsTitle: "title",
    group: "The Artist",
    defaultColumns: ["title", "category", "featured", "displayOrder", "_status"],
    listSearchableFields: ["title", "category"],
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
    { name: "description", type: "textarea", maxLength: 1800 },
    { name: "youtubeURL", type: "text", required: true, validate: (value: unknown) => Boolean(getYouTubeVideoId(value)) || "Enter a valid YouTube video URL." },
    { name: "youtubeVideoID", type: "text", maxLength: 11, admin: { description: "Optional; the public player derives this securely from the validated video URL." } },
    { name: "thumbnail", type: "upload", relationTo: "media" },
    { name: "category", type: "select", required: true, options: ["Music Video", "Promotional Video", "Interview", "Creative Process", "Project Showcase", "Other"] },
    { name: "featured", type: "checkbox", defaultValue: false },
    { name: "displayOrder", type: "number", defaultValue: 0, min: 0, admin: { position: "sidebar" } },
    { name: "archived", type: "checkbox", defaultValue: false, admin: { position: "sidebar" } },
  ],
};
