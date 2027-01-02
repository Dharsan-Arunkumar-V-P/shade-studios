# Asset Mapping Report

## Handover status — 2027-01-01

- The broken public logo reference in `src/components/shared/brand-logo.tsx` has been corrected to `/brand/ss_logo_transparent.png`.
- The 2172 × 724 transparent lockup is now used by the shared public header, footer and cinematic loader component.
- This correction does not change, replace or delete any other brand asset.
- The crop-risk, portrait, resume and external desktop asset findings below remain unchanged and are deferred to the visual improvement phase.

## Scope and method

This report cross-references:

- `ASSET_INVENTORY_DESKTOP.csv`
- every file under `public/`
- every image, audio, PDF, and SVG reference in `src/`
- the page and component usage rules in the source

No assets were moved, renamed, copied, deleted, or replaced. No application code was modified.

## 1. Existing website assets and current usage

### Brand assets

| Asset | Actual size | Current or intended usage | Source reference |
|---|---:|---|---|
| `public/assets/brand/logo.png` | 2172 x 724 | Full lockup candidate for public header, footer, loader, and social/brand surfaces | No working source reference; retained as a PNG original |
| `public/assets/brand/logo-mark.webp` | 274 x 308 | Compact crest/mark variant; currently unused by source | No source reference |
| `public/assets/brand/logo-square.png` | 1254 x 1254 | Square black-background Shade Studios logo retained for full-bleed black applications | No public source reference found |
| `public/assets/brand/logo.png` | 2172 x 724 | Transparent full lockup; intended as the shared display logo for the sidebar, header, footer, loader, and admin surfaces | No public source reference found; project documentation says this is the intended display variant |

The source component `src/components/shared/brand-logo.tsx` references `/brand/shade-studios-logo.webp`, but that file does not exist. The closest current alternative is `public/assets/brand/logo.png`; `ss_logo_transparent.png` is the documented transparent display variant. This is a broken/outdated image reference.

### Application icon

| Asset | Usage |
|---|---|
| `src/app/icon.svg` | Next.js app icon and payload icon configuration. `app/(frontend)/layout.tsx` uses `/icon.svg`; Next.js resolves `src/app/icon.svg` as an app icon rather than through `public/`. This is valid and should not be treated as a missing public file. |

### Portfolio assets

| Asset | Dimensions | Current usage |
|---|---:|---|
| `public/assets/projects/senate/early-bird.webp` | 1080 x 1920 | SENATE 2026 cover and gallery image |
| `public/assets/projects/senate/logo.webp` | 647 x 919 | SENATE 2026 identity/gallery image |
| `public/assets/projects/senate/committee.webp` | 1600 x 2264 | SENATE 2026 committee poster/gallery image |
| `public/assets/projects/xpressions/sweet-heals.webp` | 1080 x 1350 | Xpressions Café cover and gallery image |
| `public/assets/projects/xpressions/march-set.webp` | 1080 x 1350 | Xpressions Café gallery image |
| `public/assets/projects/horizon/poster.webp` | 1080 x 1920 | Horizon cover and gallery image |
| `public/assets/projects/horizon/logo.webp` | 1600 x 533 | Horizon identity/gallery image |
| `public/assets/projects/rotaract/relationship-status.webp` | 1080 x 1350 | District 3233 campaigns cover and gallery image |
| `public/assets/projects/mitbots/services.webp` | 1080 x 1350 | Mitbots cover and gallery image |
| `public/assets/projects/fifth-angle/logo.webp` | 1600 x 534 | Fifth Angle Realtors cover and gallery image |
| `public/assets/projects/shade-studios/crescent.webp` | 1254 x 1254 | Shade Studios identity cover and gallery image |
| `public/assets/projects/shade-studios/wordmark.webp` | 500 x 500 | Shade Studios wordmark/gallery image |
| `public/assets/projects/helix/interface.webp` | 1600 x 741 | Helix cover and primary high-fidelity interface image |
| `public/assets/projects/helix/logo.webp` | 1254 x 1254 | Helix identity/gallery image |
| `public/assets/projects/helix/foundation.webp` | 922 x 580 | Earlier Helix interface/gallery image |
| `public/assets/projects/whatsapp/roles.webp` | 207 x 468 | WhatsApp Professionals cover and gallery image |
| `public/assets/projects/whatsapp/home.webp` | 207 x 462 | WhatsApp Professionals gallery image |
| `public/assets/projects/memory-well/mark.webp` | 1024 x 1024 | The Memory Well cover and gallery image |

