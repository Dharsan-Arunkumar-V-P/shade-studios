import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "../globals.css";
import { siteConfig } from "@/data/site";
import { MusicPlayerProvider } from "@/components/artist/music-player-provider";
import { SiteShell } from "@/components/layout/site-shell";
import { getWebsiteSettings } from "@/lib/payload-data";
import { musicTracks as localMusicTracks } from "@/data/music";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  display: "swap",
  variable: "--font-poppins",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getWebsiteSettings();
  const seo = settings?.seo;
  const title = seo?.siteTitle?.trim() || "Dharsan ‘Shade’ — Creative Strategy × Product Design × Technology";
  const description = seo?.siteDescription?.trim() || siteConfig.description;
  const socialImage = typeof seo?.socialImage === "object"
    && seo.socialImage
    && seo.socialImage.isPublic === true
    && seo.socialImage._status === "published"
    ? seo.socialImage
    : null;
  const image = socialImage?.url
    ? new URL(socialImage.url, siteConfig.url).toString()
    : undefined;
  const images = image ? [{ url: image, alt: socialImage?.alt || title }] : undefined;
  const siteName = seo?.siteName?.trim() || "Shade — Personal Portfolio & Creative Universe";

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: title, template: "%s — Shade" },
    description,
    applicationName: "Shade",
    alternates: { canonical: "/" },
    openGraph: { type: "website", siteName, title, description, url: "/", images },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
    icons: { icon: "/icon.svg" },
  };
}

export const viewport: Viewport = { themeColor: "#09090D", colorScheme: "dark" };

// Public pages query the live CMS on the server; do not bake database-dependent content into the build.
export const dynamic = "force-dynamic";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteConfig.url,
  description: siteConfig.description,
  knowsAbout: ["Creative strategy", "Product design", "Technology", "Music", "Digital art"],
};

export default function FrontendRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={poppins.variable}>
      <body id="top">
        <MusicPlayerProvider initialTracks={localMusicTracks}>
          <SiteShell>{children}</SiteShell>
        </MusicPlayerProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
