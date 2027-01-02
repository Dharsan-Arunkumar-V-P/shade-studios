import { existsSync } from "node:fs";
import { join } from "node:path";
import { Download } from "lucide-react";
import { siteConfig } from "@/data/site";

type PublicResume = { url?: string | null; filename?: string | null };

export function ResumeCTA({ className = "", document }: { className?: string; document?: PublicResume | null }) {
  if (document?.url) {
    return <a className={`button-link button-link--outline ${className}`} href={document.url} download={document.filename ?? true}>Download résumé <Download aria-hidden="true" size={15} /></a>;
  }

  const filePath = join(process.cwd(), "public", siteConfig.resumePath.replace(/^\//, ""));
  const exists = existsSync(filePath);

  if (exists) {
    return <a className={`button-link button-link--outline ${className}`} href={siteConfig.resumePath} download>Download résumé <Download aria-hidden="true" size={15} /></a>;
  }

  return (
    <span className={`resume-cta ${className}`.trim()}>
      <button className="button-link button-link--outline" type="button" disabled aria-describedby="resume-availability-note">
        Download résumé <Download aria-hidden="true" size={15} />
      </button>
      <small id="resume-availability-note">Add the approved PDF at <code>public/assets/documents/dharsan-shade-resume.pdf</code> to enable download.</small>
    </span>
  );
}