### Music assets

| Asset | Dimensions | Current usage |
|---|---:|---|
| `public/assets/music/audio/tides-of-raavahr.mp3` | Audio | TIDES OF RAAVAHR in `src/data/music.ts`; Released; featured |
| `public/assets/music/audio/butterfly-sides-of-me.mp3` | Audio | BUTTERFLY — SIDES OF ME in `src/data/music.ts`; Unreleased Demo |
| `public/assets/music/audio/warmup-for-revenge.mp3` | Audio | Warmup For Revenge [Ft.Aryanprod] AlefEP x Intruder Fusion; Released |
| `public/assets/music/covers/tides-of-raavahr.png` | 1335 x 692 | Cover artwork for TIDES OF RAAVAHR |
| `public/assets/music/covers/butterfly-sides-of-me-profile.png` | 1254 x 1254 | Cover artwork for BUTTERFLY — SIDES OF ME |
| `public/assets/music/covers/warmup-for-revenge.png` | 476 x 462 | Cover artwork for Warmup For Revenge |

### Document assets

| Asset | Current usage |
|---|---|
| `public/assets/documents/dharsan-shade-resume.pdf` | Canonical résumé target in `src/data/site.ts`; download becomes active only while this file is present |
| `public/assets/documents/README.md` | Repository guidance only; not a website asset |
| `public/assets/music/audio/README.md` | Repository guidance only; not a website asset |

The existing résumé PDF is present, but its match to the external approved résumé source has not been verified. The About page may obtain an approved résumé through CMS `Documents`; the local canonical PDF remains the fallback.

## 2. External desktop assets that could improve the website

The desktop inventory contains 21 asset rows. The highest-value additions are:

