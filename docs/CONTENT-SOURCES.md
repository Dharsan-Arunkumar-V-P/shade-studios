# Content sources and asset status

This register records source locations and whether the corresponding files are present in this repository. Windows desktop folders cannot be inspected from GitHub; items marked **awaiting local copy** require the owner to add the source file.

| Source folder / URL | Original filename or asset | Associated project | Website location | Copied into repository? | Further input |
|---|---|---|---|---|---|
| `C:\Users\shade\Desktop\resume_core` | Exact PDF filename not yet verified | Professional résumé | `/assets/documents/dharsan-shade-resume.pdf` (current canonical path) | Existing PDF is present; source match not verified | Confirm the correct PDF in the source folder and run `npm run sync:resume` |
| `C:\Users\shade\Desktop\Personale\ME` | `FULL PROFILE.png` | Dharsan / Shade portrait | About and homepage hero | No | Copy the original image to `public/assets/portraits/dharsan-shade.png`; then wire the local image into About and Hero |
| `C:\Users\shade\Desktop\SENATE ASSEMBLY CREATIVES` | Strongest approved campaign / identity exports | SENATE 2026 | SENATE project gallery | Existing curated SENATE images are present under `public/assets/projects/senate/`; source folder not inspected | Review source folder and add any stronger approved exports |
| Existing repository assets | `public/assets/projects/mitbots/services.webp` | Mitbots | Mitbots project page | Yes | No |
| Existing repository assets | `public/assets/projects/xpressions/*` | Xpressions Café | Xpressions Café project page | Yes | No |
| Existing repository assets | `public/assets/projects/horizon/*` | Horizon | Horizon project page | Yes | No |
| Existing repository assets | `public/assets/projects/rotaract/relationship-status.webp` | District 3233 campaigns | District campaigns project page | Yes | No |
| Instagram `@designsdak` | Professional design account | Professional design work | About / Contact | Link only | No |
| Instagram `@thememorywell` | Digital art gallery | The Memory Well | Artist / Artworks | Link only; artwork files still need approved local exports | Add selected original artwork files if desired |
| YouTube `@shadestudios69` | Soundtrack and remixes | Music | Artist / Music | Three embeds configured in the Artist page | No |

## Asset rules

- Never use a Windows desktop path as a deployed website URL.
- Keep public assets under `public/` and reference them with stable root-relative paths.
- The résumé's current canonical URL is `/assets/documents/dharsan-shade-resume.pdf`. Do not create a second competing résumé link.
- Replacing the source PDF does not update the deployed site automatically. Run the sync script, commit and push the changed PDF, then redeploy.
- Do not substitute generated portraits or invented project deliverables for missing original material.
