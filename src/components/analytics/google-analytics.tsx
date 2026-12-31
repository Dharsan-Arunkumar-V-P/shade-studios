"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { useCookiePreferences } from "@/components/privacy/cookie-consent";

declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: (...args: unknown[]) => void;
    __shadeAnalyticsReady?: boolean;
  }
}
const measurementId = process.env.NEXT_PUBLIC_GA_ID?.trim();

export function GoogleAnalytics() {
  const { isReady, analyticsAllowed } = useCookiePreferences();
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);

  const initialize = useCallback(() => {
    if (!measurementId || !analyticsAllowed) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = (...args: unknown[]) => { window.dataLayer?.push(args); };
    window.gtag("consent", "default", {
      analytics_storage: "denied", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("consent", "update", { analytics_storage: "granted" });
    window.gtag("config", measurementId, { send_page_view: false });
    window.__shadeAnalyticsReady = true;
    window.gtag("event", "page_view", {
      page_path: window.location.pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
    previousPath.current = pathname;
  }, [analyticsAllowed, pathname]);

  useEffect(() => {
    if (!isReady || !measurementId || analyticsAllowed || !window.gtag) return;
    window.gtag("consent", "update", {
      analytics_storage: "denied", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied",
    });
    window.__shadeAnalyticsReady = false;
    previousPath.current = null;
  }, [analyticsAllowed, isReady]);

  useEffect(() => {
    if (!analyticsAllowed || !window.__shadeAnalyticsReady || !window.gtag) return;
    if (previousPath.current === pathname) return;
    window.gtag("event", "page_view", {
      page_path: pathname, page_location: window.location.href, page_title: document.title,
    });
    previousPath.current = pathname;
  }, [analyticsAllowed, pathname]);

  if (!isReady || !analyticsAllowed || !measurementId) return null;
  return <Script id="shade-google-analytics" src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" onReady={initialize} />;
}
