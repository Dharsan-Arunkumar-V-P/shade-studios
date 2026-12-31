"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

const CONSENT_STORAGE_KEY = "shade-studios-consent-v1";

type OptionalPreferences = {
  analytics: boolean;
  marketing: boolean;
};

type StoredPreferences = OptionalPreferences & {
  version: 1;
  updatedAt: string;
};

type ConsentPanel = "hidden" | "notice" | "settings";

type CookieConsentContextValue = {
  preferences: StoredPreferences | null;
  isReady: boolean;
  panel: ConsentPanel;
  draft: OptionalPreferences;
  storageError: string | null;
  openSettings: () => void;
  closeSettings: () => void;
  updateDraft: (key: keyof OptionalPreferences, value: boolean) => void;
  savePreferences: (value: OptionalPreferences) => void;
};

const emptyPreferences: OptionalPreferences = { analytics: false, marketing: false };
const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

function isStoredPreferences(value: unknown): value is StoredPreferences {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return candidate.version === 1
    && typeof candidate.analytics === "boolean"
    && typeof candidate.marketing === "boolean"
    && typeof candidate.updatedAt === "string"
    && !Number.isNaN(Date.parse(candidate.updatedAt));
}

function useCookieConsent() {
  const context = useContext(CookieConsentContext);
  if (!context) throw new Error("Cookie consent components must be rendered inside CookieConsentProvider.");
  return context;
}

export function useCookiePreferences() {
  const { preferences, isReady } = useCookieConsent();
  return {
    isReady,
    analyticsAllowed: preferences?.analytics === true,
    marketingAllowed: preferences?.marketing === true,
  };
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<StoredPreferences | null>(null);
  const [draft, setDraft] = useState<OptionalPreferences>(emptyPreferences);
  const [panel, setPanel] = useState<ConsentPanel>("hidden");
  const [isReady, setIsReady] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      let saved: StoredPreferences | null = null;
      try {
        const storedValue = window.localStorage.getItem(CONSENT_STORAGE_KEY);
        if (storedValue) {
          const parsed: unknown = JSON.parse(storedValue);
          if (isStoredPreferences(parsed)) {
            saved = parsed;
          } else {
            console.warn("Saved cookie preferences use an unsupported format; asking the visitor again.");
            if (active) setStorageError("Saved preferences could not be read. Please choose your cookie settings again.");
          }
        }
      } catch (error) {
        console.error("Could not read saved cookie preferences.", error);
        if (active) setStorageError("Your browser could not read saved preferences. Choose a setting to continue.");
      }

      if (active) {
        setPreferences(saved);
        setDraft(saved ?? emptyPreferences);
        setPanel(saved ? "hidden" : "notice");
        setIsReady(true);
      }
    });

    return () => { active = false; };
  }, []);

  const openSettings = useCallback(() => {
    setDraft({
      analytics: preferences?.analytics ?? false,
      marketing: preferences?.marketing ?? false,
    });
    setStorageError(null);
    setPanel("settings");
  }, [preferences]);

  const closeSettings = useCallback(() => {
    setDraft({
      analytics: preferences?.analytics ?? false,
      marketing: preferences?.marketing ?? false,
    });
    setPanel(preferences ? "hidden" : "notice");
  }, [preferences]);

  const updateDraft = useCallback((key: keyof OptionalPreferences, value: boolean) => {
    setDraft((current) => ({ ...current, [key]: value }));
  }, []);

  const savePreferences = useCallback((value: OptionalPreferences) => {
    const next: StoredPreferences = {
      version: 1,
      updatedAt: new Date().toISOString(),
      analytics: value.analytics,
      marketing: value.marketing,
    };

    setPreferences(next);
    setDraft(value);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
      setStorageError(null);
      setPanel("hidden");
    } catch (error) {
      console.error("Could not persist cookie preferences.", error);
      setStorageError("Your browser blocked saving this choice. It will apply only until this page is closed.");
      setPanel("settings");
    }
  }, []);

  const value = useMemo<CookieConsentContextValue>(() => ({
    preferences,
    isReady,
    panel,
    draft,
    storageError,
    openSettings,
    closeSettings,
    updateDraft,
    savePreferences,
  }), [preferences, isReady, panel, draft, storageError, openSettings, closeSettings, updateDraft, savePreferences]);

  return (
    <CookieConsentContext.Provider value={value}>
      {children}
      <CookieConsentBanner />
    </CookieConsentContext.Provider>
  );
}

