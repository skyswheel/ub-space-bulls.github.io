// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serves the organization repo at /, but forks at /<repo>/.
// GitHub Actions supplies GITHUB_REPOSITORY during deployment. Local builds
// keep the organization URL unless this variable is set for preview testing.
// @ts-expect-error The config runs in Node; this project does not load Node globals into Astro's content types.
const [owner, repository] = process.env.GITHUB_REPOSITORY?.split('/') ?? [];
const isProjectSite = owner && repository && repository.toLowerCase() !== `${owner.toLowerCase()}.github.io`;

export default defineConfig({
  // The floating dev toolbar only shows on `npm run dev`; it's off to keep previews clean.
  devToolbar: { enabled: false },
  site: owner ? `https://${owner.toLowerCase()}.github.io` : 'https://ub-space-bulls.github.io',
  ...(isProjectSite ? { base: `/${repository}` } : {}),
});
