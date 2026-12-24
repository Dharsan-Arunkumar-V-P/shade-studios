import type { CollectionConfig } from "payload";
import { isOwner, ownerOnly } from "../access/owner";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Owner account", plural: "Owner accounts" },
  auth: {
    tokenExpiration: 60 * 60 * 8,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    cookies: {
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
    },
  },
  admin: {
    useAsTitle: "email",
    group: false,
    hidden: true,
    description: "A single owner account. Additional account registration is disabled.",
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
