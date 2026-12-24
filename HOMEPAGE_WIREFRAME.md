# Homepage Wireframe & Content Plan

**Status:** Planning specification — not implementation-ready assets or production copy  
**Date:** 2026-12-24  
**Route:** `/`

## Experience goals

1. Make Shade's professional positioning and selected portfolio work the first discovery priority.
2. Introduce The Venture and The Artist as distinct, connected worlds after the professional work.
3. Make a clear path to the work, each world, About and Contact without adding unnecessary homepage sections.
4. Carry one shared editorial design system across both worlds: typography, grid, navigation, spacing and crescent motif; let imagery, composition and atmospheric treatment make each world distinct.
5. Keep the page fast, accessible and calm. All copy below is proposed direction and should be refined against confirmed biography, project facts and available assets. Never imply a project, role, result or metric that has not been verified.

## Shared visual foundation

- **Palette:** Cosmic Black `#09090D`, Bone White `#F4F0E8`, Champagne Yellow `#EBD49A`. Use these as the core; gradients should be subtle tonal extensions, not a new neon palette.
- **Type:** a highly legible editorial display face for large statements, paired with a neutral, readable text face. Confirm licensed web fonts and final type scale before implementation. Use small uppercase labels sparingly for metadata.
- **Composition:** generous negative space, strong alignment, asymmetry with clear reading order, fine rules and restrained celestial diagrams. Keep decorative elements behind or outside readable content.
- **World distinction:** The Venture is composed, grid-led and evidence-oriented; The Artist is more image-led, expressive and layered. Both retain legible type, consistent navigation and the core palette.
- **Crescent:** a recurring framing/wayfinding motif, not a logo repeated in every component. Avoid excessive stars, generic particle fields and decorative noise.
- **Accessibility:** semantic heading order, visible keyboard focus, sufficient contrast, descriptive image alternatives when images convey content, and no information conveyed by color or motion alone.

## Desktop-first page wireframe

Use a centered editorial container with a generous maximum width and fluid side gutters. At wide and ultrawide widths, cap content width and let background atmosphere breathe rather than stretching text or cards edge-to-edge. The outline below is the intended reading order.

```text
┌────────────────────────────────────────────────────────────────────┐
│ HEADER  Shade / crescent     Work  About  Artist  Venture  Contact │
├────────────────────────────────────────────────────────────────────┤
│ HERO                                                               │
│  NAME + POSITIONING + INTRO       Portrait + project-image collage │
│  [Explore selected work ↓]                          crescent/orbit  │
├────────────────────────────────────────────────────────────────────┤
│ SELECTED WORK                                                      │
│  Section title + Work index link                                   │
│  ┌──────────────────────── Lead case study ─────────────────────┐ │
│  └──────────────────────────────────────────────────────────────┘ │
│  ┌──────────── Supporting case ─────┐ ┌──── Supporting case ────┐ │
├────────────────────────────────────────────────────────────────────┤
│ THE VENTURE  structured/editorial introduction + venture imagery  │
├────────────────────────────────────────────────────────────────────┤
│ THE ARTIST   expressive/image-led introduction + artwork imagery  │
├────────────────────────────────────────────────────────────────────┤
│ ABOUT        concise personal introduction + portrait detail       │
├────────────────────────────────────────────────────────────────────┤
│ CONTACT      direct invitation + contact action                    │
├────────────────────────────────────────────────────────────────────┤
│ FOOTER       wordmark, route links, socials, copyright              │
└────────────────────────────────────────────────────────────────────┘
```

The section blocks below specify content, layout, assets, behavior and responsive changes. Exact card count depends on verified portfolio material; do not fill empty slots with invented or placeholder-as-fact projects.

## 1. Header and navigation

**Purpose**  
Orient visitors quickly, keep the professional portfolio one action away, and provide clear portals to the two worlds without letting navigation overwhelm the hero.

**Content and proposed labels**
- Wordmark: **Shade** with a small crescent mark; accessible name remains “Shade.”
- Primary links, in this order: **Work**, **About**, **The Artist**, **The Venture**, **Contact**.
- Optional single compact action treatment for **Contact**, visually quieter than the hero CTA.
- Include a skip-to-content link as the first keyboard-accessible control.

