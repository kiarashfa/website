# KiarashFa | Portfolio & Personal Website

Source code for [kiarashfa.github.io/website](https://kiarashfa.github.io/website).
The personal website of Kiarash Farajzadehahary, polymer scientist and machine learning researcher.
This repository is published for transparency, not for reuse. Please do not fork, clone, or repurpose.

## Structure

- `public/` is the web root: plain HTML, CSS and JavaScript with no build step. `.github/workflows/deploy.yml` publishes it to GitHub Pages on every push to `main`.
- `public/og-image.jpg` is the social image used for link previews on every page. Regenerate it with `npm install` and then `npm run brand` (Node 22.18 or newer, Google Chrome); its text, colours and icon are set in `scripts/brand/brand.config.ts`.

© 2025–2026 Kiarash Farajzadehahary. All rights reserved. See [LICENSE](LICENSE) for details.
