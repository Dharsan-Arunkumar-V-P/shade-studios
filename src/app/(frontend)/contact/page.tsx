import { ArrowDownRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { ContactMethods } from "@/components/shared/contact-methods";
import { pageMetadata } from "@/lib/metadata";
import { getWebsiteSettings } from "@/lib/payload-data";

export const metadata = pageMetadata(
  "Contact Shade",
  "Start a conversation about graphic design, branding, creative strategy or a collaboration with Dharsan ‘Shade’.",
  "/contact",
);

export default async function ContactPage() {
  const settings = await getWebsiteSettings();
  return (
    <main id="main-content" className="page-main contact-page">
      <Container>
        <header className="page-intro contact-page__intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> CONTACT <span className="eyebrow-divider">/</span> OPEN A CONVERSATION</p>
          <h1>{settings?.contact?.pageHeadingLead?.trim() || "Have a brief?"}<br /><em>{settings?.contact?.pageHeadingEmphasis?.trim() || "Let’s make it matter."}</em></h1>
          <div className="page-intro__bottom"><p>{settings?.contact?.pageIntroduction?.trim() || "For graphic design, branding, campaigns, creative direction or a collaboration, get in touch directly."}</p><ArrowDownRight className="contact-page__arrow" aria-hidden="true" size={42} strokeWidth={0.8} /></div>
        </header>
        <section className="contact-page__methods page-section" aria-labelledby="contact-methods-title">
          <div className="contact-page__methods-heading"><p className="eyebrow">A DIRECT LINE</p><h2 id="contact-methods-title">Let’s begin.</h2></div>
          <ContactMethods settings={settings} />
        </section>
        <p className="contact-page__privacy">{settings?.contact?.privacyNote || "Prefer a direct conversation? WhatsApp is available, alongside the professional design, digital art and music channels."}</p>
      </Container>
    </main>
  );
}
