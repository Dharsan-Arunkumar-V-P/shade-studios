export const siteConfig = {
  name: "Dharsan Arunkumar V P",
  shortName: "Shade",
  title: "Creative Strategy × Product Design × Technology",
  description:
    "The personal portfolio and creative universe of Dharsan Arunkumar V P, professionally known as Shade.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://shadestudios.me",
  resumePath: "/documents/dharsan-shade-resume.pdf",
} as const;

export const contactConfig = {
  email: "",
  whatsappNumber: "",
  socials: [] as { label: string; href: string }[],
} as const;

export const homeCopy = {
  statement: "I turn complex ideas into clear, meaningful digital experiences.",
  introduction:
    "I’m Dharsan, known as Shade — a creative strategist and designer exploring the intersection of human experiences, design and technology.",
} as const;
