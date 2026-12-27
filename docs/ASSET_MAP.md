# Asset map

The archive displays one primary evidence image per mission when available.

## Brand and icons

- `frontend/public/brand/aryan-monogram.png` — 1254×1254 square mark for compact header/footer identity.
- `frontend/public/brand/aryan-monogram.svg` — horizontal name wordmark despite the filename (viewBox 1800×440); use in horizontal identity contexts.
- `frontend/public/brand/aryan-wordmark.png` — horizontal wordmark, 1800×440.
- `frontend/public/brand/aryan-wordmark.svg` — scalable horizontal name + Full-Stack Developer lockup, viewBox 1800×440.
- `frontend/public/brand/brand-preview.png` — 1672×941 brand reference; not rendered as a page image.
- `frontend/public/icons/favicon.svg`, `favicon.ico` (48×48), `icon-16.png` (16×16), `icon-32.png` (32×32), `apple-touch-icon.png` (180×180), `pwa-192.png` (192×192), `pwa-512.png` (512×512), and `pwa-maskable-512.png` (512×512) — browser/Apple/PWA icon candidates. PWA installability is not enabled without an actual requirement.

## Open Graph

- `frontend/public/images/og/default-og.png` — 1734×907; default/home, skills, contact.
- `frontend/public/images/og/projects-og.png` — 1734×907; project listing and detail routes.
- `frontend/public/images/og/github-og.png` — 1733×907; open-source page.

## Profile

- `frontend/public/images/profile/aryan-hero.png` — 1021×945; seated portrait, used on Command Centre.
- `frontend/public/images/profile/aryan-secondary.png` — 1068×807; night portrait used on Secure Communications.
- `frontend/public/images/profile/aryan-workspace.png` — 1280×960; torso-framed portrait used on Operator Dossier.

## Mission evidence

| Mission | File relative to `frontend/public/images/projects/` |
|---|---|
| Jashn Mate | `jashnmate/dashboard.png` (supplied dashboard) |
| Wealthra AI | `wealthra/dashboard.png` |
| DealLens | `deallens/cover.png` |
| IntelliLand AI | `intelliland/Dashboard.png` |
| Open Source Contributions | `open-source/code-contributions.png` |

Next Image preserves evidence aspect ratios. The supplied Jashn Mate dashboard is present, and the archive includes a missing-image fallback. The three portraits use content-hashed imports from their exact public source files so image variants are refreshed after a photo replacement.

## Globe assets

`frontend/public/images/geography/` contains the equirectangular Earth texture and three orthographic SVG views. Country outlines derive from [Natural Earth 1:110m Admin 0 Countries (v5.1.2)](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_110m_admin_0_countries.geojson), using the [Natural Earth public-domain terms](https://www.naturalearthdata.com/about/terms-of-use/). Jaipur is marked at 26.92° N, 75.82° E, per the [Rajasthan Jaipur Metro project report](https://transport.rajasthan.gov.in/content/dam/transport/metro/Project/DPR%20Phase%20II/DPR%20Phase%20II.pdf#page=6).