| Desktop source | Size / dimensions | Likely destination | Why appropriate |
|---|---:|---|---|
| `C:\Users\shade\Desktop\43f83d75e99a94b5bd320b3335e1ed00.jpg` | 119.9 KB / 1177 x 1582 | `public/portrait/dharsan-shade.webp` | Portrait-oriented 1177 x 1582 material is structurally suitable for a homepage/About portrait. It should not be used until identity and approval are verified, especially because its filename provides no semantic context. |
| `C:\Users\shade\Desktop\[INSTA] EAST COAST WAVES - NOVEMBER EDITION (4).png` | 72.6 KB / 233 x 270 | Future East Coast Waves project/case-study asset, or an editorial-detail crop | The name maps directly to a missing East Coast Waves candidate. It may improve the Artist or Venture editorial context, but 233 x 270 is too small for a full-width card and is not suitable as a primary high-resolution image. |
| `C:\Users\shade\Desktop\Butterfly - Sides of Me.png` | 1800.3 KB / 1254 x 1254 | Existing source for `public/assets/music/covers/butterfly-sides-of-me-profile.png` | This is a direct square music-art source and matches the currently curated profile artwork. It is appropriate for an Artist page release cover or future CMS upload. |
| `C:\Users\shade\Desktop\Agami.mp4` | 490.9 KB | Artist video/thumbnail candidate in CMS `Videos` or `public/video/` | It provides original moving-image material for the Artist page, but the MP4 and a poster frame must be reviewed before publication. |
| `C:\Users\shade\Desktop\Murro.mp4` | 1869 KB | Artist video/thumbnail candidate in CMS `Videos` or `public/video/` | It adds a verified personal or portfolio moving-image candidate rather than relying only on YouTube embeds. It should be mapped only after content approval. |
| `C:\Users\shade\Desktop\Sunglasses Pet Squad Emblem.png` | 1746.5 KB / 1254 x 1254 | `public/assets/projects/sunglasses-pet-squad/emblem.webp` | Square artwork can become a distinct digital-art or illustration project. It improves the Artist gallery without inventing a project name beyond the supplied file title. |
| `C:\Users\shade\Desktop\PORTFOLIO-DAK.pdf` | 6383.4 KB | Optional evidence reference or protected document source | The portfolio PDF is useful as a résumé/portfolio source for proofreading, but should not be exposed as a competing website download unless approved. |
| `C:\Users\shade\Desktop\DAK_RESUME_CORE.pdf` | 79.6 KB | Candidate source for `public/assets/documents/dharsan-shade-resume.pdf` | It is clearly resume-oriented and could improve or replace the local résumé after comparing content and approval. |
| `C:\Users\shade\Desktop\DAK_RESUME_DESIGN.pdf` | 86.1 KB | Candidate design-oriented resume for a separate document variant | Appropriate if the website later supports role-specific résumés, such as design versus core roles. It should not be published as the default without an explicit label. |
| `C:\Users\shade\Desktop\Dharsan - Resume.pdf` | 84.5 KB | Candidate source for canonical résumé | Same purpose as the core resume, but a content comparison is required before selecting the canonical version. |
| `C:\Users\shade\Desktop\resume.pdf` | 67.3 KB | Candidate source for canonical résumé | It is smaller and unnamed; use only after confirming it is complete and approved. |
| `C:\Users\shade\Desktop\EVES_CARE_Brand_Identity_v4.pdf` | 4955.2 KB | Future `Eve's Care` brand identity project assets | The PDF title identifies a project likely missing from the public work index. It can improve the Venture portfolio after extracting approved vector/logo and sample application exports. |
| `C:\Users\shade\Desktop\THIRAI - Agenda.pdf` | 30.2 KB | Future THIRAI project evidence | The agenda provides supporting evidence for the THIRAI candidate already listed in `src/data/projects.ts`; it does not by itself provide a public visual. |
| `C:\Users\shade\Desktop\Thirai - Board Officials Learning Seminar _ RAC ECC.pdf` | 186.1 KB | Future THIRAI or Rotaract project evidence | This supports club leadership/learning context but should be checked for names and information rights before publishing. |
| `C:\Users\shade\Desktop\Internship Certificate_Dharsan (1).pdf` | 144.5 KB | Credentials or proof of internship | Appropriate for an About credentials section if credential assets are later added; it should not be displayed by default as a broad homepage asset. |
| `C:\Users\shade\Desktop\Dharsan_Internship (1).pdf` | 495.9 KB | Evidence for internship/work experience | It may verify internship content but should be used only after extracting approved and privacy-safe details. |
| `C:\Users\shade\Desktop\the distractional dismember.kra` | 2594.2 KB | Source for a future digital-art or The Memory Well artwork | This is an editable Krita source, useful for creating a web export. It should not be referenced directly by a browser because `.kra` is a source format. |

The remaining desktop items are lower priority or context-only:

- `como-desenhar-um-nariz-arte-obscura-pape.jpg` (736 x 414) — reference/tutorial image, not a verified original artwork; do not present it as Dharsan's portfolio or use it without rights clearance.
- `Day1_Gigup_Playbook (1) (1).pdf`, `Day2_Gigup_Playbook (1).pdf`, `Day3_Gigup_Playbook (1).pdf` — evidence/support documents for a GigUp context, not strong public visual candidates.

## 3. Exact source and destination paths

### Approved/copy-ready existing desktop mappings

