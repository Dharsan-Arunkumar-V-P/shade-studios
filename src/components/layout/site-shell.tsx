import type { ReactNode } from "react";
import { CinematicLoader } from "@/components/layout/cinematic-loader";
import { CreativeWidgetLoader } from "@/components/layout/creative-widget-loader";
import { SiteHeader } from "@/components/navigation/site-header";
import { SiteFooter } from "@/components/navigation/site-footer";
import { CookieConsentProvider } from "@/components/privacy/cookie-consent";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";

type SiteShellProps = { children: ReactNode };

export function SiteShell({ children }: SiteShellProps) {
  return (
    <CookieConsentProvider>
      <GoogleAnalytics />
      <CinematicLoader mode="intro" />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      {children}
      <SiteFooter />
      <CreativeWidgetLoader />
    </CookieConsentProvider>
  );
}
