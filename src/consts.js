// Site-wide settings. Change SITE_URL when the domain is final.
export const SITE_URL = 'https://accessibilitynotebook.com';
export const SITE_TITLE = 'Accessibility Notebook';
// One-sentence promise: shown at the top of the home page, and used as its search/share description.
export const SITE_TAGLINE = 'A weekly accessibility notebook for people who design, write, build and test digital products.';
export const SITE_DESCRIPTION =
  'A weekly digital accessibility notebook by Utku Demiryakan: personal notes, accessibility news, inspirations and in-depth articles on WCAG, EN 301 549 and the European Accessibility Act.';
// Author for structured data: points to the About page on this site.
export const AUTHOR = { name: 'Utku Demiryakan', url: `${SITE_URL}/about/` };
export const BUTTONDOWN_USER = 'accessibility-notebook';
// Cloudflare Web Analytics token (leave empty until Cloudflare is set up).
export const CF_ANALYTICS_TOKEN = '';
// Google Analytics 4 measurement ID. Loaded only after the reader allows analytics cookies (src/scripts/consent.ts).
export const GA_MEASUREMENT_ID = 'G-CVRPR4H5C1';
