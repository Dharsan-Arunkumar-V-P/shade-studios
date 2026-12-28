export type CaretakerProject = {
  title: string;
  href: string;
  category: string;
};

export type CaretakerLink = {
  label: string;
  href: string;
};

export type CaretakerReply = {
  text: string;
  links: CaretakerLink[];
};

type CaretakerQaEntry = {
  keywords: RegExp;
  reply: CaretakerReply;
};

const links = {
  work: { label: "Explore all work", href: "/work" },
  about: { label: "About Shade", href: "/about" },
  artist: { label: "Music & art", href: "/artist" },
  venture: { label: "The Venture", href: "/venture" },
  contact: { label: "Get in touch", href: "/contact" },
} satisfies Record<string, CaretakerLink>;

const caretakerStarterPrompts = [
  "What's special about The Caretaker?",
  "What does Shade do?",
  "Where can I hear the music?",
] as const;

const CARETAKER_ANNOUNCEMENT = {
  heading: "APP COMING SOON",
  intro: "I'm The Caretaker. I keep an eye on this little universe. Need help finding something?",
} as const;

const CARETAKER_QA: CaretakerQaEntry[] = [
  {
    keywords: /\b(caretaker|special|guardian|guide|who are you|what are you)\b/,
    reply: {
      text: "I'm your little guide around Shade Studios. I can help you discover Dharsan's work, music, creative experiments and everything happening in this universe.",
      links: [links.artist],
    },
  },
  {
    keywords: /\b(music|songs?|albums?|soundtracks?|sound|artwork|artist|tracks?|listen|hear)\b/,
    reply: {
      text: "Head to The Artist section — that's where Shade's music, visual art and personal experiments live. You can also use the floating music player to listen now.",
      links: [links.artist],
    },
  },
  {
    keywords: /\b(shade studios|studio|what is|universe|creative universe)\b/,
    reply: {
      text: "A creative universe exploring the intersection of design, technology and artistic expression.",
      links: [links.venture],
    },
  },
  {
    keywords: /\b(coming soon|upcoming|future|what's next|next)\b/,
    reply: {
      text: "More experiments, new releases, creative tools and perhaps a little more of me.",
      links: [links.work, links.artist],
    },
  },
  {
    keywords: /\b(contact|email|message|collaborat\w*|hire|brief|reach|get in touch)\b/,
    reply: {
      text: "For a project, collaboration or question, visit the Contact page.",
      links: [links.contact],
    },
  },
  {
    keywords: /\b(shade|dharsan|does|work|work on|do|profession|practice)\b/,
    reply: {
      text: "Shade works across design, music and technology — building identities, digital experiences and creative experiments.",
      links: [links.about, links.work],
    },
  },
] as const;

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function getCaretakerReply(question: string, projects: CaretakerProject[]): CaretakerReply {
  const query = normalize(question.trim());

  if (!query) {
    return {
      text: "Ask me anything about Shade Studios — I can point you toward the work, music, studio practice, or how to get in touch.",
      links: [links.work, links.about, links.artist, links.venture, links.contact],
    };
  }

  // Exact project match first
  const project = projects.find((item) => query.includes(normalize(item.title)));
  if (project) {
    return {
      text: `${project.title} is part of ${project.category}. You can explore the full case study or browse the wider portfolio.`,
      links: [{ label: `View ${project.title}`, href: project.href }, links.work],
    };
  }

  // Predefined Q&A matching
  const match = CARETAKER_QA.find((entry) => entry.keywords.test(query));
  if (match) {
    return match.reply;
  }

  // Unknown question — honest, modular, ready for AI backend
  return {
    text: "I'm still learning — the full AI experience is coming soon. In the meantime, try asking me about The Caretaker, Shade's work, the music, or how to get in touch.",
    links: [
      { label: "What's special about The Caretaker?", href: "/artist" },
      { label: "What does Shade do?", href: "/about" },
      { label: "Where can I hear the music?", href: "/artist" },
      links.work,
      links.contact,
    ],
  };
}

export { CARETAKER_ANNOUNCEMENT, CaretakerKnownQuestions };
export type { CaretakerQaEntry };
