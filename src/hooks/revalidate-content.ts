import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";

const publicPaths = ["/", "/work", "/about", "/artist", "/venture", "/contact"];

async function revalidatePublicSite() {
  const { revalidatePath } = await import("next/cache");
  for (const path of publicPaths) revalidatePath(path);
}

export const revalidateCollection: CollectionAfterChangeHook = async ({ req }) => {
  await revalidatePublicSite();
  req.payload.logger.info("Public Shade Studios pages revalidated after content update.");
};

export const revalidateCollectionDelete: CollectionAfterDeleteHook = async ({ req }) => {
  await revalidatePublicSite();
  req.payload.logger.info("Public Shade Studios pages revalidated after content removal.");
};

export const revalidateGlobal: GlobalAfterChangeHook = async ({ req }) => {
  await revalidatePublicSite();
  req.payload.logger.info("Public Shade Studios pages revalidated after settings update.");
};
