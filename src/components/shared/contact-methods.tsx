import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { getCmsContact, getWebsiteSettings, type CmsWebsiteSettings } from "@/lib/payload-data";

function whatsappUrl(number: string) {
  const digits = number.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : null;
}

export async function ContactMethods({ settings }: { settings?: CmsWebsiteSettings | null }) {
  const contact = getCmsContact(settings === undefined ? await getWebsiteSettings() : settings);
  const whatsapp = whatsappUrl(contact.whatsappNumber);
  const hasMethods = Boolean(contact.email || whatsapp || contact.socials.length);

  return (
    <div className="contact-methods">
      {contact.email ? <a className="contact-method" href={`mailto:${contact.email}`}><Mail aria-hidden="true" /><span><small>EMAIL</small><strong>{contact.email}</strong></span><ArrowUpRight aria-hidden="true" /></a> : null}
      {whatsapp ? <a className="contact-method" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /><span><small>WHATSAPP</small><strong>Start a direct conversation</strong></span><ArrowUpRight aria-hidden="true" /></a> : null}
      {contact.socials.map((social) => <a className="contact-method" href={social.href} key={social.href} target="_blank" rel="noreferrer"><span><small>SOCIAL</small><strong>{social.label}</strong></span><ArrowUpRight aria-hidden="true" /></a>)}
      {!hasMethods ? (
        <p className="contact-pending"><span className="eyebrow-dot" /> Contact details are not configured yet. Add the approved email and WhatsApp number in <code>src/data/site.ts</code>.</p>
      ) : null}
    </div>
  );
}
