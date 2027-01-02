# Asset Library

All website-served static assets live under `public/assets/`.

## Folder structure

- `brand/` — canonical Shade Studios identity files.
  - `logo.png` — primary transparent horizontal logo used by the website.
  - `logo-mark.webp` — compact standalone brand mark.
  - `logo-square.png` — square black-background brand presentation.
- `projects/<project-slug>/` — approved portfolio imagery, grouped by project.
- `music/audio/` — audio files used by the Artist music player.
- `music/covers/` — artwork paired with music releases.
- `documents/` — public downloadable documents, including the canonical résumé.

## Rules

1. Add every public static image, video, audio file, font or document under `public/assets/`.
2. Keep project assets together in `projects/<project-slug>/`; use descriptive, lowercase, hyphenated filenames.
3. Keep one canonical public file for each brand role. Do not add duplicate logo exports with alternate filenames.
4. Keep source/editable files and private client material outside `public/`. Only approved web exports belong here.
5. Update all code references when moving or renaming an asset. Use root-relative URLs beginning with `/assets/`.
6. CMS-managed uploads remain managed by Payload; this folder is for repository-managed static assets.
7. Add a dedicated folder only when a real asset of that type exists. Avoid empty placeholder folders.

## Current brand files

| File | Role |
|---|---|
| `brand/logo.png` | Primary transparent lockup |
| `brand/logo-mark.webp` | Compact mark |
| `brand/logo-square.png` | Square black-background presentation |

The former `shade-studios-logo.png` and `ss_logo_transparent.png` were byte-identical. They have been consolidated into `brand/logo.png`.