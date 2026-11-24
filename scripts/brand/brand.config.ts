import type { BrandConfig } from './brand.ts';

/**
 * Social card of website: the one image used for link previews and for the GitHub social preview.
 * Edit the values below and run `npm run brand`; the layout itself is in brand.ts.
 * Paths are relative to the folder that holds `public/`.
 */
export default {
  name: 'website',
  // The wordmark as HTML. The families are the ones listed in `fonts`; an accent letter is a coloured span.
  wordmark: `<span style="font-family:Grotesk;font-weight:700;letter-spacing:-.03em">KiarashFa</span>`,
  wordmarkSize: 150,
  // One short creative line, specific to this project.
  line: 'Portfolio and personal website.',
  background: '#0a1214',
  // Accent: rules, diamonds, first glow and most lights. Secondary: second glow and some lights.
  primary: '#48c8b8',
  secondary: '#2a7fb0',
  // The icon tile shown on the card.
  icon: 'public/assets/icons/android-chrome-512x512.png',
  bodyFont: 'Grotesk',
  fonts: [
    { family: 'Grotesk', file: 'scripts/brand/fonts/space-grotesk-700-normal.woff', weight: 700 },
    { family: 'Grotesk', file: 'scripts/brand/fonts/space-grotesk-500-normal.woff', weight: 500 },
  ],
  output: 'public/og-image.jpg',
} satisfies BrandConfig;
