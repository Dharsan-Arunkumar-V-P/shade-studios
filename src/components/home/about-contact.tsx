import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { getCmsContact, getWebsiteSettings } from "@/lib/payload-data";

export async function AboutPreview() {
  const settings = await getWebsiteSettings();
  return (
    <section className="about-preview section" aria-labelledby="about-preview-heading">
      <Container className="about-preview__inner">
        <Reveal className="about-preview__mark" aria-hidden="true"><span>S</span><i /></Reveal>
        <Reveal className="about-preview__copy">
          <p className="eyebrow">05 / A LITTLE ABOUT ME</p>
          <h2 id="about-preview-heading">One practice,<br /><em>many ways to make.</em></h2>
          <p>{settings?.about?.homepageTeaser || "I’m Dharsan — Shade. My work moves between strategy, design, technology and personal creative practice."}</p>
          <Link className="text-link" href="/about">More about me <ArrowUpRight aria-hidden="true" size={15} /></Link>
        </Reveal>
      </Container>
    </section>
  );
}

export async function ContactCallout() {
  const settings = await getWebsiteSettings();
  const contact = getCmsContact(settings);
  return (
    <section className="contact-callout" aria-labelledby="contact-callout-heading">
      <Container className="contact-callout__inner">
        <Reveal>
          <p className="eyebrow">06 / THE NEXT CONVERSATION</p>
          <h2 id="contact-callout-heading">Have a thoughtful<br /><em>project in mind?</em></h2>
          <p>For strategy, design, technology or a collaboration, let’s start a conversation.</p>
          <Link className="contact-callout__link" href="/contact">Get in touch <MoveUpRight aria-hidden="true" size={18} /></Link>
          {!contact.email && !contact.whatsappNumber && !contact.socials.length ? <span className="contact-callout__note">Contact details are being configured.</span> : null}
        </Reveal>
        <div className="contact-callout__moon" aria-hidden="true"><span /></div>
      </Container>
    </section>
  );
}
