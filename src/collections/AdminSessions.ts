import type { CollectionConfig } from "payload";

export const AdminSessions: CollectionConfig = {
  slug: "admin-sessions",
  admin: {
    hidden: true,
    group: false,
  },
  access: {
    admin: () => false,
    create: () => false,
    read: () => false,
    update: () => false,
    delete: () => false,
  },
  fields: [
    {
      name: "tokenHash",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: { readOnly: true },
    },
    {
      name: "user",
      type: "relationship",
      relationTo: "users",
      required: true,
      index: true,
      admin: { readOnly: true },
    },
    {
      name: "expiresAt",
      type: "date",
      required: true,
      index: true,
      admin: { readOnly: true },
    },
  ],
};