| Source | Recommended destination |
|---|---|
| `C:\Users\shade\Desktop\Butterfly - Sides of Me.png` | `C:\Users\shade\Desktop\Shade Studios Core\public\music\artwork\butterfly-sides-of-me-profile.png` |
| `C:\Users\shade\Desktop\43f83d75e99a94b5bd320b3335e1ed00.jpg` | `C:\Users\shade\Desktop\Shade Studios Core\public\portrait\dharsan-shade.webp` after verification |
| `C:\Users\shade\Desktop\[INSTA] EAST COAST WAVES - NOVEMBER EDITION (4).png` | `C:\Users\shade\Desktop\Shade Studios Core\public\portfolio\east-coast-waves\edition-november.webp` after redlining/upscaling approval |
| `C:\Users\shade\Desktop\Sunglasses Pet Squad Emblem.png` | `C:\Users\shade\Desktop\Shade Studios Core\public\portfolio\sunglasses-pet-squad\emblem.webp` |
| `C:\Users\shade\Desktop\Agami.mp4` | `C:\Users\shade\Desktop\Shade Studios Core\public\video\agami.mp4` only after media review |
| `C:\Users\shade\Desktop\Murro.mp4` | `C:\Users\shade\Desktop\Shade Studios Core\public\video\murro.mp4` only after media review |
| `C:\Users\shade\Desktop\DAK_RESUME_CORE.pdf` | `C:\Users\shade\Desktop\Shade Studios Core\public\documents\dharsan-shade-resume.pdf` only after content comparison |
| `C:\Users\shade\Desktop\Dharsan - Resume.pdf` | `C:\Users\shade\Desktop\Shade Studios Core\public\documents\dharsan-shade-resume.pdf` only after content comparison |
| `C:\Users\shade\Desktop\resume.pdf` | `C:\Users\shade\Desktop\Shade Studios Core\public\documents\dharsan-shade-resume.pdf` only after content comparison |
| `C:\Users\shade\Desktop\EVES_CARE_Brand_Identity_v4.pdf` | Source/evidence only; export approved PNG/WebP assets into `public/assets/projects/eves-care/` |
| `C:\Users\shade\Desktop\PORTFOLIO-DAK.pdf` | Source/evidence only; not a direct public asset without a curated export |
| `C:\Users\shade\Desktop\the distractional dismember.kra` | Source/evidence only; export an approved web JPG/WebP into `public/assets/projects/the-distractional-dismember/` |

## 4. Broken or outdated image references

### Resolved reference

- **Previously broken:** `src/components/shared/brand-logo.tsx` used `/brand/shade-studios-logo.webp`.
- **Corrected reference:** `/brand/ss_logo_transparent.png`.
- **Resolved file:** `public/assets/brand/logo.png` — 2172 x 724 transparent full lockup.
- **Alternative full lockup:** `public/assets/brand/logo.png` — 2172 x 724 PNG.
- **Compact mark:** `public/assets/brand/logo-mark.webp` — 274 x 308, not a replacement for a full lockup.

The transparent variant is the public/header/footer lockup because it avoids a rectangular background and preserves the documented 2172 x 724 aspect ratio.

### Valid but non-public app icon

- `payload.config.ts` and the frontend layout refer to `/icon.svg`.
- `src/app/icon.svg` supplies this route through Next.js app metadata conventions.
- Not broken: no file is missing from `public/`.

### Missing CMS/image placeholders

- The About portrait is conditional on a published public Payload `Media` relationship. No portrait is currently configured in this local asset inventory. The page intentionally shows `Portrait to be added`.
- The homepage hero currently has no portrait asset and presents a celestial placeholder; no desktop portrait has been verified into the CMS yet.
- The Artist artwork collection uses CMS uploads and intentionally shows `Artwork to be added` when no published artwork exists.
- The homepage Artist introduction shows the eclipse/label treatment until CMS artwork is present.
- The homepage Selected Work and Artist/Work sections can fall back to placeholders or no data when CMS content is not published.
- Project candidate entries for THIRAI, East Coast Waves, SEARIC MDIO, Lulu Mall, HealthSync, and Funtinity have no verified public assets.

## 5. Logo variants and intended usage

| Variant | Dimensions | Intended usage | Not recommended for |
|---|---:|---|---|
| `public/assets/brand/logo.png` | 2172 x 724 | Public header/footer, cinematic loader, navigation shell, admin lockups | Square social/avatar crops |
| `public/assets/brand/logo.png` | 2172 x 724 | Lossless full lockup fallback or local brand export | Compact navigation icon |
| `public/assets/brand/logo-mark.webp` | 274 x 308 | Compact mark, loading mark, favicon-adjacent or avatar candidate | Text-bearing wordmark applications |
| `public/assets/brand/logo-square.png` | 1254 x 1254 | Full-bleed black-background brand presentation | Transparent header surfaces |
| `public/assets/projects/shade-studios/crescent.webp` | 1254 x 1254 | Square Shade Studios identity lockup and project cover | A wide site header without a separate crop |
| `public/assets/projects/shade-studios/wordmark.webp` | 500 x 500 | Square stencil wordmark avatar or compact project identity | Wide lockup/header use |
| `public/assets/projects/fifth-angle/logo.webp` | 1600 x 534 | 3:1 client identity banner or project detail | A square card cover that may crop the wordmark |
| `public/assets/projects/horizon/logo.webp` | 1600 x 533 | 3:1 summit wordmark banner or detail | Square cover crops |
| `public/assets/projects/senate/logo.webp` | 647 x 919 | Portrait identity poster or gallery detail | Wide cover art if the crest must remain complete |
| `public/assets/projects/helix/logo.webp` | 1254 x 1254 | Product mark, avatar, or square identity tile | Small print where the monogram detail may disappear |

