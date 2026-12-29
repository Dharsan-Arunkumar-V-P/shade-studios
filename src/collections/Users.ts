import type { CollectionConfig } from "payload";
import { isOwner, ownerOnly } from "../access/owner";
import { googleSessionStrategy } from "../auth/google";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Owner account", plural: "Owner accounts" },
  auth: {
    disableLocalStrategy: { enableFields: true, optionalPassword: true },
    strategies: [{ name: "google-session", authenticate: googleSessionStrategy }],
  },
  admin: {
    useAsTitle: "email",
    group: false,
    hidden: true,
    description: "A single owner account authenticated through the authorized Google identity.",
  },
  access: {
    admin: ({ req }) => isOwner(req.user),
    create: () => false,
    read: ownerOnly,
    update: ({ req, id }) => {
      const user = req.user;
      if (!user || !isOwner(user)) return false;
      return String(user.id) === String(id);
    },
    delete: () => false,
    unlock: ownerOnly,
  },
  fields: [
    {
      name: "googleSubject",
      type: "text",
      unique: true,
      admin: { readOnly: true, hidden: true },
    },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "owner",
      options: [{ label: "Owner", value: "owner" }],
      access: { update: () => false },
      admin: { description: "Owner-only role; cannot be changed in the dashboard." },
    },
  ],
};
