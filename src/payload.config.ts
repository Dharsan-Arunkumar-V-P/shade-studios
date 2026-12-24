import path from "node:path";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { Users } from "./collections/Users";
import { Portfolio } from "./collections/Portfolio";
import { Music } from "./collections/Music";
import { Artwork } from "./collections/Artwork";
import { Videos } from "./collections/Videos";
import { Documents } from "./collections/Documents";
import { Media } from "./collections/Media";
import { WebsiteSettings } from "./globals/WebsiteSettings";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const publicOrigin = process.env.NEXT_PUBLIC_SITE_URL ?? "https://shadestudios.me";
const s3Enabled = Boolean(
  process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY,
);

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET ?? "",
  serverURL: publicOrigin,
  csrf: [publicOrigin, "http://localhost:3000"],
  cors: [publicOrigin, "http://localhost:3000"],
  telemetry: false,
  editor: lexicalEditor(),
  admin: {
    user: Users.slug,
    importMap: { baseDir: currentDirectory },
    components: {
      graphics: {
        Logo: "/components/admin/brand#ShadeAdminLogo",
        Icon: "/components/admin/brand#ShadeAdminIcon",
      },
    },
    meta: {
      title: "Shade Studios Admin",
      titleSuffix: " — Shade Studios",
      description: "Private owner dashboard for the Shade Studios website.",
      robots: "noindex, nofollow, noarchive",
      icons: [{ rel: "icon", type: "image/svg+xml", url: "/icon.svg" }],
      openGraph: { title: "Shade Studios Admin", description: "Private owner dashboard." },
    },
    theme: "dark",
    routes: { createFirstUser: "/create-first-user" },
    autoLogin: false,
    autoRefresh: true,
  },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL ?? "" },
    migrationDir: path.resolve(process.cwd(), "src/migrations"),
  }),
  collections: [Users, Portfolio, Music, Artwork, Videos, Documents, Media],
  globals: [WebsiteSettings],
  upload: {
    requestSizeLimit: 25 * 1024 * 1024,
    limits: { fileSize: 20 * 1024 * 1024, files: 3, fields: 40 },
    safeFileNames: true,
    abortOnLimit: true,
  },
  sharp,
  plugins: s3Enabled ? [
    s3Storage({
      bucket: process.env.S3_BUCKET!,
      config: {
        region: process.env.S3_REGION ?? (process.env.S3_ENDPOINT ? "auto" : "us-east-1"),
        ...(process.env.S3_ENDPOINT ? { endpoint: process.env.S3_ENDPOINT, forcePathStyle: true } : {}),
        ...(process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY
          ? { credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY } }
          : {}),
      },
      collections: {
        media: { prefix: "media" },
        documents: { prefix: "private-documents" },
      },
    }),
  ] : [],
  typescript: {
    outputFile: path.resolve(currentDirectory, "payload-types.ts"),
    strictDraftTypes: true,
  },
});
