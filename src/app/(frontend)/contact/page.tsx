import { ArrowDownRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { ContactMethods } from "@/components/shared/contact-methods";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact Shade",
  "Start a conversation about creative strategy, product design, technology or a collaboration with Dharsan ‘Shade’.",
  "/contact",
);

export default function ContactPage() {
  return (
    <main id="main-content" className="page-main contact-page">
      <Container>
        <header className="page-intro contact-page__intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> CONTACT <span className="eyebrow-divider">/</span> OPEN A CONVERSATION</p>
          <h1>Good things start<br /><em>with a question.</em></h1>
          <div className="page-intro__bottom"><p>For strategy, design, technology or a creative collaboration, share a little about what you’re thinking.</p><ArrowDownRight className="contact-page__arrow" aria-hidden="true" size={42} strokeWidth={0.8} /></div>
        </header>
        <section className="contact-page__methods page-section" aria-labelledby="contact-methods-title">
          <div className="contact-page__methods-heading"><p className="eyebrow">A DIRECT LINE</p><h2 id="contact-methods-title">Let’s begin.</h2></div>
          <ContactMethods />
        </section>
        <p className="contact-page__privacy">Contact channels will be activated after approved email and WhatsApp details are configured. No third-party form or tracking is used on this page.</p>
      </Container>
    </main>
  );
}
