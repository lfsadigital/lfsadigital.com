# Lab release checks

- Static project page with Comfy Days and Drive Lab public links.
- Atlas links to its authorized public domain; the old In progress status is removed.
- LFSA tokens and existing selected-work navigation styles retained.
- Desktop 1440, tablet 768, mobile 390 and small mobile 320 px tested.
- Three project entries, both decoded screenshot assets and exact image dimensions verified.
- Lab navigation tested from Home, AI Employees and Work.
- Keyboard skip link, no page overflow and zero browser page errors verified.
- No embedded apps, runtime project data, new JavaScript, form or tracker on Lab.
- New preview assets total 109,070 bytes. Page-specific HTML and CSS bring the added page assets to about 120 KB, excluding reused site styles and fonts.
- New text checked for credential patterns; no findings. Sitemap XML parsed successfully.
- Independent design review: ship, no material fixes. Font detector warning is intentional: Space Grotesk and Inter are specified LFSA brand fonts. The detector used a degraded regex fallback and did not establish computed contrast.

Publication: GitHub Pages, main branch at repository root, existing CNAME retained. The public route is https://lfsadigital.com/lab/ . For the Atlas link update, verify the published HTML anonymously over HTTP; Computer Use is prohibited by the user.

Atlas preview update: 1100 × 764 WebP, generated from existing TSE 2022 presidential runoff and IBGE geometry. 5,570 municipality shapes; no browser capture. Preview is labeled static and opens the public Atlas. User prohibited Computer Use; HTML/source and local image inspection replace browser QA for this update.

Grid Capture entry (2026-12-04): added after Atlas, same row pattern, link and preview open the live game in a new tab with `noopener noreferrer`. Preview: 1100 × 672 WebP, 35,518 bytes, a static board illustration generated from a real bot game with the game's rules engine (no browser capture: this server has no browser and cannot install one). Decoded and inspected locally; dimensions match the `img` attributes. Intro text, meta description and og:description name the new project. No new JavaScript, form, tracker or embed. Not checked in a browser at 1440/768/390/320 px; the row reuses the existing layout classes.
