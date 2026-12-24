import type { Metadata, Viewport } from "next";
import "../globals.css";
import { siteConfig } from "@/data/site";
import { MusicPlayerProvider } from "@/components/artist/music-player-provider";
import { SiteShell } from "@/components/layout/site-shell";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Dharsan ‘Shade’ — Creative Strategy × Product Design × Technology", template: "%s — Shade" },
  description: siteConfig.description,
  applicationName: "Shade",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Shade — Personal Portfolio & Creative Universe",
    title: "Dharsan ‘Shade’ — Creative Strategy × Product Design × Technology",
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dharsan ‘Shade’ — Creative Strategy × Product Design × Technology",
    description: siteConfig.description,
  },
  icons: { icon: "/icon.svg" },
};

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
    <html lang="en">
      <body id="top">
        <MusicPlayerProvider><SiteShell>{children}</SiteShell></MusicPlayerProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