## 6. Portfolio artwork candidates mapped to projects

| Existing public asset or external candidate | Mapped project |
|---|---|
| `public/assets/projects/senate/*` | SENATE 2026 |
| `public/assets/projects/xpressions/*` | Xpressions Café |
| `public/assets/projects/horizon/*` | Horizon |
| `public/assets/projects/rotaract/relationship-status.webp` | District 3233 campaigns |
| `public/assets/projects/mitbots/services.webp` | Mitbots |
| `public/assets/projects/fifth-angle/logo.webp` | Fifth Angle Realtors |
| `public/assets/projects/shade-studios/*` | Shade Studios identity |
| `public/assets/projects/helix/*` | Helix |
| `public/assets/projects/whatsapp/*` | WhatsApp Professionals |
| `public/assets/projects/memory-well/mark.webp` | The Memory Well |
| `C:\Users\shade\Desktop\[INSTA] EAST COAST WAVES - NOVEMBER EDITION (4).png` | East Coast Waves — missing project candidate |
| `C:\Users\shade\Desktop\EVES_CARE_Brand_Identity_v4.pdf` | Eve's Care — missing project candidate; export selected assets |
| `C:\Users\shade\Desktop\THIRAI - Agenda.pdf` and `C:\Users\shade\Desktop\Thirai - Board Officials Learning Seminar _ RAC ECC.pdf` | THIRAI — missing project/artwork candidate |
| `C:\Users\shade\Desktop\Sunglasses Pet Squad Emblem.png` | Sunglasses Pet Squad — new Digital Art candidate |
| `C:\Users\shade\Desktop\the distractional dismember.kra` | The Distractional Dismember — new Digital Art candidate after approved export |
| `C:\Users\shade\Desktop\Agami.mp4` and `C:\Users\shade\Desktop\Murro.mp4` | Artist moving-image candidates; no project names should be invented |

Missing project visuals already identified by source data: `SEARIC MDIO`, `Lulu Mall partnership presentation`, `HealthSync`, and `Funtinity`. Do not add these projects visually until verified artwork and release status are available.

## 7. Music artwork and audio mapping

| Track | Audio | Artwork | Status |
|---|---|---|---|
| TIDES OF RAAVAHR | `public/assets/music/audio/tides-of-raavahr.mp3` | `public/assets/music/covers/tides-of-raavahr.png` | Released / featured |
| BUTTERFLY — SIDES OF ME | `public/assets/music/audio/butterfly-sides-of-me.mp3` | `public/assets/music/covers/butterfly-sides-of-me-profile.png` | Unreleased Demo |
| Warmup For Revenge [Ft.Aryanprod] AlefEP x Intruder Fusion | `public/assets/music/audio/warmup-for-revenge.mp3` | `public/assets/music/covers/warmup-for-revenge.png` | Released |

The persistent player reads these exact values from `src/data/music.ts`. The Butterfly desktop source is `C:\Users\shade\Desktop\Butterfly - Sides of Me.png`; it matches the current 1254 x 1254 public artwork. No additional desktop music files were supplied in the inventory.

The `476 x 462` Warmup artwork is visually close to square and is suitable for a 88 x 88 release card. The `1335 x 692` Tides artwork is the highest crop-risk item because it is wide and the release card forces a 1:1 cover.

## 8. Resume and document mapping