function CookieConsentBanner() {
  const { isReady, panel, draft, storageError, closeSettings, updateDraft, savePreferences } = useCookieConsent();
  if (!isReady || panel === "hidden") return null;

  return (
    <section
      className="cookie-consent"
      id="cookie-settings"
      aria-labelledby="cookie-consent-title"
      aria-live="polite"
    >
      {panel === "notice" ? (
        <div className="cookie-consent__notice">
          <div className="cookie-consent__copy">
            <h2 id="cookie-consent-title">SWEET LITTLE COOKIES, NO STRINGS ATTACHED.</h2>
          </div>
          <div className="cookie-consent__actions">
            <button className="cookie-consent__button cookie-consent__button--accept" type="button" onClick={() => savePreferences({ analytics: true, marketing: false })}>
              GOT IT
            </button>
            <button className="cookie-consent__button" type="button" onClick={() => savePreferences(emptyPreferences)}>
              NO THANKS
            </button>
          </div>
        </div>
      ) : (
        <div className="cookie-consent__settings">
          <div className="cookie-consent__settings-heading">
            <div>
              <p className="eyebrow">YOUR PRIVACY, YOUR ORBIT</p>
              <h2 id="cookie-consent-title">Cookie settings</h2>
            </div>
            <button className="cookie-consent__close" type="button" onClick={closeSettings} aria-label="Close cookie settings">
              Close
            </button>
          </div>
          <div className="cookie-consent__preferences">
            <div className="cookie-consent__preference">
              <span><strong>Essential</strong><small>Security and sign-in only. Always active.</small></span>
              <span className="cookie-consent__always-on">ALWAYS ON</span>
            </div>
            <label className="cookie-consent__preference" htmlFor="consent-analytics">
              <span><strong>Analytics</strong><small>Allows Google Analytics 4 audience measurement when configured. Loads only after you opt in.</small></span>
              <input
                id="consent-analytics"
                type="checkbox"
                checked={draft.analytics}
                onChange={(event) => updateDraft("analytics", event.currentTarget.checked)}
              />
            </label>
            <label className="cookie-consent__preference" htmlFor="consent-marketing">
              <span><strong>Third-party media &amp; marketing</strong><small>Allows YouTube and Instagram embeds and optional advertising or marketing technologies.</small></span>
              <input
                id="consent-marketing"
                type="checkbox"
                checked={draft.marketing}
                onChange={(event) => updateDraft("marketing", event.currentTarget.checked)}
              />
            </label>
          </div>
          <div className="cookie-consent__actions">
            <button className="cookie-consent__button cookie-consent__button--accept" type="button" onClick={() => savePreferences(draft)}>
              SAVE PREFERENCES
            </button>
            <button className="cookie-consent__button" type="button" onClick={() => savePreferences(emptyPreferences)}>
              NO THANKS
            </button>
          </div>
        </div>
      )}
      {storageError ? <p className="cookie-consent__error" role="alert">{storageError}</p> : null}
    </section>
  );
}

export function CookieSettingsLink() {
  const { openSettings } = useCookieConsent();
  return (
    <a href="#cookie-settings" onClick={(event) => { event.preventDefault(); openSettings(); }}>
      COOKIE SETTINGS
    </a>
  );
}

export function CookieGatedEmbed({
  src,
  title,
  allow,
  allowFullScreen = true,
  className,
}: {
  src: string;
  title: string;
  allow?: string;
  allowFullScreen?: boolean;
  className?: string;
}) {
  const { preferences, isReady, openSettings } = useCookieConsent();

  if (!isReady || preferences?.marketing !== true) {
    return (
      <div className="cookie-embed-placeholder" role="note">
        <p>Allow third-party media to load this embed.</p>
        <button type="button" onClick={openSettings}>COOKIE SETTINGS</button>
      </div>
    );
  }

  return (
    <iframe
      className={className}
      src={src}
      title={title}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      allow={allow}
      allowFullScreen={allowFullScreen}
    />
  );
}