**Desktop layout and hierarchy**  
A slim header aligned to the page container, with wordmark on the left and a single horizontal navigation row on the right. Keep the two world links text-led and equal in navigation weight. A hairline or subtle tonal shift may separate header from page content. Avoid a large opaque navigation bar that consumes the hero.

**Image/asset requirements**  
A custom, simple crescent/wordmark vector, or a typographic wordmark with a CSS-drawn crescent after brand approval. No photographic asset required.

**Motion and interaction**  
No entrance animation necessary. A subtle color/underline response on hover and clear focus styles are sufficient. If the header becomes sticky, it may compact once after the hero; it must not cover anchor targets. Do not hide the navigation based on scroll direction.

**Mobile and intermediate adaptation**  
At tablet widths, retain the horizontal nav only while links remain comfortably tappable. At phone widths, show the wordmark and a clearly labeled menu button; open a simple full-width or full-screen menu with the same five links in large type, a visible close control and logical focus management. Close on selection and Escape, return focus to the trigger, and prevent background content from receiving focus while open. Keep the menu static or use a short opacity/transform transition; respect reduced motion.

## 2. Hero composition

**Purpose**  
Introduce Shade and the professional positioning immediately, establish authorship, and invite visitors to discover real selected work. The hero may hint at a larger creative universe, but must not lead with a competing Artist/Venture portal.

**Proposed copy**
- Eyebrow: **D H A R S A N  “ S H A D E ”  A R U N K U M A R  V P** (typographic treatment optional; confirm preferred public name styling).
- H1: **Creative strategy. Product design. Technology.**
- Supporting line: **I bring clear thinking, considered design and technology together to shape useful products, ventures and creative worlds.**
- Primary CTA: **Explore selected work** (scrolls to Selected Work; keyboard accessible).
- Secondary text link: **A little about me** → `/about`.

These are draft lines, not claims of specific client work or outcomes. Confirm first-person voice and public-name styling with Shade before launch.

**Desktop layout and visual hierarchy**  
An asymmetric two-part composition on a spacious 12-column grid:
- Left: name/eyebrow, large 2–3 line H1, short supporting copy, primary work CTA, then quiet About link.
- Right: one strong, authentic portrait as the anchor, paired with two or three cropped project/artifact details. Arrange them as a deliberate editorial collage on a shallow orbit, not as floating UI mockups. The crescent can partially frame the portrait or sit behind the collage, with one fine orbital arc and a few precise constellation points.
- Keep the text as the dominant first read and the portrait as the human anchor. The collage should suggest range; it must not fabricate projects, products or screens.
- The lower edge can use a fine rule and small “Selected work”/scroll cue, not a full-screen prompt.

**Image/asset requirements**
- A current, approved portrait with portrait and landscape crops; confirm usage rights and alt text.
- One to three real project details selected from verified work (interface, identity, editorial image, physical artifact). Use only assets with permission and accurate context. If unavailable, use a restrained abstract celestial composition rather than invented portfolio visuals.
- A scalable crescent/orbit illustration, preferably lightweight vector/CSS; do not render a large particle canvas.
- No actual image assets are currently present in the repository; sourcing, permissions and selection remain open.

**Motion and interaction**  
On initial load, reveal text and image with a short, low-distance opacity/transform transition; avoid delaying readable content. The crescent/orbit can drift imperceptibly or remain still. If parallax is used at all, limit it to a subtle desktop-only decorative layer and disable it on touch/coarse-pointer devices and under reduced motion. The work CTA scrolls naturally; no scroll hijacking.

**Mobile and intermediate adaptation**  
At tablet widths, retain text-first hierarchy with portrait/collage beneath or beside the text depending on available space; avoid narrow text columns. On phones, stack: name, compact H1, supporting line, CTA, then portrait. Place one or two project details as a static crop beneath or overlapping the portrait edge; simplify/remove orbital lines and smaller stars. Keep the CTA visible without requiring a long initial scroll. Use responsive image crops and reserve intrinsic space to prevent layout shift.

## 3. Selected Work

**Purpose**  
This is the homepage's main proof and primary discovery section. It should demonstrate the breadth of the professional positioning through actual projects and provide an obvious route into `/work`.

