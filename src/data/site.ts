export const siteConfig = {
  name: "Dharsan Arunkumar V P",
  shortName: "Shade",
  title: "Graphic Design × Branding × Creative Strategy",
  description:
    "The portfolio of Dharsan ‘Shade’ — graphic designer, digital artist and creative strategist working across branding, campaigns, publications and digital experiences.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.shadestudios.app",
  resumePath: "/assets/documents/dharsan-shade-resume.pdf",
} as const;

export const contactConfig = {
  email: "",
  whatsappNumber: "+918925370419",
  socials: [
    { label: "DesignsDak · Instagram", href: "https://www.instagram.com/designsdak/" },
    { label: "The Memory Well · Instagram", href: "https://www.instagram.com/thememorywell/" },
    { label: "Shade Studios · YouTube", href: "https://www.youtube.com/@shadestudios69" },
  ],
} as const;

export const homeCopy = {
  statement: "I create visual identities, campaigns and digital experiences that make ideas memorable.",
  introduction:
    "I’m Dharsan, known as Shade — a graphic designer, digital artist and creative strategist working across branding, visual communication, publications and technology.",
} as const;
