# Shade Studios — Monetization & Growth System

Last updated: 31 December 2026

## Objective

Make https://www.shadestudios.app a self-funding creative business asset. Prioritise revenue that fits the studio's actual audience and capabilities. Do not rely on advertising impressions as the only income source, and do not promise guaranteed earnings per visit.

## Current implementation

- Consent preferences already exist in `src/components/privacy/cookie-consent.tsx`.
- Google Analytics 4 integration is implemented in `src/components/analytics/google-analytics.tsx`. It loads only after analytics consent and only when `NEXT_PUBLIC_GA_ID` is configured. It tracks page views on client-side route changes.
- The footer links to Privacy, Affiliate Disclosure, Terms, Resources and Cookie Settings.
- `/resources` is a first editorial hub of creative tools. Current outbound links are ordinary links, not affiliate links.
- `/privacy`, `/affiliate-disclosure`, and `/terms` are live policy routes.
- Canonical URL fallback and `.env.example` now use `https://www.shadestudios.app`.
- No AdSense script, ad slots, affiliate tracking IDs, analytics Measurement ID or paid integrations have been added. No service is activated or paid for automatically.

## Revenue model — recommended order

### 1. Studio services (highest-priority conversion)

Make the main business model visible: brand identity, graphic design, creative strategy, product/UI design, app development and digital art. Add a clear enquiry CTA, project brief form, starting-price guidance only when approved, and a small set of credible case studies with outcomes. A single qualified client can be worth more than a large volume of display-ad impressions.

### 2. Affiliate recommendations

Use the Resources hub for honest tool comparisons, workflows, setup guides and creator toolkits. Add affiliate links only after approval and only where the product is genuinely relevant. Label each affiliate link beside the recommendation and maintain the disclosure page.

Potential programmes to evaluate:
- Adobe Affiliate / Adobe Express: official programme pages are available for India; applications are managed through Partnerize. Commission and eligible products vary by programme and terms.
- Webflow Affiliate: designed for creators, educators and publishers. The programme excludes direct one-to-one client referrals for freelancers/agencies; use the partner route for client referrals.
- Other software/tool programmes: evaluate only after checking country eligibility, payout method, minimum threshold, cookie window, prohibited traffic and current terms.

Never use fabricated referral URLs or label an ordinary link as an affiliate link.

### 3. Display advertising (later, after content depth)

Google AdSense is free to apply for, but approval is not guaranteed. Google requires original, useful content, policy compliance and site ownership. The site must be reviewed and marked Ready before ads can serve. Build a real editorial library first: practical design breakdowns, case studies, creator workflows, resource comparisons and original tutorials.

Keep ads restrained: no homepage hero ads, no intrusive overlays, no ads adjacent to the music controls or Caretaker. Consider one in-content slot on long-form resources/articles and one unobtrusive footer-area slot only if UX and performance remain strong.

Before activation:
- Complete AdSense account and site review.
- Configure the correct publisher ID and ad units.
- Add a valid `ads.txt` record from the AdSense account.
- Implement a Google-certified consent management platform where required (notably EEA/UK/Switzerland requirements) and verify consent signals. Do not assume the current custom banner is a Google-certified CMP.
- Test ad layout shift, mobile usability, performance and privacy disclosures.

### 4. Digital products

Potential products that fit the studio:
- Editable brand strategy / identity presentation templates.
- Social media campaign and publication templates.
- Figma UI kits, portfolio templates and design systems.
- Creative brief, discovery and brand audit workbooks.
- Music/visual asset packs, presets and original digital art.

Validate one small product before building a catalogue. Use a no-upfront-cost storefront/payment option with clear fees and payout availability in India. Do not integrate checkout until a provider and product are chosen.

### 5. Lead magnets and audience ownership

Publish a useful free resource (for example, a brand brief worksheet or portfolio checklist) in exchange for voluntary email signup. Add a monthly studio dispatch only after choosing a provider with an appropriate free tier and clear unsubscribe/privacy handling. Never add people to a mailing list without opt-in.

### 6. Other monetisation

- Sponsored tool reviews or creative partnerships, clearly labelled.
- Paid workshops, portfolio reviews and mentoring sessions.
- Music streaming / licensing and original artwork sales.
- Retainer packages for recurring design and creative direction.
- Carefully selected print-on-demand or digital downloads after demand is demonstrated.

## Measurement plan

Once GA4 is configured, monitor:
- Acquisition: source / medium, campaigns, landing pages.
- Engagement: engaged sessions, engagement time, scroll depth where appropriate.
- Conversion events: contact CTA clicks, enquiry submissions, résumé downloads, resource outbound clicks, affiliate outbound clicks, digital-product checkout starts and completed purchases (only where integration supports reliable confirmation).
- Quality: enquiry-to-client conversion and revenue by acquisition channel, recorded in a simple monthly ledger.

Do not count a click as a sale. Reconcile affiliate dashboards, storefront payments and client invoices separately.

## Required account setup

1. Create a GA4 property for `www.shadestudios.app`, add a Web data stream and obtain its Measurement ID (`G-XXXXXXXXXX`).
2. Add `NEXT_PUBLIC_GA_ID` to Vercel Production environment variables and redeploy. The website code is ready to use it after visitors opt into Analytics.
3. Verify page views in GA4 Realtime / DebugView after granting analytics consent. Verify no GA requests are sent after rejecting or withdrawing consent.
4. Apply for relevant affiliate programmes. Add approved tracking URLs only after acceptance.
5. Apply for AdSense when the editorial content library and policies are ready. Approval and revenue are not guaranteed.

## Financial guardrails

- Keep the stack on free tiers while possible. Do not purchase subscriptions, domains, ads, templates or paid integrations without explicit approval.
- Track domain renewal date and set a reminder well before expiry. Domain continuity depends on renewing the registration on time; ad/affiliate revenue is not guaranteed to cover it.
- Keep a small renewal reserve separate from operating cash. The annual renewal price is set by the registrar and may differ from the first-year promotional price.
- Review Vercel, database, storage and email service limits monthly. Monitor usage alerts to avoid surprise bills.
- Do not place ad scripts, affiliate redirects or tracking pixels in the site until the related provider account and consent/disclosure requirements are in place.

## Official references

- Google Analytics for Next.js: https://nextjs.org/docs/app/guides/analytics
- Google consent mode: https://support.google.com/analytics/answer/10000067
- AdSense eligibility: https://support.google.com/adsense/answer/9724
- AdSense site review: https://support.google.com/adsense/answer/7584263
- AdSense ads.txt: https://support.google.com/adsense/answer/12171612
- Adobe Affiliate: https://www.adobe.com/in/affiliates.html
- Webflow Affiliate: https://webflow.com/solutions/affiliates
- ASCI disclosure guidelines: https://www.ascionline.in/the-asci-code-guidelines/
