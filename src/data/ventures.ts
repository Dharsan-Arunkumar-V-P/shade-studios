export const studioCapabilities = [
  {
    number: "01",
    title: "Strategy & Intelligence",
    description: "Research, positioning and communication strategy.",
  },
  {
    number: "02",
    title: "Information & Experience",
    description: "Information architecture, editorial design and UX/UI.",
  },
  {
    number: "03",
    title: "Digital Systems & Engineering",
    description: "Websites, digital products and workflow systems.",
  },
] as const;

export const ventures = {
  shadeStudios: {
    name: "Shade Studios",
    positioning: "We make businesses make sense.",
    description:
      "A strategy-led creative technology studio connecting strategy, information, experience and digital systems.",
  },
  caretaker: {
    name: "The Caretaker",
    type: "Navigation companion",
    description:
      "A small on-site guide that helps visitors find Shade’s work, music, services and background. Its navigation intelligence runs locally; an AI-powered extension remains a future possibility.",
    href: "",
  },
} as const;

export type AffiliateRecommendation = {
  name: string;
  description: string;
  href: string;
  category: string;
  disclosure: string;
};

// Future content model only. No partnerships or recommendation links are configured.
export const affiliateRecommendations: AffiliateRecommendation[] = [];