**Proposed copy**
- Section label: **SELECTED WORK**.
- Heading: **Selected work, shaped with intent.**
- Intro: **A closer look at the thinking, design and technology behind selected projects.**
- Section link: **View all work** → `/work`.
- Each case card: verified project title; capability/category; concise factual descriptor; Shade's confirmed role. A case-specific link may say **View case study**.

Do not supply project names, clients, outcomes, numbers or roles until verified. If a case study is not ready, omit it rather than show a fabricated card.

**Desktop layout and hierarchy**  
Lead with one large case-study card spanning the grid, followed by up to two supporting cards in a balanced two-column row. The lead image gets the largest area; title, category and short descriptor remain visible without hover. Supporting cards may vary aspect ratio slightly, but share baseline, typography and metadata. Use a consistent hierarchy: image → category/role → title → factual one-sentence context → link. Place “View all work” near the heading and/or after the grid, not as competing buttons on every card.

**Image/asset requirements**  
For each chosen project: approved cover image or art-directed crop, optional additional case-study material, verified title, discipline, role, concise context and permission to publish. Prepare responsive image variants and meaningful alternative text. Avoid embedding essential text inside raster artwork. No verified project assets were found in the workspace at planning time.

**Motion and interaction**  
Cards are links with generous hit areas. A small image scale or crop shift on pointer hover is optional; content must not appear only on hover. Use a single modest reveal as cards enter view, once only; no staggered cascade that delays reading. Respect reduced motion and provide clear focus indication.

**Mobile and intermediate adaptation**  
At tablet widths, switch to a two-column grid where the lead card can span both columns. At phone widths, use a single column: the lead case first, then remaining selected work cards in editorial order. Reduce image ratios to keep each card legible without making the page excessively long. Keep title, category and context permanently visible; no horizontal carousel or swipe-only content.

## 4. The Venture introduction

**Purpose**  
Introduce Shade's professional/entrepreneurial world after the portfolio and establish where Shade Studios, client services, The Caretaker and future ventures belong.

**Proposed copy**
- Label: **THE VENTURE**.
- Heading: **Ideas made useful.**
- Body: **A home for client work, products and ventures shaped through creative strategy, product design and technology.**
- Link: **Explore The Venture** → `/venture`.
- Optional small index labels: **Shade Studios · The Caretaker · Other ventures**. Present only as names/categories; add descriptions or status when confirmed.

**Desktop layout and visual hierarchy**  
A composed, grid-led panel that contrasts with the more expressive Artist world. Use a split layout: editorial copy and clear link on one side; one considered venture/product artifact or an abstract orbital diagram on the other. Bone White can carry more area here, with Cosmic Black text and Champagne Yellow as a restrained orbit/marker, while remaining in the global palette. Keep the section visually distinct from the case-study cards and clearly subordinate to Selected Work.

**Image/asset requirements**  
Approved Shade Studios identity and/or real product imagery only when available and cleared. The Caretaker is named in project direction, but no description, product state or screen should be invented. If no verified venture image exists, use a quiet geometric orbital diagram, typographic composition or neutral texture—not a fake dashboard/mock product.

**Motion and interaction**  
Use a gentle change in surface tone or a crescent crossing the section boundary as the transition from evidence-led work to the Venture world. The panel link may receive a simple underline/arrow response. No pinning, scroll-tied horizontal movement or auto-playing media.

**Mobile and intermediate adaptation**  
Stack copy and link before the visual. Keep the CTA adjacent to the description. Use a simple static crescent/orbit; avoid layered parallax and large decorative backgrounds that reduce text contrast or consume bandwidth.

## 5. The Artist introduction

**Purpose**  
Reveal the personal creative world—music, visual art and experiments—without distracting from the professional work that has already led the homepage.

**Proposed copy**
- Label: **THE ARTIST**.
- Heading: **A space for sound, image and curiosity.**
- Body: **Music, visual collections and personal experiments—work made to explore ideas beyond a brief.**
- Link: **Enter The Artist** → `/artist`.
- Optional supporting caption: **Selected works and notes from the studio.**

