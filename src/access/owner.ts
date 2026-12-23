import type { Access, Where } from "payload";

export function isOwner(user: { role?: unknown } | null | undefined): boolean {
  return user?.role === "owner";
}

export const ownerOnly: Access = ({ req }) => isOwner(req.user);

export const publishedAndNotArchived: Access = ({ req }) => {
  if (isOwner(req.user)) return true;
  const where: Where = {
    and: [
      { _status: { equals: "published" } },
      { archived: { not_equals: true } },
    ],
  };
  return where;
};

export const publicMediaRead: Access = ({ req }) => {
  if (isOwner(req.user)) return true;
  const where: Where = {
    and: [
      { isPublic: { equals: true } },
      { _status: { equals: "published" } },
    ],
  };
  return where;
};

export const publicDocumentRead: Access = ({ req }) => {
  if (isOwner(req.user)) return true;
  const where: Where = {
    and: [
      { _status: { equals: "published" } },
      { publicDownload: { equals: true } },
    ],
  };
  return where;
};