| Document | Current destination | Verification status |
|---|---|---|
| `public/assets/documents/dharsan-shade-resume.pdf` | Canonical local résumé | Present, but source match is not verified |
| `C:\Users\shade\Desktop\DAK_RESUME_CORE.pdf` | Possible approved canonical source | Compare content and layout before replacement |
| `C:\Users\shade\Desktop\DAK_RESUME_DESIGN.pdf` | Possible design-role variant | Appropriate only if a separate variant is intentionally offered |
| `C:\Users\shade\Desktop\Dharsan - Resume.pdf` | Possible canonical source | Compare content and layout |
| `C:\Users\shade\Desktop\resume.pdf` | Possible canonical source | Requires completeness and approval verification |
| `C:\Users\shade\Desktop\PORTFOLIO-DAK.pdf` | Evidence/export source | Not a default download without curation |
| `C:\Users\shade\Desktop\Internship Certificate_Dharsan (1).pdf` | Future credentials display | Sensitive credential information should be redacted if needed |
| `C:\Users\shade\Desktop\Dharsan_Internship (1).pdf` | Future professional evidence | Use only for approved context |

The About résumé CTA is correct in structure: a CMS document wins, otherwise the canonical local PDF activates, otherwise the button remains disabled. No second competing résumé URL should be introduced.

## 9. Cropping, stretching, and positioning risks

| Asset | Risk | Why |
|---|---|---|
| `public/assets/projects/senate/early-bird.webp` 1080 x 1920 | High crop risk on project cards | A 9:16 poster is placed in a 1.35:1 or 2.1:1 card by `object-fit: cover`; it may lose most of the event copy and acknowledgement footer. |
| `public/assets/projects/senate/committee.webp` 1600 x 2264 | High crop risk | A tall committee poster is forced into wide media containers, so card crops can hide committee names and hierarchy. |
| `public/assets/projects/senate/logo.webp` 647 x 919 | Moderate crop risk | Portrait logo is not a wide card cover; it is better used as a contained gallery/detail image. |
| `public/assets/projects/horizon/poster.webp` 1080 x 1920 | High crop risk | The summit date and club/presented-by lines can be lost in a wide cover crop. |
| `public/assets/projects/horizon/logo.webp` 1600 x 533 | High crop risk | 3:1 wordmark cannot work in a square or tall crop if `object-fit: cover` is applied. |
| `public/assets/projects/fifth-angle/logo.webp` 1600 x 534 | High crop risk | 3:1 identity must be contained or given a padded wide media region; square cover treatment can clip the brand name. |
| `public/assets/projects/helix/interface.webp` 1600 x 741 | Low risk | At roughly 2.16:1, it is a strong match for wide featured cards and 1.35:1 cards need moderate top/bottom cropping. |
| `public/assets/projects/helix/foundation.webp` 922 x 580 | Low/moderate risk | At 1.59:1, it is close to 1.35:1 project cards and only needs moderate cropping. |
| `public/assets/projects/whatsapp/roles.webp` 207 x 468 | Severe enlargement/crop risk | It is extremely narrow and low-resolution for a desktop card. At 207 px wide, it will look soft when enlarged and its height can dominate a 1.35:1 cover. |
| `public/assets/projects/whatsapp/home.webp` 207 x 462 | Severe enlargement/crop risk | Same issue as the roles frame: high crop and pixelation risk if enlarged. |
| `public/assets/projects/xpressions/*` 1080 x 1350 | Moderate crop risk | 4:5 cards in 1.35:1 or 2.1:1 cards will crop the café address or offer footer unless the card crops are adjusted or the asset is padded. |
| `public/assets/projects/mitbots/services.webp` 1080 x 1350 | Moderate crop risk | The contact/footer and headline may be cropped in a wide card. |
| `public/assets/projects/rotaract/relationship-status.webp` 1080 x 1350 | Moderate crop risk | 4:5 artwork can lose lower/side copy in wide cards. |
| `public/assets/projects/memory-well/mark.webp` 1024 x 1024 | Low risk | Square art matches square identity and can be contained in wide cards with deliberate padded presentation. |
| `public/assets/projects/shade-studios/crescent.webp` 1254 x 1254 | Low risk | Square lockup is robust for square and contained cards. |
| `public/assets/projects/shade-studios/wordmark.webp` 500 x 500 | Low risk | Square but fairly low resolution for a hero; suitable for gallery/detail and compact identity use. |
| `public/assets/music/covers/tides-of-raavahr.png` 1335 x 692 | High crop risk | Wide artwork will be heavily cropped inside a 88 x 88 or 1:1 release card. It needs a centered square crop or a square replacement. |
| `public/assets/music/covers/butterfly-sides-of-me-profile.png` 1254 x 1254 | Low risk | Square profile artwork matches the player and release dimensions. |
| `public/assets/music/covers/warmup-for-revenge.png` 476 x 462 | Low/moderate risk | Nearly square and suitable for 88 x 88; at larger sizes, 476 px may look softer. |
| `public/assets/brand/logo.png` 2172 x 724 | Low risk if ratio preserved | 3:1 wide lockup should use an intrinsic 2172 x 724 or 1785 x 308 display ratio, not a square crop. |
| `public/assets/brand/logo.png` 2172 x 724 | Low risk if ratio preserved | Same as the transparent lockup. |
| `C:\Users\shade\Desktop\[INSTA] EAST COAST WAVES - NOVEMBER EDITION (4).png` 233 x 270 | Severe enlargement risk | Its current dimensions are suitable only for a small thumbnail or source crop; do not stretch it into a project hero. |

