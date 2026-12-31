import { Container } from "@/components/shared/container";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Website Terms", "Terms for using the Shade Studios website and its published content.", "/terms");
export default function TermsPage() {
 return <main id="main-content" className="page-main"><Container>
 <header className="page-intro"><p className="eyebrow"><span className="eyebrow-dot" /> THE FINE PRINT / WEBSITE TERMS</p><h1>Use it well.<br /><em>Respect the work.</em></h1><div className="page-intro__bottom"><p>Last updated: 31 December 2026. These terms apply to your use of www.shadestudios.app.</p></div></header>
 <section className="page-section legal-content">
 <h2>Website content</h2><p>Unless otherwise stated, original writing, design, artwork, photography, branding, music and other creative material published by Shade Studios are owned by the studio or used with permission. You may view and share links to public pages. Reproduction, redistribution or commercial use requires prior written permission from the relevant rights holder.</p>
 <h2>Portfolio and case studies</h2><p>Portfolio material is provided to demonstrate creative work and capabilities. Project scope, credits and outcomes are described in good faith. Third-party names, marks and materials remain the property of their respective owners.</p>
 <h2>External links and recommendations</h2><p>This website may link to third-party services, products or resources. Those services operate under their own terms and privacy practices. Some recommendations may be affiliate links; see the <a href="/affiliate-disclosure">Affiliate Disclosure</a>.</p>
 <h2>No guarantee</h2><p>The website and its content are provided for general information and portfolio purposes. Availability, accuracy and external services may change. Nothing on this website is professional legal, financial or technical advice for your specific circumstances.</p>
 <h2>Contact</h2><p>For permissions, corrections or questions about these terms, use the <a href="/contact">Contact page</a>.</p>
 </section></Container></main>;
}
