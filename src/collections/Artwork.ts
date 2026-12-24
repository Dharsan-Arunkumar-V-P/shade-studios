import type { CollectionConfig } from "payload";
import { ownerOnly, publishedAndNotArchived } from "../access/owner";
import { isHttpsUrl, isInstagramPostUrl } from "../lib/safe-urls";
import { revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate-content";

export const Artwork: CollectionConfig = {
  slug: "artwork",
  labels: { singular: "Artwork", plural: "Artwork" },
  admin: {
    useAsTitle: "title",
    group: "The Artist",
    defaultColumns: ["title", "category", "featured", "displayOrder", "_status"],
    listSearchableFields: ["title", "slug", "category"],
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
    { name: "image", type: "upload", relationTo: "media", required: true },
    { name: "gallery", type: "upload", relationTo: "media", hasMany: true },
    { name: "description", type: "textarea", maxLength: 5000 },
    { name: "category", type: "select", required: true, options: ["Digital Illustration", "Experimental Artwork", "Graphic Composition", "Photography", "Poster", "Visual Experiment", "Other"] },
    { name: "creationDate", type: "date", admin: { date: { pickerAppearance: "dayOnly" } } },
    { name: "instagramPostURL", type: "text", validate: (value: unknown) => !value || isInstagramPostUrl(value) || "Enter a public Instagram post, Reel or carousel URL." },
    { name: "instagramReelURL", type: "text", validate: (value: unknown) => !value || (isInstagramPostUrl(value) && /\/reel\//i.test(value)) || "Enter a valid public Instagram Reel URL." },
    { name: "instagramEmbed", type: "checkbox", defaultValue: false, admin: { description: "Opt in to an official Instagram embed. The original image and link remain the fallback." } },
    { name: "externalPortfolioURL", type: "text", validate: (value: unknown) => !value || isHttpsUrl(value) || "Enter a valid HTTPS URL." },
    { name: "instagramCaption", type: "textarea", maxLength: 2000, admin: { description: "Optional approved caption or fallback context for an Instagram embed." } },
    { name: "featured", type: "checkbox", defaultValue: false },
    { name: "displayOrder", type: "number", defaultValue: 0, min: 0, admin: { position: "sidebar" } },
    { name: "archived", type: "checkbox", defaultValue: false, admin: { position: "sidebar" } },
  ],
};