The current CSS uses `object-fit: cover` for project cards, Artist art, release covers, and CMS portraits. No stretching with `object-fit: fill` was found. The main risk is destructive cropping and low-resolution enlargement, not accidental stretching.

## 10. Missing assets and placeholders

### Confirmed missing

- `/brand/shade-studios-logo.webp` — removed from the active public reference and no longer required.
- Approved, verified portrait under `public/portrait/dharsan-shade.png` or `.webp`.
- Verified high-resolution East Coast Waves artwork.
- Eve's Care exported project images.
- Verified THIRAI public artwork.
- Sunglasses Pet Squad public export.
- The Distractional Dismember web export.
- Agami and Murro web posters/thumbnail frames.
- Additional individual The Memory Well gallery exports.
- Handoff assets for SEARIC MDIO, Lulu Mall, HealthSync, Funtinity and other project candidates.

### Intentional fallbacks/placeholders

- Homepage/Selected Work pending placeholder.
- Homepage cosmic hero visual is deliberately graphical and currently lacks portrait content.
- About monogram/`Portrait to be added`.
- Artist `A collection is taking shape`.
- Artist philosophy `Personal essays and influences pending editorial content`.
- Home Artist eclipse state without CMS artwork.
- Disabled résumé CTA while no valid document exists.
- `future-ventures` no speculative project listings.
- `work` and project states preserve pending-editorial items without inventing visual deliverables.

## Prioritised visual improvement plan

### 1. Homepage

**P0 — retain the corrected brand reference and add one approved portrait**

1. Keep the shared public logo on `/brand/ss_logo_transparent.png` and create a WebP conversion only as an optimization if it preserves the native 2172 x 724 lockup and transparency.
2. Verify the portrait source (`43f83d75e99a94b5bd320b3335e1ed00.jpg` or a known approved `FULL PROFILE.png`) and create a portrait crop plus a desktop/lifestyle landscape crop.
3. Wire only the approved portrait into the hero and About CMS field. The portrait should be the human anchor, with the 1254 x 1254 crescent used only as a secondary identity mark.

**P1 — use strong, complete card crops**

4. Use Helix interface, Memory Well mark, or Shade Studios crescent for high-quality square/wide cards.
5. Add separate cover crops for Senate, Horizon, Xpressions and Mitbots instead of allowing project cards to crop vital text.
6. Replace the placeholder about mark with a second portrait detail or a different, approved crop—not a duplicate of the hero treatment.

**P2 — improve the world entrances**

7. Add the most complete CMS artwork for the Artist world and a new wide portrait/detail for Venture.
8. Keep the celestial hero fallback until an approved portrait is available; do not substitute an unrelated stock image.

**Why this order:** the homepage has the widest reach, and the broken lockup plus absent human portrait are foundational trust issues. Text is already strong, while complete artwork crops materially improve first impressions.

