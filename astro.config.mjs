// @ts-check
import { defineConfig } from 'astro/config';

// Where the site is published. The address and base path switch automatically:
// - built by the GitHub Pages workflow (.github/workflows/deploy.yml):
//   https://pazylov-tech.github.io/pazylov-tech/  (project site, so pages live under /pazylov-tech)
// - built anywhere else (Cloudflare Pages, local dev): https://pazylov.pages.dev/ at the root
// For a custom domain later (e.g. https://pazylov.tech), change ROOT_SITE.
const ROOT_SITE = 'https://pazylov.pages.dev';
const onGitHubPages = process.env.GITHUB_ACTIONS === 'true';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: onGitHubPages ? 'https://pazylov-tech.github.io' : ROOT_SITE,
  base: onGitHubPages ? '/pazylov-tech' : undefined,
});
