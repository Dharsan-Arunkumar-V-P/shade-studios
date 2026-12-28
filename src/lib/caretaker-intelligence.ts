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

const links = {
  work: { label: "Explore all work", href: "/work" },
  about: { label: "About Shade", href: "/about" },
  artist: { label: "Music & art", href: "/artist" },
  venture: { label: "The Venture", href: "/venture" },
  contact: { label: "Get in touch", href: "/contact" },
} satisfies Record<string, CaretakerLink>;

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function getCaretakerReply(question: string, projects: CaretakerProject[]): CaretakerReply {
  const query = normalize(question.trim());
  const project = projects.find((item) => query.includes(normalize(item.title)));

  if (project) {
    return {
      text: `${project.title} is part of ${project.category}. You can explore the full case study or browse the wider portfolio.`,
      links: [{ label: `View ${project.title}`, href: project.href }, links.work],
    };
  }

  if (/\b(music|songs?|albums?|soundtracks?|sound|artwork|artist|tracks?)\b/.test(query)) {
    return { text: "The Artist is where Shade’s music, visual art and personal experiments live.", links: [links.artist] };
  }

  if (/\b(contact|email|message|collaborat\w*|hire|brief|reach)\b/.test(query)) {
    return { text: "For a project, collaboration or question, the Contact page has the available ways to reach Shade.", links: [links.contact, links.venture] };
  }

  if (/\b(services?|strateg\w*|design\w*|technology|tech|venture|studio|practice|business)\b/.test(query)) {
    return {
      text: "Shade Studios connects creative strategy, product design and technology. The Venture explains the practice; Contact is there for a new brief.",
      links: [links.venture, links.contact],
    };
  }

  if (/\b(background|biograph\w*|bio|experience|resume|cv|who (are you|is shade)|about shade|about me)\b/.test(query)) {
    return { text: "You can find Shade’s background, approach and résumé on the About page.", links: [links.about] };
  }

  if (/\b(work|projects?|portfolio|case studies?)\b/.test(query)) {
    return { text: "Browse the project index, or ask me about a specific project by name.", links: [links.work] };
  }

  return {
    text: "I can help you find projects, Shade’s background, music and art, the studio practice, or contact details. Where should we start?",
    links: [links.work, links.about, links.artist, links.venture, links.contact],
  };
}
