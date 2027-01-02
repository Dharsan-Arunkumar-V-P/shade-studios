export const projectCategories = [
  "All work",
  "Graphic Design",
  "Branding",
  "Campaigns",
  "Editorial",
  "UI/UX Design",
  "Product Design",
  "Creative Strategy",
  "Creative Technology",
  "Development",
  "Rotaract Creative Work",
  "Digital Art",
  "Experiments",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];
export type ProjectLifecycle = "Live" | "In Development" | "Concept";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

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
  lifecycle: ProjectLifecycle;
  featured?: boolean;
  world?: "venture" | "artist";
  overview: string;
  objective: string;
  creativeDirection: string;
  role: string;
  tools: string[];
  deliverables: string[];
  outcome?: string;
  gallery: ProjectImage[];
  links?: { label: string; href: string }[];
};

const published = "published" as const;

export const projects: Project[] = [
  {
    slug: "senate-2026",
    title: "SENATE 2026",
    category: "Rotaract Creative Work",
    description: "Event identity, campaign posters and committee communications for the District Rotaract Learning Assembly.",
    year: "2026",
    coverImage: "/assets/projects/senate/early-bird.webp",
    coverAlt: "SENATE early-bird poster thanking the Rotaract Club of Chennai Towers, dated 30 August 2026.",
    href: "/work/senate-2026",
    disciplines: ["Event branding", "Poster design", "Identity"],
    status: published,
    lifecycle: "Live",
    featured: true,
    world: "venture",
    overview:
      "SENATE is the District Rotaract Learning Assembly for Rotary International District 3233, held under the District Rotaract Council 26–27. The public artwork uses the line “Vision to Impact” and sets the assembly on 30 August 2026.",
    objective:
      "Give the assembly a recognisable mark and a set of posters that can carry registration information, club acknowledgements and the committee list without losing the identity.",
    creativeDirection:
      "The mark combines a document-shaped crest, classical columns and a single gold star. Posters keep that navy mark on a pale ground, with purple and gold used for offers and emphasis. Campaign lines such as “Early Bird Slots Claimed” sit in the same system as the committee list.",
    role: "Creatives Committee Head for SENATE 2026, leading the creative committee, alongside hands-on graphic design for the event identity, campaign posters and information layouts.",
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
    deliverables: ["SENATE assembly mark", "Early-bird registration poster", "Committee list poster", "Logo animation exports in the source folder"],
    gallery: [
      { src: "/assets/projects/senate/early-bird.webp", alt: "SENATE early-bird poster for 30 August 2026, acknowledging the Rotaract Club of Chennai Towers.", width: 1080, height: 1920 },
      { src: "/assets/projects/senate/logo.webp", alt: "SENATE logo: a document-shaped crest with columns, the words Vision to Impact, and District Rotaract Learning Assembly.", width: 647, height: 919 },
      { src: "/assets/projects/senate/committee.webp", alt: "SENATE committee list poster for the District Rotaract Council 26–27.", width: 1600, height: 2264 },
    ],
  },
  {
    slug: "xpressions-cafe",
    title: "Xpressions Café",
    category: "Graphic Design",
    description: "Promotional posters for a Nagercoil café, from quiet dessert photography to comic-style offer art.",
    coverImage: "/assets/projects/xpressions/sweet-heals.webp",
    coverAlt: "Xpressions Café poster with a chocolate cake slice and the line Sweet heals.",
    href: "/work/xpressions-cafe",
    disciplines: ["Social creatives", "Food advertising", "Poster design"],
    status: published,
    lifecycle: "Live",
    featured: true,
    world: "venture",
    overview:
      "A set of promotional posters for Xpressions Café, 1-127 College Road, Veturnimadam, Nagercoil. The February and March files include an official set and individual offer posters, with the café line “Slice of luxury.”",
    objective: "Promote specific desserts and app offers while keeping the café’s name, address and phone number readable on a phone screen.",
    creativeDirection:
      "One direction is photographic and quiet: a cake on a café table, serif and script type, and a short comfort line. Another is loud and comic: flat yellow, burst shapes and a drawn cheesecake. Both keep the X mark and the offer footer.",
    role: "Graphic design of social and promotional posters. The files sit with the internship design work. A specific client contract or job title at the café is not stated in the résumé.",
    tools: ["Adobe Photoshop"],
    deliverables: ["Dessert campaign posters", "Official monthly social sets", "Offer and app-download lockups"],
    gallery: [
      { src: "/assets/projects/xpressions/sweet-heals.webp", alt: "Xpressions Café poster reading Sweet heals, A moment of comfort, with café address and phone number.", width: 1080, height: 1350 },
      { src: "/assets/projects/xpressions/march-set.webp", alt: "Yellow comic-style Xpressions Café poster for a Nutella cheesecake, headlined Bite Boom.", width: 1080, height: 1350 },
    ],
  },
  {
    slug: "horizon-summit",
    title: "Horizon",
    category: "Branding",
    description: "Identity and announcement poster for an entrepreneurial summit by the Rotaract Club of East Coast Chennai.",
    year: "2026",
    coverImage: "/assets/projects/horizon/poster.webp",
    coverAlt: "Horizon summit poster with a gold skyline, dated 24 January 2026, presented by the Rotaract Club of East Coast Chennai.",
    href: "/work/horizon-summit",
    disciplines: ["Identity", "Event poster", "Campaign design"],
    status: published,
    lifecycle: "Live",
    featured: true,
    world: "venture",
    overview:
      "Horizon is an entrepreneurial summit presented by the Rotaract Club of East Coast Chennai, Group 5, Rotary International District 3233. The announcement poster is dated 24 January 2026 and describes it as a professional service event.",
    objective: "Establish a summit name and mark that can live on a dark poster, then carry the club, sponsor and date without crowding the skyline.",
    creativeDirection:
      "The wordmark is a tall, distressed classical face. The poster pairs it with a gold emblem, a sunrise and silhouettes, so the identity reads as an event rather than a product logo alone. Source files include alternate poster takes and a co-host layout.",
    role: "Graphic design for the summit mark and announcement posters, from the Horizon working files.",
    tools: ["Adobe Photoshop"],
    deliverables: ["Horizon wordmark", "Stay-tuned announcement poster", "Alternate poster explorations in the source folder"],
    gallery: [
      { src: "/assets/projects/horizon/poster.webp", alt: "Horizon entrepreneurial summit poster presented by the Rotaract Club of East Coast Chennai for 24 January 2026.", width: 1080, height: 1920 },
      { src: "/assets/projects/horizon/logo.webp", alt: "White distressed Horizon wordmark with the line An Entrepreneurial Summit.", width: 1600, height: 533 },
    ],
  },
  {
    slug: "rid-3233-campaigns",
    title: "District 3233 campaigns",
    category: "Campaigns",
    description: "Social campaign art for Rotary International District 3233, including the Relationship Status series.",
    coverImage: "/assets/projects/rotaract/relationship-status.webp",
    coverAlt: "Relationship Status campaign poster for Rotaract District 3233, with five people facing a pink city skyline.",
    href: "/work/rid-3233-campaigns",
    disciplines: ["Social campaign", "Illustration", "District communication"],
    status: published,
    lifecycle: "Live",
    world: "venture",
    overview:
      "Campaign artwork made for Rotary International District 3233. The Relationship Status poster uses the district and Ignite marks, the line “Where every connection creates impact,” and the hashtag #RID3233. The current résumé records service as District Group Rotaract Secretary, with coordination across clubs and involvement in Rotasia ’26, Chennai.",
    objective: "Make a district message feel social and human, while the Rotary and Rotaract marks stay visible.",
    creativeDirection:
      "A warm illustrated skyline, a shared gesture and a heart motif carry the campaign. Type mixes a high-contrast serif with a handwritten “ft. Rotaract,” so the poster can behave like a social card rather than a notice.",
    role: "Graphic design for district social campaigns. Leadership context from the résumé: District Group Rotaract Secretary, and earlier Secretary (2023–24) and President (2024–25) of the Rotaract Club of Prince Shri Venkateshwara Padmavathy Engineering College.",
    tools: ["Adobe Photoshop"],
    deliverables: ["Relationship Status campaign poster", "Further district social posts in the RID 3233 folder"],
    links: [{ label: "Rotaract club Instagram", href: "https://www.instagram.com/rac_psvpec/" }],
    gallery: [
      { src: "/assets/projects/rotaract/relationship-status.webp", alt: "Relationship Status ft. Rotaract poster for District 3233.", width: 1080, height: 1350 },
    ],
  },
  {
    slug: "mitbots",
    title: "Mitbots",
    category: "Graphic Design",
    description: "A services poster for Mitbots, made during a design internship.",
    year: "2026",
    coverImage: "/assets/projects/mitbots/services.webp",
    coverAlt: "Mitbots services poster listing software development, UI/UX design and web applications.",
    href: "/work/mitbots",
    disciplines: ["Internship", "Services poster", "Brand layout"],
    status: published,
    lifecycle: "Live",
    world: "venture",
    overview:
      "A promotional poster created for Mitbots to present its digital services through a single visual. The design brings software development, UI/UX design and web applications together using a clear hierarchy, service-led visuals and a consistent brand treatment.",
    objective: "Explain what the studio offers in one poster, using the existing red Mitbots mark.",
    creativeDirection:
      "A dark field, a large white-and-red headline, and a glass panel of three line icons. The layout stays corporate and readable rather than illustrative.",
    role: "Design intern. The résumé describes support across product design and development workflows. This poster is from the Mitbots design files.",
    tools: ["Adobe Photoshop"],
    deliverables: ["Services poster"],
    gallery: [
      { src: "/assets/projects/mitbots/services.webp", alt: "Mitbots services poster with three offering icons and contact details.", width: 1080, height: 1350 },
    ],
  },
  {
    slug: "fifth-angle-realtors",
    title: "Fifth Angle Realtors",
    category: "Branding",
    description: "A geometric identity for a real-estate name, built as vector logo artwork.",
    coverImage: "/assets/projects/fifth-angle/logo.webp",
    coverAlt: "Fifth Angle Realtors logo: four orange bars converging toward a dark vertical stroke.",
    href: "/work/fifth-angle-realtors",
    disciplines: ["Logo", "Identity"],
    status: published,
    lifecycle: "Live",
    world: "venture",
    overview:
      "Logo artwork for Fifth Angle Realtors. The source folder holds curve edits, the original vector file and print exports. A related Twinrose logo file is in the same client folder and is not presented here.",
    objective: "Turn the name into a mark that suggests perspective and property without drawing a building.",
    creativeDirection:
      "Four orange bars narrow toward a dark vertical stroke, reading as an angle in perspective. The wordmark is set in a plain geometric sans, with REALTORS tracked underneath.",
    role: "Logo design. The vector source is an Illustrator file in the Fifth Angle Realtors logo folder.",
    tools: ["Adobe Illustrator"],
    deliverables: ["Primary logo", "Curve explorations", "Print PDF export"],
    gallery: [
      { src: "/assets/projects/fifth-angle/logo.webp", alt: "Fifth Angle Realtors primary logo on black.", width: 1600, height: 534 },
    ],
  },
  {
    slug: "shade-studios-identity",
    title: "Shade Studios",
    category: "Branding",
    description: "The studio’s own crescent mark and wordmarks.",
    coverImage: "/assets/projects/shade-studios/crescent.webp",
    coverAlt: "Shade Studios logo: a gold crescent beside the words Shade studios and a gold period.",
    href: "/work/shade-studios-identity",
    disciplines: ["Identity", "Wordmark"],
    status: published,
    lifecycle: "Live",
    world: "venture",
    overview:
      "Shade Studios is the independent practice. The identity assets are a gold crescent with “Shade studios.” and a separate stencil wordmark, SHADE STUDIOS. The crescent is the mark used across this website.",
    objective: "Hold a studio name that can sit on black, carry a crescent, and stay legible as both a personal signature and a venture.",
    creativeDirection:
      "One lockup is editorial: a crescent, a high-contrast “Shade,” an italic “studios,” and a gold period. The other is architectural: stencil capitals with gaps cut through the letterforms. They are alternates, not a single unfinished logo.",
    role: "Identity design for Shade Studios, as founder.",
    tools: ["Adobe Illustrator"],
    deliverables: ["Crescent lockup", "Stencil wordmark"],
    gallery: [
      { src: "/assets/projects/shade-studios/crescent.webp", alt: "Gold crescent Shade Studios lockup on black.", width: 1254, height: 1254 },
      { src: "/assets/projects/shade-studios/wordmark.webp", alt: "Stencil capital wordmark reading SHADE STUDIOS.", width: 500, height: 500 },
    ],
  },
  {
    slug: "helix",
    title: "Helix",
    category: "UI/UX Design",
    description: "An adaptive routine builder in development, with a logo, interface studies and a written product definition.",
    coverImage: "/assets/projects/helix/interface.webp",
    coverAlt: "Dark Helix interface with a conversation on the left and a timeline planner on the right.",
    href: "/work/helix",
    disciplines: ["Product interface", "Logo", "Systems"],
    status: published,
    lifecycle: "In Development",
    world: "venture",
    overview:
      "Helix is a productivity system described in the current résumé and in the personal portfolio as an AI routine builder. The interface study shows a conversational panel beside a timeline planner. The résumé lists it as in progress: NLP-based task structuring, workflow automation and an API-driven conversation.",
    objective: "Make scheduling feel like a conversation that lands on a visible plan, instead of a form that asks for every constraint up front.",
    creativeDirection:
      "The logo is a circular monogram of a helix and an H in two blues. The interface is dark, sparse and labelled “Helix by Shade Studios,” with the plan kept on the right so the conversation does not replace the schedule.",
    role: "Product and interface design, and the product definition. A conference paper and project report exist in the Helix folder; outcomes from a public release are not claimed because the product is still in development.",
    tools: ["Figma"],
    deliverables: ["Helix monogram", "Foundational interface study", "High-fidelity planner screen", "Product definition and project report"],
    gallery: [
      { src: "/assets/projects/helix/interface.webp", alt: "Helix high-fidelity screen: chat with Helix and a timeline card for a study session.", width: 1600, height: 741 },
      { src: "/assets/projects/helix/logo.webp", alt: "Helix logo, a blue helix forming an H inside a circle.", width: 1254, height: 1254 },
      { src: "/assets/projects/helix/foundation.webp", alt: "Earlier Helix interface study.", width: 922, height: 580 },
    ],
  },
  {
    slug: "whatsapp-professionals",
    title: "WhatsApp Professionals",
    category: "UI/UX Design",
    description: "A concept for role, permission and task flows inside a familiar WhatsApp-style interface.",
    coverImage: "/assets/projects/whatsapp/roles.webp",
    coverAlt: "Concept screen for group permissions, text settings and a role colour control.",
    href: "/work/whatsapp-professionals",
    disciplines: ["UX concept", "Permissions", "Task flows"],
    status: published,
    lifecycle: "Concept",
    world: "venture",
    overview:
      "A conceptual workflow, also described on the résumé as a WhatsApp workflow system. The frames reuse WhatsApp’s chat structure and add group permissions, role colour, role naming and task assignment. It is not a released product.",
    objective: "Test whether team roles and tasks can be understood by people who already know WhatsApp, without inventing a new navigation model.",
    creativeDirection:
      "The frames stay inside the WhatsApp visual pattern: dark green chrome, list rows and simple toggles. New behaviour is limited to role colour, permission switches and a task sequence, so the concept is about the workflow rather than a new brand.",
    role: "Interaction design of the concept frames. The résumé describes the work as role-based task management with defined permissions.",
    tools: ["Figma"],
    deliverables: ["Home and chat-list frame", "Group permission and role-colour frame", "Additional task and role frames in the source folder"],
    gallery: [
      { src: "/assets/projects/whatsapp/roles.webp", alt: "WhatsApp-style group permissions concept with membership toggles and a role colour.", width: 207, height: 468 },
      { src: "/assets/projects/whatsapp/home.webp", alt: "WhatsApp-style home frame with chat rows and two added action buttons.", width: 207, height: 462 },
    ],
  },
  {
    slug: "the-memory-well",
    title: "The Memory Well",
    category: "Digital Art",
    description: "A personal digital-art identity: an abstract gallery and a circular studio mark.",
    coverImage: "/assets/projects/memory-well/mark.webp",
    coverAlt: "Circular illustration of a cloaked figure holding a well that pours colour, and a paintbrush.",
    href: "/work/the-memory-well",
    disciplines: ["Digital art", "Gallery identity"],
    status: published,
    lifecycle: "Live",
    world: "artist",
    overview:
      "The Memory Well is a personal art gallery identity. The public Instagram profile uses that name, the handle thememorywell, and the line “An Archive of Abstract Memories.” The mark is a circular illustration of a figure, a well and a brush.",
    objective: "Give the personal artwork a name and a picture that can stand as an avatar before a full gallery is curated on this site.",
    creativeDirection:
      "The mark is illustrative and saturated — violet, blue and ember — against the black-and-gold system used for the studio. Individual gallery pieces from the Instagram grid are not republished here until each file is separated and checked.",
    role: "Digital art and gallery identity, under the personal practice.",
    tools: ["Digital illustration"],
    deliverables: ["Gallery mark", "Public gallery profile"],
    links: [{ label: "The Memory Well on Instagram", href: "https://www.instagram.com/thememorywell/" }],
    gallery: [
      { src: "/assets/projects/memory-well/mark.webp", alt: "The Memory Well circular mark.", width: 1024, height: 1024 },
    ],
  },
];

export const projectCandidates = [
  "THIRAI — no project folder or artwork found",
  "East Coast Waves magazine — not found; Horizon is a summit by the Rotaract Club of East Coast Chennai",
  "SEARIC MDIO — no project folder found",
  "Lulu Mall partnership presentation — no project folder found",
  "HealthSync",
  "Funtinity",
] as const;

export function getLocalProject(slug: string) {
  return projects.find((project) => project.slug === slug && project.status === "published") ?? null;
}
