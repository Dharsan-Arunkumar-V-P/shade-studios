import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { BrandLogo } from "@/components/shared/brand-logo";
import { getPublicResume } from "@/lib/payload-data";
import { ResumeCTA } from "@/components/shared/resume-cta";

export async function SiteHeader() {
  const resume = await getPublicResume();
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="brand" href="/" aria-label="Shade Studios — home">
          <BrandLogo alt="" className="brand__logo" loading="eager" />
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
              {item.href === "/contact" ? <ArrowUpRight aria-hidden="true" size={13} /> : null}
            </Link>
          ))}
        </nav>
        <div className="site-header__resume"><ResumeCTA document={resume} /></div>

        <details className="mobile-nav">
          <summary aria-label="Toggle navigation menu">
            <span className="mobile-nav__menu">Menu</span>
            <span className="mobile-nav__close">Close</span>
            <span className="mobile-nav__icon" aria-hidden="true"><i /><i /></span>
          </summary>
          <nav aria-label="Mobile navigation">
            {navigationItems.map((item, index) => (
              <Link key={item.href} href={item.href}>
                <span className="mobile-nav__index">0{index + 1}</span>
                {item.label}
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
