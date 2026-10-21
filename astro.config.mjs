// @ts-check
import { defineConfig } from 'astro/config';

// Published by GitHub Pages from the UB-Space-Bulls/ub-space-bulls.github.io repo
// (see .github/workflows/deploy.yml). If the site ever moves to a custom domain,
// change `site` to that address. Every internal link goes through src/lib/url.ts,
// so a `base` path can be added here too if the site moves under a sub-path.
export default defineConfig({
  // The floating dev toolbar only shows on `npm run dev`; it's off to keep previews clean.
  devToolbar: { enabled: false },
  site: 'https://ub-space-bulls.github.io',
});