These lines describe the intended content, not an assertion that a particular release or collection already exists.

**Desktop layout and visual hierarchy**  
A more image-led, editorial composition than The Venture: a carefully curated artwork tile or album-art-like image anchors the section, with one or two secondary crops arranged like a printed/contact-sheet composition. Place the title and CTA on open space or a clear adjoining text column. A subtle eclipse/crescent and restrained nebula-toned gradient can establish atmosphere without introducing a competing palette. Maintain a clear boundary from the Venture panel while retaining shared type and grid.

**Image/asset requirements**  
Approved music cover art, digital artwork or personal experiments with title/caption and publication rights. Instagram integration should be curated and optional: prefer selected thumbnails with descriptive links rather than a live third-party feed that can impair performance, privacy or layout stability. Do not show blank/social-feed placeholders if no material is available.

**Motion and interaction**  
Artwork remains static by default; optional hover treatment is a subtle crop/opacity change with the title and link already visible. A slow atmospheric gradient shift is optional only if lightweight and imperceptible. No autoplay audio/video, auto-updating social feed, or motion triggered by scrolling that obscures content. Respect reduced motion.

**Mobile and intermediate adaptation**  
Use one lead artwork with a small number of supporting works below or in a simple two-column image grid where width permits. On phones, stack heading, body, lead artwork and CTA; keep artwork proportions stable and captions readable. Do not use a horizontal carousel as the only route through content. Omit decorative orbital lines on small screens if they compete with the art.

## 6. About section

**Purpose**  
Give visitors a concise human bridge between the portfolio and the two worlds, and route people seeking the fuller story to `/about`.

**Proposed copy**
- Label: **ABOUT SHADE**.
- Heading: **One practice, many ways to make.**
- Body: **I’m Dharsan—Shade. My work moves between strategy, design, technology and personal creative practice.**
- Link: **More about me** → `/about`.

Use this as a draft; do not add biography, geography, credentials, client history or personal claims until confirmed.

**Desktop layout and visual hierarchy**  
A quiet, short band with a small portrait detail or a typographic pull-quote aligned against the copy. Keep it narrower than the full-bleed world introductions. The section should feel like a pause and a person speaking, not another services pitch. One clear link leads to the full About route.

**Image/asset requirements**  
An alternate approved portrait/detail or no image. If reusing the hero portrait, choose a different crop; avoid redundant duplicate image treatment. All portrait usage requires approval and appropriate alt text.

**Motion and interaction**  
No unique animation needed. Let spacing and a subtle rule/surface transition provide the pause. Link has normal hover/focus behavior.

**Mobile and intermediate adaptation**  
Keep copy at a comfortable measure and place the image above or beside it only when the crop remains meaningful. On phones, stack and preserve readable line lengths; avoid a tiny inset portrait that reduces text width.

## 7. Contact and footer

### Contact

**Purpose**  
Offer a direct, low-friction next step for professional enquiries and collaborations.

**Proposed copy**
- Heading: **Have a thoughtful project in mind?**
- Body: **For strategy, design, technology or a collaboration, get in touch.**
- Primary link: **Start a conversation** → `/contact`.

Confirm the final voice and actual contact destination before launch. Do not invent an email address, response time, booking availability or contact form promise.

**Desktop layout and visual hierarchy**  
A spacious, high-contrast closing panel with a concise heading, one short line and one prominent text/button link. A large cropped crescent/eclipse may frame the panel edge, never sit behind text at low contrast. Do not add another lead form to the homepage; the Contact route owns the detailed enquiry path.

**Image/asset requirements**  
No image required. A lightweight vector/CSS crescent or eclipse can be decorative and hidden from assistive technology.

**Motion and interaction**  
A simple color/underline response and visible focus state. No pulsing button or animated urgency cue. Respect reduced motion.

**Mobile adaptation**  
Stack copy and CTA, use a full-width comfortable tap target, and simplify the decorative crescent. Keep the actual action understandable without hover.

### Footer

**Purpose**  
Close the page and provide dependable secondary navigation and social links.