### 2. Artist page

**P0 — establish a real visual collection**

1. Review, select and export The Memory Well's best original artwork for CMS publication.
2. Use `public/assets/projects/memory-well/mark.webp` only as the identity/avatar mark, not as the entire Artist gallery.
3. Export individual pieces from the Instagram archive or approved source files before populating CMS artwork.

**P1 — improve music presentation**

4. Keep Butterfly's square artwork in the release card and player.
5. Create a deliberate square 1:1 crop for Tides from `public/assets/music/covers/tides-of-raavahr.png` rather than letting the 88 px release card crop the wide image.
6. Re-export Warmup artwork at a higher resolution if it will appear larger than 88 px.
7. Extract poster frames from Agami and Murro and use them as verified video thumbnails when the source rights/content are approved.

**P2 — editorial depth**

8. Add approved personal essays and influence notes after content is written.
9. Replace fallback Featured Video IDs only with verified videos owned or explicitly approved for display.

**Why this order:** the Artist page currently relies heavily on CMS fallbacks and embeds. Approved original artwork and correctly proportioned music covers will give it a distinct visual identity without fabricating releases or art.

### 3. Venture page

**P0 — repair project-card framing**

1. Create 2:1 or 1.35:1 cover crops for the current ten project types, preserving names, dates and footers.
2. For wide logos such as Fifth Angle and Horizon, use a padded containment frame rather than `object-fit: cover`.
3. For portrait posters such as Senate and campaign art, use the poster as a gallery detail or create a separate card-safe wide crop.

**P1 — add missing business evidence**

4. Export selected Eve's Care logo and application images from `EVES_CARE_Brand_Identity_v4.pdf`.
5. Extract the strongest approved SENATE poster, identity and committee assets and keep 2026 copy accurate.
6. Export Helix interface screens at full resolution rather than relying on current 207 px-scale WhatsApp concept captures.

**P2 — product and future ventures**

7. Re-export or create a high-resolution WhatsApp concept set so the 207 px source images are not enlarged.
8. Add approved visuals for Helix and Caretaker only when they can be shown as live or in-development work without implying release.

**Why this order:** the Venture page is content-dense and the current card system can crop or soften strong portfolio pieces. Complete, verified case-study imagery is more valuable than adding speculative projects.

### 4. Work page

**P0 — case-study and card parity**

1. Create a card-specific crop and preserve the original gallery assets in the same project folder.
2. Prioritize Senate, Horizon, Xpressions and Helix for a card-safe 1.35:1 treatment.
3. Ensure all gallery dimensions match actual image dimensions, especially the portrait and wide assets.

**P1 — add missing evidence**

4. Add THIRAI, East Coast Waves and Eve's Care only after their public names and artwork are verified.
5. Add evidence exports for Rotaract, Mitbots and Fifth Angle as better-quality source assets become available.

**P2 — remove ambiguity**

6. Keep the project candidate list internal until it has a real approved cover and case-study copy.
7. Do not promote PDF-only work as a visual project unless curated exports exist.

**Why this order:** the Work route is the highest-stakes portfolio surface. Consistent, complete and accurate cards matter more than sheer project count.

### 5. About page

**P0 — approved portrait and résumé**

1. Verify and publish one professional portrait through the CMS or `public/portrait/`.
2. Compare `DAK_RESUME_CORE.pdf`, `Dharsan - Resume.pdf`, and `resume.pdf`; select one approved canonical PDF and verify it contains current, accurate experience.
3. Keep only `/documents/dharsan-shade-resume.pdf` visible as a default download.

**P1 — supporting evidence**

4. Add a redacted internship certificate or portfolio excerpt only if the owner wants credentials visible.
5. Use one alternate portrait crop for the homepage/About preview rather than a redundant duplicate.

**P2 — biography and practice**

6. Add approved process photography or work-detail crops only after the primary portrait and résumé are stable.
7. Keep the method and bio editorial if no supporting photography is available.

**Why this order:** the About page is where identity, credibility and portrait quality converge. An authentic portrait and a verified résumé should precede secondary certificates or process imagery.
