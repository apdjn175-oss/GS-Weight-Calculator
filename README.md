# GS Weight Calculator

Static, self-contained tile box weight calculator for GARG'S STUDIO. Version 1.0.0.

## Run locally
Open `index.html` in a browser. No installation, backend, database or external dependencies. It works offline when opened from a saved local file. Hosted page offline access is not guaranteed. No data is persisted; refreshing clears the calculation.

## Use
Select size, select pieces per box (mandatory for multi-packing sizes), enter whole boxes, and add to the combined total. Repeated entries merge by size and packing. Edit quantity or remove items in the summary. Copy the summary to paste in WhatsApp.

## Data and verification
15 packing variants / 11 sizes. Supplied box weights are treated as estimates, not verified gross or net weights. No separate carton weight is assumed. Verify actual loaded weight prior to dispatch, particularly for hill routes. Size labels match the supplied chart; units have not been independently verified. Update `MASTER` in index.html only after confirmation; weights are stored in grams.

## Hosting
Create a repository on GitHub, upload `index.html` and this README to the main branch. For an approved GitHub Pages prototype, go to Settings > Pages > Deploy from a branch > main > / (root) > Save. GitHub Pages is typically public and has commercial-use restrictions; get company approval and check applicable hosting terms before publishing business data or production use. No customer details or shipment histories are collected by this app. For internal-only usage, use a private company-approved static host or run the local HTML file.

GitHub policy: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
