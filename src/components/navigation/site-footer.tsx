import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "@/components/shared/brand-logo";
import { CookieSettingsLink } from "@/components/privacy/cookie-consent";
import { getCmsContact, getWebsiteSettings } from "@/lib/payload-data";

export async function SiteFooter() {
  const settings = await getWebsiteSettings();
  const contact = getCmsContact(settings);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__identity">
            <Link className="brand" href="/" aria-label="Shade Studios — home">
              <BrandLogo alt="" className="brand__logo" loading="eager" />
            </Link>
            <p>{settings?.footerContent?.trim() || siteConfig.title}</p>
          </div>
          <nav className="site-footer__links" aria-label="Footer navigation">
            {navigationItems.map((item) => (
              <Link href={item.href} key={item.href}>{item.label}</Link>
            ))}
            {contact.email ? (
              <a href={`mailto:${contact.email}`}>
                Email <ArrowUpRight aria-hidden="true" size={13} />
              </a>
            ) : null}
            {contact.socials.map((social) => (
              <a href={social.href} key={social.href} target="_blank" rel="noreferrer">
                {social.label} <ArrowUpRight aria-hidden="true" size={13} />
              </a>
            ))}
            <Link href="/resources">Resources</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/affiliate-disclosure">Affiliate disclosure</Link>
            <Link href="/terms">Terms</Link>
            <CookieSettingsLink />
          </nav>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Dharsan Arunkumar V P</span>
          <span>Made with intention, under the same sky.</span>
          <a href="#top" className="back-to-top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
