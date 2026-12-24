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
    type: "Product concept",
    description:
      "A personal AI assistant concept designed to help people interact with and manage their computer workflows. The concept is in development; no unimplemented capabilities are implied.",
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
