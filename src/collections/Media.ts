import path from "node:path";
import { randomUUID } from "node:crypto";
import type { CollectionConfig } from "payload";
import { ownerOnly, publicMediaRead } from "../access/owner";
import { revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate-content";

const allowedMimeTypes = [
  "image/jpeg", "image/png", "image/webp", "image/avif", "image/gif",
  "application/pdf", "audio/mpeg", "audio/wav", "audio/ogg", "audio/mp4",
  "video/mp4", "video/webm",
];

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Media item", plural: "Media Library" },
  admin: {
    useAsTitle: "filename",
    group: "Media & Documents",
    defaultColumns: ["filename", "mediaCategory", "assetKey", "isPublic", "updatedAt"],
    listSearchableFields: ["filename", "assetKey", "alt", "caption", "description"],
    description: "Uploaded media starts as a draft and private. Publish it and mark it public only when safe for public use.",
  },
  access: {
    create: ownerOnly,
    read: publicMediaRead,
    update: ownerOnly,
    delete: ownerOnly,
    readVersions: ownerOnly,
  },
  versions: { drafts: { autosave: false } },
  upload: {
    staticDir: path.resolve(process.cwd(), "storage/media"),
    mimeTypes: allowedMimeTypes,
    pasteURL: false,
    imageSizes: [
      { name: "thumbnail", width: 520, height: 360, position: "centre", withoutEnlargement: true },
      { name: "social", width: 1200, height: 630, position: "centre", withoutEnlargement: true },
    ],
    adminThumbnail: "thumbnail",
  },
  hooks: {
    beforeChange: [({ data }) => {
      if (typeof data.assetKey === "string") {
        data.assetKey = data.assetKey.trim().replace(/^\/+/, "") || null;
      }
      return data;
    }],
    afterChange: [revalidateCollection],
    afterDelete: [revalidateCollectionDelete],
    beforeOperation: [({ operation, req }) => {
      if ((operation === "create" || operation === "update") && req.file) {
        const extension = path.extname(req.file.name).toLowerCase().replace(/[^.a-z0-9]/g, "");
        const base = path.basename(req.file.name, path.extname(req.file.name))
          .normalize("NFKD")
          .replace(/[^a-zA-Z0-9_-]+/g, "-")
          .replace(/-{2,}/g, "-")
          .replace(/^-|-$/g, "")
          .slice(0, 70) || "upload";
        req.file.name = `${randomUUID()}-${base}${extension}`;
      }
    }],
  },
  fields: [
    { name: "alt", type: "text", maxLength: 300, admin: { description: "Describe meaningful visual content; leave empty only for decorative assets." } },
    { name: "caption", type: "textarea", maxLength: 1800 },
    { name: "mediaCategory", type: "select", required: true, defaultValue: "image", options: [{ label: "Image / artwork", value: "image" }, { label: "PDF / document", value: "document" }, { label: "Audio", value: "audio" }, { label: "Video", value: "video" }] },
    { name: "description", type: "textarea", maxLength: 1800 },
    {
      name: "assetKey",
      type: "text",
      unique: true,
      maxLength: 240,
      admin: {
        description: "Optional exact public path from Page Inventory, without the leading slash. A published, public image with this key replaces that website image without a code change.",
      },
    },
    { name: "uploadedDate", type: "date", defaultValue: () => new Date().toISOString(), admin: { readOnly: true, date: { pickerAppearance: "dayOnly" } } },
    { name: "isPublic", type: "checkbox", defaultValue: false, admin: { position: "sidebar", description: "Public access requires both this switch and the Published status." } },
  ],
};
