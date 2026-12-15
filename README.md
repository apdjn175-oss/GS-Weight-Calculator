# GS Weight Calculator v1.2.0 — installable PWA

GARG'S STUDIO — tile box weight and quotation coverage calculator. Existing v1.1.0 calculation engine retained (11 sizes, 15 packing variants).

## Deploy on existing GitHub Pages

Upload all seven files from this folder directly into the root of the existing `main` branch (not the ZIP or a nested folder). Replace `index.html` and `README.md`; add the manifest, service worker and three PNG icons in the same commit. Leave Pages settings unchanged. After the Pages workflow succeeds, visit:
https://apdjn175-oss.github.io/GS-Weight-Calculator/

## Install and check offline

- Android: open the link in Chrome, choose Install app or Add to Home screen from the browser menu; choose Install if offered. The in-page Install app button opens the browser prompt when supported, otherwise instructions.
- iPhone: open in Safari, Share → Add to Home Screen → enable Open as Web App if shown → Add.
- Open the installed app online, check that the status reads Offline ready, then test again in airplane mode. The initial online load is required. Browser storage eviction or clearing site data can remove offline availability.
- Local file opening is fine for basic calculations, but service workers require HTTPS or localhost. Do not test installation using a file:// link.
- When a new version is deployed, reopen online. If Update app appears, copy any current quotation first and then update. A reload clears the current quotation, as in v1.1.0. For future releases bump the cache version in sw.js as well as the visible version.

## Calculation notes

Weight is based on supplied per-box values, not independently verified gross/net weight. 2×1 coverage is provisional, assuming 2 ft × 1 ft per piece. No additional packaging, cutting or wastage is included. Verify actual loaded weight and carton coverage before dispatch.

No accounts, external libraries, telemetry or server-side storage. The site remains publicly accessible; no app store package is included.
