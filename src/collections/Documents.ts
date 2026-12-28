import path from "node:path";
import type { CollectionConfig } from "payload";
import { ownerOnly, publicDocumentRead } from "../access/owner";
import { revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate-content";

export const Documents: CollectionConfig = {
  slug: "documents",
  labels: { singular: "Document", plural: "Documents" },
  admin: {
    useAsTitle: "title",
    group: "Media & Documents",
    defaultColumns: ["title", "category", "publicDownload", "_status", "updatedAt"],
    listSearchableFields: ["title", "category"],
    description: "Uploaded outside public/; downloads require explicit publication and public permission.",
  },
  access: {
    create: ownerOnly,
    read: publicDocumentRead,
    update: ownerOnly,
    delete: ownerOnly,
    readVersions: ownerOnly,
  },
  upload: {
    staticDir: path.resolve(process.cwd(), "storage/private-documents"),
    mimeTypes: ["application/pdf"],
    pasteURL: false,
  },
  trash: true,
  versions: { drafts: { autosave: false } },
  hooks: { afterChange: [revalidateCollection], afterDelete: [revalidateCollectionDelete] },
  fields: [
    { name: "title", type: "text", required: true, maxLength: 140 },
    { name: "description", type: "textarea", maxLength: 1500 },
    { name: "category", type: "select", required: true, options: [{ label: "Résumé", value: "resume" }, { label: "Portfolio PDF", value: "portfolio" }, { label: "Project Documents", value: "project" }, { label: "Other Downloads", value: "other" }] },
    { name: "revisionDate", type: "date", admin: { date: { pickerAppearance: "dayOnly" } } },
    { name: "currentVersion", type: "checkbox", defaultValue: false, admin: { description: "Mark the current approved version; replace prior versions deliberately." } },
    { name: "publicDownload", type: "checkbox", defaultValue: false, admin: { description: "Only published documents with this explicitly enabled are downloadable without owner authentication." } },
  ],
};
