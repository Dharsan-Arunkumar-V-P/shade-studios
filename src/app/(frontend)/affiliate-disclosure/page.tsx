import { Container } from "@/components/shared/container";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Affiliate Disclosure", "How affiliate links and commercial recommendations are identified on Shade Studios.", "/affiliate-disclosure");
export default function AffiliateDisclosurePage() {
 return <main id="main-content" className="page-main"><Container>
 <header className="page-intro"><p className="eyebrow"><span className="eyebrow-dot" /> TRANSPARENCY / PARTNERSHIPS</p><h1>Good tools.<br /><em>Clear intentions.</em></h1><div className="page-intro__bottom"><p>Last updated: 31 December 2026. This page explains how Shade Studios may earn from recommendations.</p></div></header>
 <section className="page-section legal-content">
 <h2>How affiliate links work</h2><p>Some recommendations on this website may use affiliate links. If you click one and make a qualifying purchase or subscription, Shade Studios may receive a commission. The price you pay is not increased by using the link.</p>
 <h2>How recommendations are selected</h2><p>Recommendations are intended to reflect tools, products and services relevant to design, creative work, music production, technology and independent businesses. A commercial relationship does not guarantee a positive review or endorsement. Opinions should remain independent and based on stated experience or research.</p>
 <h2>How paid links are identified</h2><p>Affiliate links will be identified close to the recommendation with a clear label such as “Affiliate link” or “We may earn a commission”. Sponsored placements will be labelled “Advertisement” or “Sponsored”.</p>
 <h2>Current status</h2><p>Affiliate partnerships and tracking links are being established. Unless a link is explicitly labelled, assume it is a regular non-affiliate link. This page will be updated when active programmes are added.</p>
 <h2>Questions</h2><p>For questions about a recommendation or commercial relationship, contact the studio through the <a href="/contact">Contact page</a>.</p>
 </section></Container></main>;
}