**Content**
- Shade wordmark/crescent and a concise positioning line: **Creative Strategy × Product Design × Technology.**
- Route links: Work, About, The Artist, The Venture, Contact.
- Social links only for confirmed, public accounts; label each accessibly and open in the same tab unless there is a deliberate reason otherwise.
- Copyright/name line with the correct legal/public display identity to be confirmed.

**Desktop layout and visual hierarchy**  
A compact, low-noise footer separated by a fine rule. Wordmark and positioning on one side; route/social links in aligned groups; copyright line last. Keep footer quieter than the contact close.

**Image/asset requirements**  
Wordmark/crescent vector or typographic lockup. No additional imagery required.

**Motion and interaction**  
Standard links with hover and keyboard-focus states. No animated orbit in the footer; ensure all destinations work and are named.

**Mobile adaptation**  
Stack brand, links and copyright into a clear vertical rhythm. Use adequately spaced link rows and avoid tiny, crowded social icons.

## 8. Scroll choreography and celestial transitions

**Purpose**  
Make the long page feel like one intentional journey while giving the Venture and Artist entries their own atmospheres. Motion supports orientation and texture; content remains usable without it.

**Choreography**
1. **Hero → Work:** the hero crescent/orbit resolves into a fine rule or small index marker at the portfolio threshold. The visual language becomes more structured and grounded; no dramatic wipe between the most important content.
2. **Within Work:** a consistent grid, image ratios and restrained reveal establish a reliable case-study rhythm. Keep titles and context present at all times.
3. **Work → Venture:** shift toward a calmer, more structured Venture surface. A partial crescent or arc may bridge the boundary, suggesting continuity without pinning either section.
4. **Venture → Artist:** allow the background atmosphere and image composition to become more expressive and image-led. Use a slow tonal gradient or eclipse-like overlap, not a flash, particle burst or abrupt palette change.
5. **Artist → About → Contact:** gradually reduce visual density and return to the shared editorial base. The contact close is calm and clear; the footer settles into a stable, practical layout.

**Motion rules**
- Use natural browser scrolling; no scroll hijacking, forced snap, full-screen pinned sequences or horizontal scroll sections.
- Prefer CSS transitions and brief opacity/transform reveals. Use Motion for React only where it earns its cost; no need for GSAP on this page unless a later reviewed design requires a specific complex sequence.
- Do not block initial text rendering on animation. Avoid layout shifts; reserve image dimensions and keep decorative layers out of document flow.
- Respect `prefers-reduced-motion`: remove parallax, looping/ambient movement, scroll-triggered transforms and nonessential reveals; preserve all content and navigation with immediate, static presentation.
- On touch devices, do not rely on hover, continuous motion or fine-pointer interactions. Reduce decorative layers and image weight for mobile data/performance.
- Keep focus visible and ensure anchor scrolling accounts for any sticky header. Motion must never obscure, reorder or delay semantic content.

## Responsive behavior summary

- **Desktop:** asymmetric editorial grid; wide, generous composition; two/three-column work hierarchy; atmospheric motifs used with restraint.
- **Tablet:** simplify the hero collage, shift multi-column work toward two columns, and keep each world introduction's copy/visual relationship clear. Preserve generous tap targets and prevent compressed navigation.
- **Mobile:** single-column reading order; professional identity and selected work remain first; simplified static decoration; visible copy/CTAs; no hover-dependent content, carousel-only work, autoplay or parallax. Optimize/crop images and reserve their dimensions.
- At every width, constrain text measure, preserve contrast and reading order, and test both portrait and landscape orientations as well as zoom/reflow.

## Content and asset readiness checklist

- [ ] Confirm public name/typography, first-person voice and final hero copy.
- [ ] Select and approve a portrait with responsive crops and usage rights.
- [ ] Inventory real projects; verify each title, role, category, description, evidence and publication permission before featuring it.
- [ ] Select approved Shade Studios, The Caretaker and other venture imagery; do not imply unconfirmed status or functionality.
- [ ] Select approved music/art/experiment material and captions; decide whether curated Instagram links are appropriate.
- [ ] Confirm About biography, preferred public contact destination and public social profiles.
- [ ] Confirm font choices/licensing, wordmark treatment and exact responsive grid/type scales.
- [ ] Review a static low-fidelity desktop/mobile wireframe before application implementation.
