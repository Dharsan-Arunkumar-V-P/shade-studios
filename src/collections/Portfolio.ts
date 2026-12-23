import type { CollectionConfig } from "payload";
import { ownerOnly, publishedAndNotArchived } from "../access/owner";
import { getYouTubeVideoId, isHttpsUrl, isInstagramPostUrl } from "../lib/safe-urls";
import { revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate-content";

export const Portfolio: CollectionConfig = {
  slug: "portfolio",
  labels: { singular: "Project", plural: "Portfolio" },
  admin: {
    useAsTitle: "title",
    group: "The Venture",
    defaultColumns: ["title", "category", "featured", "displayOrder", "updatedAt"],
    listSearchableFields: ["title", "slug", "category"],
    description: "Evidence-led case studies. Publish only verified project information.",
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
    { name: "title", type: "text", required: true, maxLength: 120 },
    { name: "slug", type: "text", required: true, unique: true, index: true, admin: { position: "sidebar" } },
    { name: "shortDescription", type: "textarea", required: true, maxLength: 260 },
    { name: "fullDescription", type: "textarea", maxLength: 12000, admin: { description: "Project overview. Use factual, approved context." } },
    { name: "problem", type: "textarea", maxLength: 5000, admin: { description: "Verified challenge or opportunity; leave blank when unknown." } },
    { name: "researchAndDiscovery", type: "textarea", maxLength: 5000, admin: { description: "Only research actually conducted and cleared for publication." } },
    { name: "designProcess", type: "textarea", maxLength: 7000, admin: { description: "Factual process notes; do not add unverified claims." } },
    { name: "keyDecisions", type: "textarea", maxLength: 5000 },
    { name: "finalSolution", type: "textarea", maxLength: 7000 },
    { name: "outcomes", type: "textarea", maxLength: 5000, admin: { description: "Publish only verified, approved outcomes. Never invent metrics or testimonials." } },
    { name: "learnings", type: "textarea", maxLength: 5000 },
    {
      name: "category",
      type: "select",
      required: true,
      options: ["UI/UX Design", "Product Design", "Branding", "Graphic Design", "Creative Strategy", "Development", "Creative Technology", "Campaigns", "Editorial", "Rotaract Creative Work", "Experiments"],
    },
    { name: "world", type: "select", defaultValue: "venture", options: [{ label: "The Venture", value: "venture" }, { label: "The Artist", value: "artist" }] },
    { name: "coverImage", type: "upload", relationTo: "media", required: true },
    { name: "gallery", type: "upload", relationTo: "media", hasMany: true },
    { name: "role", type: "text", maxLength: 180, admin: { description: "Only add responsibilities that can be verified." } },
    { name: "tools", type: "array", fields: [{ name: "tool", type: "text", required: true }] },
    { name: "timeline", type: "text", maxLength: 120 },
    { name: "year", type: "number", min: 1980, max: 2100 },
    { name: "externalProjectURL", type: "text", validate: (value: unknown) => !value || isHttpsUrl(value) || "Enter a valid HTTPS URL." },
    { name: "relatedYouTubeURL", type: "text", validate: (value: unknown) => !value || Boolean(getYouTubeVideoId(value)) || "Enter a valid YouTube video URL." },
    { name: "relatedInstagramURL", type: "text", validate: (value: unknown) => !value || isInstagramPostUrl(value) || "Enter a public Instagram post or Reel URL." },
    { name: "featured", type: "checkbox", defaultValue: false },
    { name: "displayOrder", type: "number", defaultValue: 0, min: 0, admin: { position: "sidebar" } },
    { name: "archived", type: "checkbox", defaultValue: false, admin: { position: "sidebar", description: "Archived projects are hidden from public listings." } },
    {
      name: "seo",
      type: "group",
      fields: [
        { name: "title", type: "text", maxLength: 70 },
        { name: "description", type: "textarea", maxLength: 180 },
      ],
    },
  ],
};
