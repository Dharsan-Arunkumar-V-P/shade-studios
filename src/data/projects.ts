export const projectCategories = [
  "All work",
  "Product Design",
  "UI/UX Design",
  "Branding",
  "Graphic Design",
  "Creative Strategy",
  "Creative Technology",
  "Campaigns",
  "Editorial",
  "Development",
  "Rotaract Creative Work",
  "Experiments",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  year?: string;
  coverImage?: string;
  coverAlt?: string;
  href: string;
  disciplines?: string[];
  status: "published" | "pending-editorial";
};

// Case studies stay out of the public portfolio until facts and assets are verified.
export const projects: Project[] = [];

// Candidate titles supplied for editorial review; not displayed as published work.
export const projectCandidates = [
  "Helix",
  "HealthSync",
  "Funtinity",
  "East Coast Waves",
  "SENATE",
  "THIRAI",
] as const;
