import { ArrowUpRight, FileText, Image as ImageIcon, Music2, Settings2 } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { ShadeAdminLogo } from "@/components/admin/brand";

const settingsHref = "/admin/globals/website-settings";
const mediaHref = "/admin/collections/media";
const documentsHref = "/admin/collections/documents";

type RouteEntry = {
  path: string;
  page: string;
  source: string;
  href?: string;
  editHref?: string;
  editLabel?: string;
  collections?: { label: string; href: string }[];
};

const routes: RouteEntry[] = [
  { path: "/", page: "Home", source: "Hero copy, profile image, selected-work introduction and featured worlds.", editHref: settingsHref, editLabel: "Edit home content" },
  { path: "/about", page: "About", source: "Headings, biography, philosophy, profile image and social links.", editHref: settingsHref, editLabel: "Edit about content" },
  { path: "/work", page: "Work", source: "Page introduction is editable; project stories stay in the codebase. Replace matching project images in Media Library.", editHref: settingsHref, editLabel: "Edit page introduction" },
  { path: "/venture", page: "The Venture", source: "Page copy, studio positioning, capabilities and venture information.", editHref: settingsHref, editLabel: "Edit venture content" },
  { path: "/artist", page: "The Artist", source: "Page copy and published music, artwork and video collections.", editHref: settingsHref, editLabel: "Edit artist page copy", collections: [{ label: "Music", href: "/admin/collections/music" }, { label: "Artwork", href: "/admin/collections/artwork" }, { label: "Videos", href: "/admin/collections/videos" }] },
  { path: "/contact", page: "Contact", source: "Contact details, social links, page copy and privacy note.", editHref: settingsHref, editLabel: "Edit contact details" },
  { path: "/work/[slug]", href: "/work", page: "Project case studies", source: "Project narratives and links are code-owned. Their existing image assets can be replaced using the keys below." },
];

const managementActions = [
  { title: "Page copy & site settings", description: "Edit page headings, descriptions, links, contact details and SEO.", href: settingsHref, label: "Open Website Settings", icon: Settings2 },
  { title: "Media Library", description: "Replace public images and manage artwork, audio and video files.", href: mediaHref, label: "Manage media", icon: ImageIcon },
  { title: "Documents", description: "Upload and publish the current résumé or other downloadable PDFs.", href: documentsHref, label: "Manage documents", icon: FileText },
  { title: "Artist releases", description: "Manage release details and track links; artwork and video collections are also available.", href: "/admin/collections/music", label: "Manage Artist content", icon: Music2 },
];

function projectAssets(project: Project) {
  const assets = new Map<string, { alt: string; uses: Set<string> }>();
  if (project.coverImage) {
    const key = project.coverImage.replace(/^\/+/, "");
    assets.set(key, { alt: project.coverAlt || project.title, uses: new Set(["Cover"]) });
  }
  for (const image of project.gallery) {
    const key = image.src.replace(/^\/+/, "");
    const asset = assets.get(key) ?? { alt: image.alt, uses: new Set<string>() };
    asset.uses.add("Gallery");
    assets.set(key, asset);
  }
  return [...assets].map(([key, asset]) => ({ key, alt: asset.alt, usage: [...asset.uses].join(" + ") }));
}

export function WebsiteManager() {
  return (
    <section className="shade-admin-manager" aria-labelledby="shade-admin-manager-heading">
      <header className="shade-admin-manager__header">
        <div>
          <ShadeAdminLogo />
          <p className="shade-admin-manager__eyebrow">WEBSITE STUDIO / OWNER WORKSPACE</p>
          <h1 id="shade-admin-manager-heading">Manage your website.</h1>
          <p>Update the words, links and media that make Shade Studios yours. Your portfolio stories and visual design remain safely maintained in the codebase.</p>
        </div>
        <a className="shade-admin-manager__public-link" href="/" target="_blank" rel="noreferrer">
          View public website <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </header>

      <section className="shade-admin-manager__actions" aria-label="Management shortcuts">
        {managementActions.map(({ title, description, href, label, icon: Icon }) => (
          <article className="shade-admin-manager__action" key={title}>
            <Icon aria-hidden="true" size={21} strokeWidth={1.5} />
            <h2>{title}</h2>
            <p>{description}</p>
            <a href={href}>{label} <ArrowUpRight aria-hidden="true" size={14} /></a>
          </article>
        ))}
      </section>

      <section className="shade-admin-manager__pages" aria-labelledby="shade-admin-manager-pages">
        <div className="shade-admin-manager__section-heading">
          <div>
            <p className="shade-admin-manager__eyebrow">PUBLIC ROUTES</p>
            <h2 id="shade-admin-manager-pages">Your pages, at a glance.</h2>
          </div>
          <p>Open a page to preview it, or jump to the editor for its manageable content.</p>
        </div>
        <div className="shade-admin-manager__page-grid">
          {routes.map((route) => (
            <article className="shade-admin-manager__page" key={route.path}>
              <div className="shade-admin-manager__page-title">
                <h3>{route.page}</h3>
                <code>{route.path}</code>
              </div>
              <p>{route.source}</p>
              <div className="shade-admin-manager__page-actions">
                <a href={route.href ?? route.path} target="_blank" rel="noreferrer">Preview <ArrowUpRight aria-hidden="true" size={13} /></a>
                {route.editHref ? <a href={route.editHref}>{route.editLabel} <ArrowUpRight aria-hidden="true" size={13} /></a> : null}
              </div>
              {"collections" in route && route.collections ? (
                <nav className="shade-admin-manager__collection-links" aria-label="Artist content collections">
                  {route.collections.map((collection) => <a href={collection.href} key={collection.href}>{collection.label}</a>)}
                </nav>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="shade-admin-manager__assets" id="replaceable-media" aria-labelledby="shade-admin-manager-assets">
        <div className="shade-admin-manager__section-heading">
          <div>
            <p className="shade-admin-manager__eyebrow">PRESERVED PORTFOLIO</p>
            <h2 id="shade-admin-manager-assets">Replace an image without changing a project.</h2>
          </div>
          <p>Upload a replacement in Media Library with the exact key shown. Publish it and mark it public; project copy and links remain untouched.</p>
        </div>
        <div className="shade-admin-manager__project-list">
          {projects.map((project) => (
            <details key={project.slug}>
              <summary>{project.title}<span>{projectAssets(project).length} replaceable assets</span></summary>
              <ul>
                {projectAssets(project).map((asset) => <li key={asset.key}><code>{asset.key}</code><small>{asset.usage} · {asset.alt}</small></li>)}
              </ul>
              <p className="shade-admin-manager__project-route">Case study route: <code>/work/{project.slug}</code></p>
              {project.links?.length ? (
                <ul className="shade-admin-manager__project-links">
                  {project.links.map((link) => <li key={link.href}><a href={link.href} target="_blank" rel="noreferrer">{link.label} · {link.href}</a></li>)}
                </ul>
              ) : null}
            </details>
          ))}
        </div>
      </section>
    </section>
  );
}
